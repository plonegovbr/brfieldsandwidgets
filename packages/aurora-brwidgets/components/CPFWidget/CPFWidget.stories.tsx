import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlled } from '../../.storybook/ControlledWidget';
import { expect, fn } from '../../.storybook/test';
import { CPFWidget } from './CPFWidget';

const meta = {
  component: CPFWidget,
  tags: ['autodocs'],
  render: controlled(CPFWidget),
  args: {
    name: 'cpf',
    label: 'CPF',
    description: 'Informar o CPF',
    onChange: fn(),
    onBlur: fn(),
  },
  parameters: {
    docs: {
      description: {
        component: 'Cadastro de Pessoas Físicas: `999.999.999-99`.',
      },
    },
  },
} satisfies Meta<typeof CPFWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

/** An empty field. */
export const Default: Story = {};

/** A field with a value: the widget shows it formatted. */
export const WithValue: Story = {
  args: { value: '37731335453' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveValue('377.313.354-53');
  },
};

/** The editor types digits: the widget formats them, and stores only digits. */
export const Typing: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox'), '00829102868');
    await expect(args.onChange).toHaveBeenLastCalledWith('00829102868');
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
  args: { value: '37731335453', disabled: true },
  parameters: {
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
};

/** A read-only field. */
export const ReadOnly: Story = {
  args: { value: '37731335453', readOnly: true },
};

/** A field with a validation error, as the form shows it. */
export const WithError: Story = {
  args: {
    value: '37731335450',
    invalid: true,
    errorMessage: 'The CPF is not valid',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    await expect(canvas.getByText('The CPF is not valid')).toBeVisible();
  },
};
