/**
 * CNPJ: formatting, messages and validation.
 * @module cnpj
 */
import { formatCnpj, isValidCnpj } from '@brazilian-utils/brazilian-utils';
import type { MaybeString } from './mask';
import type { MessageDescriptor, Validator } from './types';

/** The messages of the CNPJ validator. */
export const cnpjMessages = {
  cnpjLength: {
    id: 'brwidgets.cnpj.length',
    defaultMessage: 'The CNPJ must have the format 99.999.999/9999-99',
  },
  cnpjInvalid: {
    id: 'brwidgets.cnpj.invalid',
    defaultMessage: 'The CNPJ is not valid',
  },
} satisfies Record<string, MessageDescriptor>;

/**
 * Format a CNPJ: `99.999.999/9999-99`.
 *
 * @param value The digits of the CNPJ.
 * @returns The formatted CNPJ.
 */
export const formatCNPJ = (value: MaybeString): string =>
  formatCnpj(value ?? '');

/**
 * Validate a CNPJ.
 *
 * @param options What Volto or Aurora passes to a validator.
 * @returns The error message, or nothing when the value is valid.
 */
export const isValidCNPJ: Validator = ({ value, formatMessage }) => {
  if (typeof value !== 'string' || !value) return undefined;
  if (value.length !== 14) return formatMessage(cnpjMessages.cnpjLength);
  if (!isValidCnpj(value)) return formatMessage(cnpjMessages.cnpjInvalid);
  return undefined;
};
