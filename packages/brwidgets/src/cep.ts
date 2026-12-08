/**
 * CEP: formatting, messages and validation.
 * @module cep
 */
import { formatCep, isValidCep } from '@brazilian-utils/brazilian-utils';
import type { MaybeString } from './mask';
import type { MessageDescriptor, Validator } from './types';

/** The messages of the CEP validator. */
export const cepMessages = {
  cepLength: {
    id: 'brwidgets.cep.length',
    defaultMessage: 'The CEP must have the format 99999-999',
  },
  cepInvalid: {
    id: 'brwidgets.cep.invalid',
    defaultMessage: 'The CEP is not valid',
  },
} satisfies Record<string, MessageDescriptor>;

/**
 * Format a CEP: `99999-999`.
 *
 * @param value The digits of the CEP.
 * @returns The formatted CEP.
 */
export const formatCEP = (value: MaybeString): string => formatCep(value ?? '');

/**
 * Validate a CEP.
 *
 * @param options What Volto or Aurora passes to a validator.
 * @returns The error message, or nothing when the value is valid.
 */
export const isValidCEP: Validator = ({ value, formatMessage }) => {
  if (typeof value !== 'string' || !value) return undefined;
  if (value.length !== 8) return formatMessage(cepMessages.cepLength);
  if (!isValidCep(value)) return formatMessage(cepMessages.cepInvalid);
  return undefined;
};
