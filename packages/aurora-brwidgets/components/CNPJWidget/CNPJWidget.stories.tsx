import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlled } from '../../.storybook/ControlledWidget';
import { expect, fn } from '../../.storybook/test';
import { CNPJWidget } from './CNPJWidget';

const meta = {
  component: CNPJWidget,
  tags: ['autodocs'],
  render: controlled(CNPJWidget),
  args: {
    name: 'cnpj',
    label: 'CNPJ',
    description: 'Informar o CNPJ',
    onChange: fn(),
    onBlur: fn(),
  },
  parameters: {
    docs: {
      description: {
        component:
          'Cadastro Nacional da Pessoa Jurídica: `99.999.999/9999-99`.',
      },
    },
  },
} satisfies Meta<typeof CNPJWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

/** An empty field. */
export const Default: Story = {};

/** A field with a value: the widget shows it formatted. */
export const WithValue: Story = {
  args: { value: '11222333000181' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveValue('11.222.333/0001-81');
  },
};

/** The editor types digits: the widget formats them, and stores only digits. */
export const Typing: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox'), '00000000000191');
    await expect(args.onChange).toHaveBeenLastCalledWith('00000000000191');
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
  args: { value: '11222333000181', disabled: true },
  parameters: {
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
};

/** A read-only field. */
export const ReadOnly: Story = {
  args: { value: '11222333000181', readOnly: true },
};

/** A field with a validation error, as the form shows it. */
export const WithError: Story = {
  args: {
    value: '11222333000180',
    invalid: true,
    errorMessage: 'The CNPJ is not valid',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    await expect(canvas.getByText('The CNPJ is not valid')).toBeVisible();
  },
};
