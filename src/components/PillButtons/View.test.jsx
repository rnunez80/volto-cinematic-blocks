import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect, vi } from 'vitest';
import View from './View';
import { PillButtonsSchema } from './schema';

vi.mock('@plone/volto/components', () => ({
  UniversalLink: ({
    href,
    item,
    openLinkInNewTab,
    rel,
    className,
    style,
    children,
  }) => (
    // eslint-disable-next-line react/jsx-no-target-blank
    <a
      href={href || item?.['@id'] || '#'}
      target={openLinkInNewTab ? '_blank' : undefined}
      rel={rel}
      data-has-item={item ? 'true' : 'false'}
      data-open-in-new-tab={openLinkInNewTab ? 'true' : 'false'}
      className={className}
      style={style}
    >
      {children}
    </a>
  ),
}));

vi.mock('@plone/volto/registry', () => ({
  default: {
    settings: {
      available_colors: ['#d92518', '#164e87', '#ffffff'],
    },
  },
}));

vi.mock('react-intl', () => ({
  defineMessages: (messages) => messages,
  useIntl: () => ({
    formatMessage: ({ defaultMessage }) => defaultMessage,
  }),
}));

const mockIntl = {
  formatMessage: ({ defaultMessage }) => defaultMessage,
};

const renderView = (data, isEditMode = false) =>
  renderToStaticMarkup(<View data={data} isEditMode={isEditMode} />);

describe('PillButtons View', () => {
  it('returns empty markup in view mode and renders placeholder in edit mode when empty', () => {
    expect(renderView({ buttons: [] }, false)).toBe('');
    const editHtml = renderView({ buttons: [] }, true);
    expect(editHtml).toContain('cinematic-pill-buttons__empty');
    expect(editHtml).toContain('Add pill buttons in the sidebar');
  });

  it('renders wrapping list with alignment, size, variant classes, and gap CSS vars', () => {
    const html = renderView(
      {
        align: 'center',
        size: 'large',
        variant: 'soft',
        gapX: '1rem',
        gapY: '0.5rem',
        buttons: [{ label: 'Admissions', url: '/admissions' }],
      },
      false,
    );

    expect(html).toContain('cinematic-pill-buttons--align-center');
    expect(html).toContain('cinematic-pill-buttons--size-large');
    expect(html).toContain('cinematic-pill-buttons--variant-soft');
    expect(html).toContain('--pill-gap-x:1rem');
    expect(html).toContain('--pill-gap-y:0.5rem');
  });

  it('passes item for object_browser links, href for strings, openInNewTab/rel, and static span when url is absent', () => {
    const html = renderView(
      {
        buttons: [
          {
            label: 'Internal Page',
            url: [{ '@id': '/programs', Title: 'Programs' }],
            openInNewTab: false,
          },
          {
            label: 'External Site',
            url: 'https://www.york.cuny.edu',
            openInNewTab: true,
          },
          {
            label: 'Topic Tag',
          },
        ],
      },
      false,
    );

    expect(html).toContain('href="/programs"');
    expect(html).toContain('data-has-item="true"');
    expect(html).toContain('href="https://www.york.cuny.edu"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain(
      '<span class="cinematic-pill-buttons__pill cinematic-pill-buttons__pill--static">Topic Tag</span>',
    );
  });

  it('renders non-navigating button elements in edit mode', () => {
    const html = renderView(
      {
        buttons: [{ label: 'Apply Now', url: 'https://www.york.cuny.edu' }],
      },
      true,
    );

    expect(html).toContain(
      '<button type="button" class="cinematic-pill-buttons__pill">Apply Now</button>',
    );
    expect(html).not.toContain('<a ');
  });

  it('emits block-level and per-button color CSS variables only when overridden', () => {
    const defaultHtml = renderView(
      {
        buttons: [{ label: 'Default Pill', url: '/default' }],
      },
      false,
    );

    expect(defaultHtml).not.toContain('--pill-bg');
    expect(defaultHtml).not.toContain('--pill-border');
    expect(defaultHtml).not.toContain('--pill-color');
    expect(defaultHtml).not.toContain('--pill-hover-bg');

    const customHtml = renderView(
      {
        backgroundColor: '#f8fafc',
        borderColor: '#94a3b8',
        textColor: '#0f172a',
        hoverBackgroundColor: '#e2e8f0',
        hoverBorderColor: '#334155',
        hoverTextColor: '#000000',
        buttons: [
          { label: 'Defaulted Pill', url: '/one' },
          {
            label: 'Custom Pill',
            url: '/two',
            backgroundColor: '#d92518',
            borderColor: '#b91c1c',
            textColor: '#ffffff',
          },
        ],
      },
      false,
    );

    expect(customHtml).toContain('--pill-bg:#f8fafc');
    expect(customHtml).toContain('--pill-hover-bg:#e2e8f0');
    expect(customHtml).toContain('--pill-hover-border:#334155');
    expect(customHtml).toContain('--pill-hover-color:#000000');
    expect(customHtml).toContain('--pill-bg:#d92518');
    expect(customHtml).toContain('--pill-border:#b91c1c');
    expect(customHtml).toContain('--pill-color:#ffffff');
  });
});

describe('PillButtonsSchema', () => {
  it('exposes Buttons, Layout & Spacing, and Colors & Style fieldsets with expected widgets', () => {
    const schema = PillButtonsSchema({ intl: mockIntl });

    expect(schema.fieldsets.map((fs) => fs.title)).toEqual([
      'Buttons',
      'Layout & Spacing',
      'Colors & Style',
    ]);
    expect(schema.properties.buttons.widget).toBe('object_list');
    expect(schema.properties.buttons.schema.required).toEqual(['label']);
    expect(schema.properties.buttons.schema.properties.url.widget).toBe(
      'object_browser',
    );
    expect(schema.properties.backgroundColor.widget).toBe('style_simple_color');
    expect(schema.properties.hoverBackgroundColor.widget).toBe(
      'style_simple_color',
    );
    expect(schema.properties.align.default).toBe('left');
    expect(schema.properties.size.default).toBe('default');
    expect(schema.properties.variant.default).toBe('outline');
  });
});
