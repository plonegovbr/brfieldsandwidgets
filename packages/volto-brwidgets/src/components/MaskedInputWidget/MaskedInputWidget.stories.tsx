/**
 * MaskedInputWidget stories.
 * @module components/MaskedInputWidget/MaskedInputWidget.stories
 */
import type { Meta, StoryObj } from '@storybook/react';
import { applyMask, type MaybeString } from '@plonegovbr/brwidgets';
import MaskedInputWidget from './MaskedInputWidget';

/** The mask of the stories, `999-9999`: any mask of digits works. */
const formatDigits = (value: MaybeString) => applyMask(value, '999-9999');

const meta = {
  title: 'Widgets/MaskedInputWidget',
  component: MaskedInputWidget,
  tags: ['autodocs'],
  argTypes: {
    onChange: { action: 'changed' },
    onBlur: { action: 'blurred' },
    onClick: { action: 'clicked' },
    format: { control: false },
  },
  args: {
    id: 'masked',
    title: 'Masked input',
    description: 'Formats its digits with the mask `999-9999`.',
    format: formatDigits,
    className: 'masked',
    maxLength: 8,
  },
  parameters: {
    docs: {
      description: {
        component:
          'A entrada de texto sobre a qual todos os widgets são construídos: mostra o valor formatado pela função `format` e entrega ao Volto só os dígitos.',
      },
    },
  },
} satisfies Meta<typeof MaskedInputWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

/** An empty field. */
export const Default: Story = {};

/** A field with a value: the widget shows it formatted. */
export const WithValue: Story = {
  args: { value: '1234567' },
};

/** A disabled field. */
export const Disabled: Story = {
  args: { value: '1234567', isDisabled: true },
};

/** A field with a validation error. */
export const WithError: Story = {
  args: { value: '123', error: ['O valor está incompleto'] },
};
