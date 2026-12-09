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

  it('renders wrapping list with alignment, size, emphasis class, and uniform --pill-gap CSS var', () => {
    const html = renderView(
      {
        align: 'center',
        size: 'large',
        emphasis: 'primary',
        gap: '1rem',
        buttons: [{ label: 'Admissions', url: '/admissions' }],
      },
      false,
    );

    expect(html).toContain('cinematic-pill-buttons--align-center');
    expect(html).toContain('cinematic-pill-buttons--size-large');
    expect(html).toContain('cinematic-pill-buttons--emphasis-primary');
    expect(html).toContain('--pill-gap:1rem');
    expect(html).not.toContain('--pill-gap-x');
    expect(html).not.toContain('--pill-gap-y');
  });

  it('defaults to white-blue emphasis and falls back to legacy gapX/gapY when gap is unset', () => {
    const html = renderView(
      {
        gapX: '1.5rem',
        buttons: [{ label: 'Careers', url: '/careers' }],
      },
      false,
    );

    expect(html).toContain('cinematic-pill-buttons--emphasis-white-blue');
    expect(html).toContain('--pill-gap:1.5rem');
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

  it('applies per-button emphasis class only when overridden and emits no explicit color variables', () => {
    const html = renderView(
      {
        emphasis: 'white-blue',
        buttons: [
          { label: 'Defaulted Pill', url: '/one' },
          { label: 'Featured Pill', url: '/two', emphasis: 'tertiary' },
        ],
      },
      false,
    );

    expect(html).toContain('cinematic-pill-buttons--emphasis-white-blue');
    expect(html).toContain(
      'class="cinematic-pill-buttons__pill">Defaulted Pill</a>',
    );
    expect(html).toContain(
      'class="cinematic-pill-buttons__pill cinematic-pill-buttons__pill--emphasis-tertiary">Featured Pill</a>',
    );
    expect(html).not.toContain('--pill-bg');
    expect(html).not.toContain('--pill-border');
    expect(html).not.toContain('--pill-color');
    expect(html).not.toContain('--pill-hover-bg');
  });
});

describe('PillButtonsSchema', () => {
  it('exposes uniform gap and button emphasis choices without explicit color pickers', () => {
    const schema = PillButtonsSchema({ intl: mockIntl });

    expect(schema.fieldsets.map((fs) => fs.title)).toEqual([
      'Buttons',
      'Layout & Spacing',
      'Colors & Style',
    ]);
    expect(schema.fieldsets[1].fields).toEqual(['align', 'size', 'gap']);
    expect(schema.fieldsets[2].fields).toEqual(['emphasis']);

    expect(schema.properties.buttons.widget).toBe('object_list');
    expect(schema.properties.buttons.schema.required).toEqual(['label']);
    expect(schema.properties.buttons.schema.properties.url.widget).toBe(
      'object_browser',
    );
    expect(schema.properties.buttons.schema.fieldsets[0].fields).toEqual([
      'label',
      'url',
      'openInNewTab',
      'emphasis',
    ]);

    expect(schema.properties.align.default).toBe('left');
    expect(schema.properties.size.default).toBe('default');
    expect(schema.properties.gap.default).toBe('0.75rem');
    expect(schema.properties.emphasis.default).toBe('white-blue');
    expect(schema.properties.emphasis.choices).toEqual([
      ['white-blue', 'White / Blue'],
      ['primary', 'Primary'],
      ['secondary', 'Secondary'],
      ['tertiary', 'Tertiary'],
      ['positive', 'Positive'],
      ['white', 'White'],
      ['gray', 'Gray'],
    ]);
    expect(schema.properties.backgroundColor).toBeUndefined();
    expect(schema.properties.hoverBackgroundColor).toBeUndefined();
  });
});
