import React from 'react';
import { BlockDataForm } from '@plone/volto/components';
import { useIntl } from 'react-intl';
import { PillButtonsSchema } from './schema';

const PillButtonsData = (props) => {
  const { data, block, onChangeBlock } = props;
  const intl = useIntl();
  const schema = PillButtonsSchema({ ...props, intl });

  return (
    <BlockDataForm
      schema={schema}
      title={schema.title}
      onChangeField={(id, value) => {
        onChangeBlock(block, { ...data, [id]: value });
      }}
      formData={data}
      block={block}
    />
  );
};

export default PillButtonsData;
