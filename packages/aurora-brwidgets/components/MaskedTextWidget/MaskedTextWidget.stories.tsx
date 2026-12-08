import type { Meta, StoryObj } from '@storybook/react-vite';
import { applyMask, type MaybeString } from '@plonegovbr/brwidgets';
import { controlled } from '../../.storybook/ControlledWidget';
import { expect, fn } from '../../.storybook/test';
import { MaskedTextWidget } from './MaskedTextWidget';

/** The mask of the stories, `999-9999`: any mask of digits works. */
const format = (value: MaybeString) => applyMask(value, '999-9999');

const meta = {
  component: MaskedTextWidget,
  tags: ['autodocs'],
  render: controlled((props) => (
    <MaskedTextWidget {...props} format={format} maxLength={8} />
  )),
  args: {
    name: 'masked',
    label: 'Masked field',
    description: 'Formats its digits with the mask `999-9999`.',
    format,
    maxLength: 8,
    onChange: fn(),
    onBlur: fn(),
  },
  argTypes: {
    format: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component:
          'The text field every widget is built on: it shows the value formatted with its `format` function, and hands the form only its digits.',
      },
    },
  },
} satisfies Meta<typeof MaskedTextWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

/** An empty field. */
export const Default: Story = {};

/** A field with a value: the widget shows it formatted. */
export const WithValue: Story = {
  args: { value: '1234567' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveValue('123-4567');
  },
};

/** The editor types other characters too: only the digits stay. */
export const Typing: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox'), '12a3-45 67');
    await expect(canvas.getByRole('textbox')).toHaveValue('123-4567');
    await expect(args.onChange).toHaveBeenLastCalledWith('1234567');
  },
};

/** A field with a validation error, as the form shows it. */
export const WithError: Story = {
  args: {
    value: '123',
    invalid: true,
    errorMessage: 'The value is incomplete',
  },
};
