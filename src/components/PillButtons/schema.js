import { defineMessages } from 'react-intl';

const messages = defineMessages({
  pillButtonsBlock: {
    id: 'Pill Buttons',
    defaultMessage: 'Pill Buttons',
  },
  buttonsFieldset: {
    id: 'pillButtonsFieldsetButtons',
    defaultMessage: 'Buttons',
  },
  layoutFieldset: {
    id: 'pillButtonsFieldsetLayout',
    defaultMessage: 'Layout & Spacing',
  },
  colorsFieldset: {
    id: 'pillButtonsFieldsetColors',
    defaultMessage: 'Colors & Style',
  },
  buttons: {
    id: 'pillButtonsList',
    defaultMessage: 'Buttons',
  },
  buttonItemTitle: {
    id: 'pillButtonsItemTitle',
    defaultMessage: 'Button',
  },
  addButton: {
    id: 'pillButtonsAddButton',
    defaultMessage: 'Add button',
  },
  buttonContentFieldset: {
    id: 'pillButtonsItemContentFieldset',
    defaultMessage: 'Content',
  },
  buttonLabel: {
    id: 'pillButtonsItemLabel',
    defaultMessage: 'Label',
  },
  buttonLabelDescription: {
    id: 'pillButtonsItemLabelDescription',
    defaultMessage: 'Text displayed inside the pill button',
  },
  buttonUrl: {
    id: 'pillButtonsItemUrl',
    defaultMessage: 'Link',
  },
  buttonUrlDescription: {
    id: 'pillButtonsItemUrlDescription',
    defaultMessage: 'Select an internal page or enter an external URL',
  },
  openInNewTab: {
    id: 'pillButtonsItemOpenInNewTab',
    defaultMessage: 'Open in a new tab',
  },
  itemEmphasis: {
    id: 'pillButtonsItemEmphasis',
    defaultMessage: 'Emphasis',
  },
  itemEmphasisDescription: {
    id: 'pillButtonsItemEmphasisDescription',
    defaultMessage: 'Optional override for the block emphasis style',
  },
  align: {
    id: 'pillButtonsAlign',
    defaultMessage: 'Alignment',
  },
  size: {
    id: 'pillButtonsSize',
    defaultMessage: 'Size',
  },
  sizeCompact: {
    id: 'pillButtonsSizeCompact',
    defaultMessage: 'Compact',
  },
  sizeDefault: {
    id: 'pillButtonsSizeDefault',
    defaultMessage: 'Default',
  },
  sizeLarge: {
    id: 'pillButtonsSizeLarge',
    defaultMessage: 'Large',
  },
  gap: {
    id: 'pillButtonsGap',
    defaultMessage: 'Spacing',
  },
  gapTight: {
    id: 'pillButtonsGapTight',
    defaultMessage: 'Tight',
  },
  gapSmall: {
    id: 'pillButtonsGapSmall',
    defaultMessage: 'Small',
  },
  gapMedium: {
    id: 'pillButtonsGapMedium',
    defaultMessage: 'Medium',
  },
  gapLarge: {
    id: 'pillButtonsGapLarge',
    defaultMessage: 'Large',
  },
  gapExtraLarge: {
    id: 'pillButtonsGapExtraLarge',
    defaultMessage: 'Extra Large',
  },
  emphasis: {
    id: 'pillButtonsEmphasis',
    defaultMessage: 'Emphasis',
  },
  emphasisDescription: {
    id: 'pillButtonsEmphasisDescription',
    defaultMessage: 'Color style preset applied to all pill buttons',
  },
  emphasisWhiteBlue: {
    id: 'pillButtonsEmphasisWhiteBlue',
    defaultMessage: 'White / Blue',
  },
  emphasisPrimary: {
    id: 'pillButtonsEmphasisPrimary',
    defaultMessage: 'Primary',
  },
  emphasisSecondary: {
    id: 'pillButtonsEmphasisSecondary',
    defaultMessage: 'Secondary',
  },
  emphasisTertiary: {
    id: 'pillButtonsEmphasisTertiary',
    defaultMessage: 'Tertiary',
  },
  emphasisPositive: {
    id: 'pillButtonsEmphasisPositive',
    defaultMessage: 'Positive',
  },
  emphasisWhite: {
    id: 'pillButtonsEmphasisWhite',
    defaultMessage: 'White',
  },
  emphasisGray: {
    id: 'pillButtonsEmphasisGray',
    defaultMessage: 'Gray',
  },
});

const getEmphasisChoices = (intl) => [
  ['white-blue', intl.formatMessage(messages.emphasisWhiteBlue)],
  ['primary', intl.formatMessage(messages.emphasisPrimary)],
  ['secondary', intl.formatMessage(messages.emphasisSecondary)],
  ['tertiary', intl.formatMessage(messages.emphasisTertiary)],
  ['positive', intl.formatMessage(messages.emphasisPositive)],
  ['white', intl.formatMessage(messages.emphasisWhite)],
  ['gray', intl.formatMessage(messages.emphasisGray)],
];

export const PillButtonItemSchema = (props) => {
  const { intl } = props;

  return {
    title: intl.formatMessage(messages.buttonItemTitle),
    addMessage: intl.formatMessage(messages.addButton),
    fieldsets: [
      {
        id: 'default',
        title: intl.formatMessage(messages.buttonContentFieldset),
        fields: ['label', 'url', 'openInNewTab', 'emphasis'],
      },
    ],
    properties: {
      label: {
        title: intl.formatMessage(messages.buttonLabel),
        description: intl.formatMessage(messages.buttonLabelDescription),
      },
      url: {
        title: intl.formatMessage(messages.buttonUrl),
        description: intl.formatMessage(messages.buttonUrlDescription),
        widget: 'object_browser',
        mode: 'link',
        allowExternals: true,
        selectedItemAttrs: ['Title', '@type', 'remoteUrl'],
      },
      openInNewTab: {
        title: intl.formatMessage(messages.openInNewTab),
        type: 'boolean',
        default: false,
      },
      emphasis: {
        title: intl.formatMessage(messages.itemEmphasis),
        description: intl.formatMessage(messages.itemEmphasisDescription),
        choices: getEmphasisChoices(intl),
      },
    },
    required: ['label'],
  };
};

export const PillButtonsSchema = (props) => {
  const { intl } = props;

  const gapChoices = [
    ['0.375rem', intl.formatMessage(messages.gapTight)],
    ['0.5rem', intl.formatMessage(messages.gapSmall)],
    ['0.75rem', intl.formatMessage(messages.gapMedium)],
    ['1rem', intl.formatMessage(messages.gapLarge)],
    ['1.5rem', intl.formatMessage(messages.gapExtraLarge)],
  ];

  return {
    title: intl.formatMessage(messages.pillButtonsBlock),
    fieldsets: [
      {
        id: 'default',
        title: intl.formatMessage(messages.buttonsFieldset),
        fields: ['buttons'],
      },
      {
        id: 'layout',
        title: intl.formatMessage(messages.layoutFieldset),
        fields: ['align', 'size', 'gap'],
      },
      {
        id: 'colors',
        title: intl.formatMessage(messages.colorsFieldset),
        fields: ['emphasis'],
      },
    ],
    properties: {
      buttons: {
        title: intl.formatMessage(messages.buttons),
        widget: 'object_list',
        schema: PillButtonItemSchema(props),
      },
      align: {
        title: intl.formatMessage(messages.align),
        widget: 'align',
        actions: ['left', 'center', 'right'],
        default: 'left',
      },
      size: {
        title: intl.formatMessage(messages.size),
        default: 'default',
        choices: [
          ['compact', intl.formatMessage(messages.sizeCompact)],
          ['default', intl.formatMessage(messages.sizeDefault)],
          ['large', intl.formatMessage(messages.sizeLarge)],
        ],
      },
      gap: {
        title: intl.formatMessage(messages.gap),
        default: '0.75rem',
        choices: gapChoices,
      },
      emphasis: {
        title: intl.formatMessage(messages.emphasis),
        description: intl.formatMessage(messages.emphasisDescription),
        default: 'white-blue',
        choices: getEmphasisChoices(intl),
      },
    },
    required: [],
  };
};
