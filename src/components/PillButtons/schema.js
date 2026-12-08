import { defineMessages } from 'react-intl';
import config from '@plone/volto/registry';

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
  buttonColorsFieldset: {
    id: 'pillButtonsItemColorsFieldset',
    defaultMessage: 'Custom Colors',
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
  itemBackgroundColor: {
    id: 'pillButtonsItemBgColor',
    defaultMessage: 'Background Color',
  },
  itemBackgroundColorDescription: {
    id: 'pillButtonsItemBgColorDescription',
    defaultMessage: 'Optional override for the block default background color',
  },
  itemBorderColor: {
    id: 'pillButtonsItemBorderColor',
    defaultMessage: 'Border Color',
  },
  itemBorderColorDescription: {
    id: 'pillButtonsItemBorderColorDescription',
    defaultMessage: 'Optional override for the block default border color',
  },
  itemTextColor: {
    id: 'pillButtonsItemTextColor',
    defaultMessage: 'Text Color',
  },
  itemTextColorDescription: {
    id: 'pillButtonsItemTextColorDescription',
    defaultMessage: 'Optional override for the block default text color',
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
  gapX: {
    id: 'pillButtonsGapX',
    defaultMessage: 'Horizontal Gap',
  },
  gapY: {
    id: 'pillButtonsGapY',
    defaultMessage: 'Vertical Gap',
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
  variant: {
    id: 'pillButtonsVariant',
    defaultMessage: 'Style Variant',
  },
  variantOutline: {
    id: 'pillButtonsVariantOutline',
    defaultMessage: 'Outline',
  },
  variantSoft: {
    id: 'pillButtonsVariantSoft',
    defaultMessage: 'Soft',
  },
  variantSolid: {
    id: 'pillButtonsVariantSolid',
    defaultMessage: 'Solid',
  },
  backgroundColor: {
    id: 'pillButtonsBgColor',
    defaultMessage: 'Background Color',
  },
  backgroundColorDescription: {
    id: 'pillButtonsBgColorDescription',
    defaultMessage: 'Default background color for all pill buttons',
  },
  borderColor: {
    id: 'pillButtonsBorderColor',
    defaultMessage: 'Border Color',
  },
  borderColorDescription: {
    id: 'pillButtonsBorderColorDescription',
    defaultMessage: 'Default border color for all pill buttons',
  },
  textColor: {
    id: 'pillButtonsTextColor',
    defaultMessage: 'Text Color',
  },
  textColorDescription: {
    id: 'pillButtonsTextColorDescription',
    defaultMessage: 'Default text color for all pill buttons',
  },
  hoverBackgroundColor: {
    id: 'pillButtonsHoverBgColor',
    defaultMessage: 'Hover Background Color',
  },
  hoverBackgroundColorDescription: {
    id: 'pillButtonsHoverBgColorDescription',
    defaultMessage: 'Background color when hovering or focusing a pill button',
  },
  hoverBorderColor: {
    id: 'pillButtonsHoverBorderColor',
    defaultMessage: 'Hover Border Color',
  },
  hoverBorderColorDescription: {
    id: 'pillButtonsHoverBorderColorDescription',
    defaultMessage: 'Border color when hovering or focusing a pill button',
  },
  hoverTextColor: {
    id: 'pillButtonsHoverTextColor',
    defaultMessage: 'Hover Text Color',
  },
  hoverTextColorDescription: {
    id: 'pillButtonsHoverTextColorDescription',
    defaultMessage: 'Text color when hovering or focusing a pill button',
  },
});

export const PillButtonItemSchema = (props) => {
  const { intl } = props;
  const availableColors = config.settings?.available_colors;

  return {
    title: intl.formatMessage(messages.buttonItemTitle),
    addMessage: intl.formatMessage(messages.addButton),
    fieldsets: [
      {
        id: 'default',
        title: intl.formatMessage(messages.buttonContentFieldset),
        fields: ['label', 'url', 'openInNewTab'],
      },
      {
        id: 'colors',
        title: intl.formatMessage(messages.buttonColorsFieldset),
        fields: ['backgroundColor', 'borderColor', 'textColor'],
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
      backgroundColor: {
        title: intl.formatMessage(messages.itemBackgroundColor),
        description: intl.formatMessage(
          messages.itemBackgroundColorDescription,
        ),
        type: 'color',
        widget: 'style_simple_color',
        available_colors: availableColors,
      },
      borderColor: {
        title: intl.formatMessage(messages.itemBorderColor),
        description: intl.formatMessage(messages.itemBorderColorDescription),
        type: 'color',
        widget: 'style_simple_color',
        available_colors: availableColors,
      },
      textColor: {
        title: intl.formatMessage(messages.itemTextColor),
        description: intl.formatMessage(messages.itemTextColorDescription),
        type: 'color',
        widget: 'style_simple_color',
        available_colors: availableColors,
      },
    },
    required: ['label'],
  };
};

export const PillButtonsSchema = (props) => {
  const { intl } = props;
  const availableColors = config.settings?.available_colors;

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
        fields: ['align', 'size', 'gapX', 'gapY'],
      },
      {
        id: 'colors',
        title: intl.formatMessage(messages.colorsFieldset),
        fields: [
          'variant',
          'backgroundColor',
          'borderColor',
          'textColor',
          'hoverBackgroundColor',
          'hoverBorderColor',
          'hoverTextColor',
        ],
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
      gapX: {
        title: intl.formatMessage(messages.gapX),
        default: '0.75rem',
        choices: gapChoices,
      },
      gapY: {
        title: intl.formatMessage(messages.gapY),
        default: '0.75rem',
        choices: gapChoices,
      },
      variant: {
        title: intl.formatMessage(messages.variant),
        default: 'outline',
        choices: [
          ['outline', intl.formatMessage(messages.variantOutline)],
          ['soft', intl.formatMessage(messages.variantSoft)],
          ['solid', intl.formatMessage(messages.variantSolid)],
        ],
      },
      backgroundColor: {
        title: intl.formatMessage(messages.backgroundColor),
        description: intl.formatMessage(messages.backgroundColorDescription),
        type: 'color',
        widget: 'style_simple_color',
        available_colors: availableColors,
      },
      borderColor: {
        title: intl.formatMessage(messages.borderColor),
        description: intl.formatMessage(messages.borderColorDescription),
        type: 'color',
        widget: 'style_simple_color',
        available_colors: availableColors,
      },
      textColor: {
        title: intl.formatMessage(messages.textColor),
        description: intl.formatMessage(messages.textColorDescription),
        type: 'color',
        widget: 'style_simple_color',
        available_colors: availableColors,
      },
      hoverBackgroundColor: {
        title: intl.formatMessage(messages.hoverBackgroundColor),
        description: intl.formatMessage(
          messages.hoverBackgroundColorDescription,
        ),
        type: 'color',
        widget: 'style_simple_color',
        available_colors: availableColors,
      },
      hoverBorderColor: {
        title: intl.formatMessage(messages.hoverBorderColor),
        description: intl.formatMessage(messages.hoverBorderColorDescription),
        type: 'color',
        widget: 'style_simple_color',
        available_colors: availableColors,
      },
      hoverTextColor: {
        title: intl.formatMessage(messages.hoverTextColor),
        description: intl.formatMessage(messages.hoverTextColorDescription),
        type: 'color',
        widget: 'style_simple_color',
        available_colors: availableColors,
      },
    },
    required: [],
  };
};
