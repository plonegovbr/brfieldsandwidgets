/**
 * Phone numbers, landline or mobile, with their area code: formatting, messages and validation.
 * @module telefone
 */
import { isValidPhone } from '@brazilian-utils/brazilian-utils';
import { applyMask, mapToNumbers, type MaybeString } from './mask';
import type { MessageDescriptor, Validator } from './types';

/** The messages of the phone number validator. */
export const telefoneMessages = {
  telefoneLength: {
    id: 'brwidgets.telefone.length',
    defaultMessage:
      'The phone number must have the format (99) 9999-999 or (99) 99999-999',
  },
  telefoneInvalid: {
    id: 'brwidgets.telefone.invalid',
    defaultMessage: 'The phone number is not valid',
  },
} satisfies Record<string, MessageDescriptor>;

/**
 * Format a phone number: `(99)9999-9999` for a landline, `(99)99999-9999`
 * for a mobile number.
 *
 * @param value The phone number.
 * @returns The formatted phone number.
 */
export const applyMaskTelefone = (value: MaybeString): string => {
  const digits = mapToNumbers(value).join('');
  if (!digits) return '';
  const mask = digits.length === 11 ? '(99)99999-9999' : '(99)9999-9999';
  return applyMask(digits, mask);
};

/**
 * Format a phone number, landline or mobile, with its area code.
 *
 * @param value The digits of the phone number.
 * @returns The formatted phone number.
 */
export const formatTelefone = applyMaskTelefone;

/**
 * Validate a phone number, landline or mobile, with its area code.
 *
 * @param options What Volto or Aurora passes to a validator.
 * @returns The error message, or nothing when the value is valid.
 */
export const isValidTelefone: Validator = ({ value, formatMessage }) => {
  if (typeof value !== 'string' || !value) return undefined;
  if (value.length < 10) return formatMessage(telefoneMessages.telefoneLength);
  if (value.length > 11 || !isValidPhone(value)) {
    return formatMessage(telefoneMessages.telefoneInvalid);
  }
  return undefined;
};
