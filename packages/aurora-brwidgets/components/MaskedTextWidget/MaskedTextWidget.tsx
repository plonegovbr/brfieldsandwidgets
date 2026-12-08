import type { FormWidgetProps } from '@plone/types';
import { TextField } from '@plone/quanta';
import { cleanUpValue, type MaybeString } from '@plonegovbr/brwidgets';

export interface MaskedTextWidgetProps extends FormWidgetProps<string> {
  /** Format the digits of the value for display. */
  format: (value: MaybeString) => string;
  /** Maximum length of the formatted value. */
  maxLength?: number;
}

/**
 * A text field that shows its value formatted while the editor types, and
 * hands the form only its digits. The widgets of this package are built on it.
 */
export function MaskedTextWidget({
  name,
  value,
  onChange,
  onBlur,
  label,
  description,
  placeholder,
  required,
  disabled,
  readOnly,
  invalid,
  errorMessage,
  className,
  format,
  maxLength,
}: MaskedTextWidgetProps) {
  return (
    <TextField
      name={name}
      // The control is controlled: the stored digits, formatted.
      value={format(value)}
      onChange={(next) => onChange(cleanUpValue(next))}
      onBlur={onBlur}
      label={label}
      description={description}
      placeholder={placeholder}
      inputMode="numeric"
      maxLength={maxLength}
      isRequired={required}
      isDisabled={disabled}
      isReadOnly={readOnly}
      isInvalid={invalid}
      errorMessage={errorMessage}
      // Validation is the form's job, not the browser's.
      validationBehavior="aria"
      className={className}
    />
  );
}

MaskedTextWidget.displayName = 'MaskedTextWidget';
export default MaskedTextWidget;
