import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlled } from '../../.storybook/ControlledWidget';
import { expect, fn } from '../../.storybook/test';
import { CEPWidget } from './CEPWidget';

const meta = {
  component: CEPWidget,
  tags: ['autodocs'],
  render: controlled(CEPWidget),
  args: {
    name: 'cep',
    label: 'CEP',
    description: 'Informar o CEP',
    onChange: fn(),
    onBlur: fn(),
  },
  parameters: {
    docs: {
      description: {
        component: 'Código de Endereçamento Postal: `99999-999`.',
      },
    },
  },
} satisfies Meta<typeof CEPWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

/** An empty field. */
export const Default: Story = {};

/** A field with a value: the widget shows it formatted. */
export const WithValue: Story = {
  args: { value: '70609370' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveValue('70609-370');
  },
};

/** The editor types digits: the widget formats them, and stores only digits. */
export const Typing: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox'), '01330001');
    await expect(args.onChange).toHaveBeenLastCalledWith('01330001');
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
  args: { value: '70609370', disabled: true },
  parameters: {
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
};

/** A read-only field. */
export const ReadOnly: Story = {
  args: { value: '70609370', readOnly: true },
};

/** A field with a validation error, as the form shows it. */
export const WithError: Story = {
  args: {
    value: '0133000',
    invalid: true,
    errorMessage: 'The CEP must have the format 99999-999',
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    await expect(
      canvas.getByText('The CEP must have the format 99999-999'),
    ).toBeVisible();
  },
};
