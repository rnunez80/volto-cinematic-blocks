import React from 'react';
import cx from 'classnames';
import { defineMessages, useIntl } from 'react-intl';
import { UniversalLink } from '@plone/volto/components';

const messages = defineMessages({
  emptyPlaceholder: {
    id: 'pillButtonsEmptyPlaceholder',
    defaultMessage: 'Add pill buttons in the sidebar →',
  },
  untitledButton: {
    id: 'pillButtonsUntitledButton',
    defaultMessage: 'Untitled button',
  },
  navigationLabel: {
    id: 'pillButtonsNavigationLabel',
    defaultMessage: 'Quick links',
  },
});

const extractLinkProps = (url) => {
  if (!url) return null;

  if (Array.isArray(url)) {
    const first = url[0];
    if (!first) return null;
    if (typeof first === 'object' && first['@id']) {
      return { item: first };
    }
    if (typeof first === 'string' && first.trim()) {
      return { href: first.trim() };
    }
    return null;
  }

  if (typeof url === 'object' && url['@id']) {
    return { item: url };
  }

  if (typeof url === 'string' && url.trim()) {
    return { href: url.trim() };
  }

  return null;
};

const PillButtonsView = ({ data, isEditMode, className }) => {
  const intl = useIntl();

  const buttons = Array.isArray(data?.buttons) ? data.buttons : [];
  const align = data?.align || 'left';
  const size = data?.size || 'default';
  const emphasis = data?.emphasis || 'white-blue';
  const gap = data?.gap || data?.gapX || data?.gapY || '0.75rem';

  const containerClasses = cx(
    'block cinematic-pill-buttons',
    `cinematic-pill-buttons--align-${align}`,
    `cinematic-pill-buttons--size-${size}`,
    `cinematic-pill-buttons--emphasis-${emphasis}`,
    className,
  );

  const containerStyle = {
    '--pill-gap': gap,
  };

  if (!buttons.length) {
    if (!isEditMode) {
      return null;
    }

    return (
      <div className={containerClasses} style={containerStyle}>
        <div className="cinematic-pill-buttons__empty">
          <p>{intl.formatMessage(messages.emptyPlaceholder)}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={containerClasses} style={containerStyle}>
      <nav
        className="cinematic-pill-buttons__nav"
        aria-label={intl.formatMessage(messages.navigationLabel)}
      >
        <ul className="cinematic-pill-buttons__list">
          {buttons.map((btn, index) => {
            if (!btn) return null;

            const label =
              btn.label ||
              (isEditMode ? intl.formatMessage(messages.untitledButton) : '');
            if (!label) return null;

            const linkProps = extractLinkProps(btn.url);
            const pillClasses = cx('cinematic-pill-buttons__pill', {
              [`cinematic-pill-buttons__pill--emphasis-${btn.emphasis}`]:
                Boolean(btn.emphasis),
            });

            const key = btn['@id'] || `${index}-${btn.label || ''}`;

            return (
              <li key={key} className="cinematic-pill-buttons__item">
                {isEditMode ? (
                  <button
                    type="button"
                    className={pillClasses}
                    onClick={(e) => e.preventDefault()}
                  >
                    {label}
                  </button>
                ) : linkProps ? (
                  <UniversalLink
                    {...linkProps}
                    openLinkInNewTab={Boolean(btn.openInNewTab)}
                    rel={btn.openInNewTab ? 'noopener noreferrer' : undefined}
                    className={pillClasses}
                  >
                    {label}
                  </UniversalLink>
                ) : (
                  <span
                    className={cx(
                      pillClasses,
                      'cinematic-pill-buttons__pill--static',
                    )}
                  >
                    {label}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

export default PillButtonsView;
