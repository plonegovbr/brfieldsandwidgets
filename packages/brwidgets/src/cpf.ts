/**
 * CPF: formatting, messages and validation.
 * @module cpf
 */
import { formatCpf, isValidCpf } from '@brazilian-utils/brazilian-utils';
import type { MaybeString } from './mask';
import type { MessageDescriptor, Validator } from './types';

/** The messages of the CPF validator. */
export const cpfMessages = {
  cpfLength: {
    id: 'brwidgets.cpf.length',
    defaultMessage: 'The CPF must have the format 999.999.999-99',
  },
  cpfInvalid: {
    id: 'brwidgets.cpf.invalid',
    defaultMessage: 'The CPF is not valid',
  },
} satisfies Record<string, MessageDescriptor>;

/**
 * Format a CPF: `999.999.999-99`.
 *
 * @param value The digits of the CPF.
 * @returns The formatted CPF.
 */
export const formatCPF = (value: MaybeString): string => formatCpf(value ?? '');

/**
 * Validate a CPF.
 *
 * @param options What Volto or Aurora passes to a validator.
 * @returns The error message, or nothing when the value is valid.
 */
export const isValidCPF: Validator = ({ value, formatMessage }) => {
  if (typeof value !== 'string' || !value) return undefined;
  if (value.length !== 11) return formatMessage(cpfMessages.cpfLength);
  if (!isValidCpf(value)) return formatMessage(cpfMessages.cpfInvalid);
  return undefined;
};
