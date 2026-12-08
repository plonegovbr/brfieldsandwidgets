import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlled } from '../../.storybook/ControlledWidget';
import { expect, fn } from '../../.storybook/test';
import { TelefoneWidget } from './TelefoneWidget';

const meta = {
  component: TelefoneWidget,
  tags: ['autodocs'],
  render: controlled(TelefoneWidget),
  args: {
    name: 'telefone',
    label: 'Telefone',
    description: 'Informar o Telefone',
    onChange: fn(),
    onBlur: fn(),
  },
  parameters: {
    docs: {
      description: {
        component:
          'A landline, `(99)9999-9999`, or a mobile number, `(99)99999-9999`, with its area code.',
      },
    },
  },
} satisfies Meta<typeof TelefoneWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

/** An empty field. */
export const Default: Story = {};

/** A field with a value: the widget shows it formatted. */
export const WithValue: Story = {
  args: { value: '61994340171' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveValue('(61)99434-0171');
  },
};

/** The editor types digits: the widget formats them, and stores only digits. */
export const Typing: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox'), '6133011285');
    await expect(args.onChange).toHaveBeenLastCalledWith('6133011285');
  },
};

/** A required field. */
export const Required: Story = {
  args: { required: true },
};

/**
 * A disabled field. Quanta greys out a disabled field's text. WCAG asks no
 * contrast of inactive controls, but axe does not tie the description to
 * the disabled field.
 */
export const Disabled: Story = {
  args: { value: '61994340171', disabled: true },
  parameters: {
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
};

/** A read-only field. */
export const ReadOnly: Story = {
  args: { value: '61994340171', readOnly: true },
};

/** A field with a validation error, as the form shows it. */
export const WithError: Story = {
  args: {
    value: '113333444',
    invalid: true,
    errorMessage: 'The phone number is not valid',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    await expect(
      canvas.getByText('The phone number is not valid'),
    ).toBeVisible();
  },
};
