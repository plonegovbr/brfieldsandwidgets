/**
 * The validators of the widgets, for Volto and Plone Aurora.
 *
 * Both register a validator as a `validator` utility, matched to a field by
 * its widget, and call it with the field's value and a react-intl style
 * `formatMessage`.
 * @module validators
 */
import {
  isValidCep as validaCEP,
  isValidCnpj as validaCNPJ,
  isValidCpf as validaCPF,
  isValidPhone,
} from '@brazilian-utils/brazilian-utils';
import { messages, type MessageDescriptor } from './messages';

/** What Volto and Aurora pass to a validator, as these validators read it. */
export interface ValidatorArgs {
  /** The field's value: its digits only. */
  value?: unknown;
  /** Translate a message. */
  formatMessage: (message: MessageDescriptor) => string;
  /** Anything else the host passes. */
  [key: string]: unknown;
}

/** A validator: the error message, or nothing when the value is valid. */
export type Validator = (args: ValidatorArgs) => string | undefined;

/**
 * Validate a CEP.
 *
 * @param options What Volto or Aurora passes to a validator.
 * @returns The error message, or nothing when the value is valid.
 */
export const isValidCEP: Validator = ({ value, formatMessage }) => {
  if (typeof value !== 'string' || !value) return undefined;
  if (value.length !== 8) return formatMessage(messages.cepLength);
  if (!validaCEP(value)) return formatMessage(messages.cepInvalid);
  return undefined;
};

/**
 * Validate a CNPJ.
 *
 * @param options What Volto or Aurora passes to a validator.
 * @returns The error message, or nothing when the value is valid.
 */
export const isValidCNPJ: Validator = ({ value, formatMessage }) => {
  if (typeof value !== 'string' || !value) return undefined;
  if (value.length !== 14) return formatMessage(messages.cnpjLength);
  if (!validaCNPJ(value)) return formatMessage(messages.cnpjInvalid);
  return undefined;
};

/**
 * Validate a CPF.
 *
 * @param options What Volto or Aurora passes to a validator.
 * @returns The error message, or nothing when the value is valid.
 */
export const isValidCPF: Validator = ({ value, formatMessage }) => {
  if (typeof value !== 'string' || !value) return undefined;
  if (value.length !== 11) return formatMessage(messages.cpfLength);
  if (!validaCPF(value)) return formatMessage(messages.cpfInvalid);
  return undefined;
};

/**
 * Validate a phone number, landline or mobile, with its area code.
 *
 * @param options What Volto or Aurora passes to a validator.
 * @returns The error message, or nothing when the value is valid.
 */
export const isValidTelefone: Validator = ({ value, formatMessage }) => {
  if (typeof value !== 'string' || !value) return undefined;
  if (value.length < 10) return formatMessage(messages.telefoneLength);
  if (value.length > 11 || !isValidPhone(value)) {
    return formatMessage(messages.telefoneInvalid);
  }
  return undefined;
};

/** The widget each validator belongs to, as `plonegovbr.brfields` names it. */
export const validators: Record<string, Validator> = {
  cep: isValidCEP,
  cnpj: isValidCNPJ,
  cpf: isValidCPF,
  telefone: isValidTelefone,
};

/** The part of the Volto and Aurora configuration registry used here. */
export interface UtilityRegistry {
  registerUtility(options: {
    type: string;
    name: string;
    dependencies: Record<string, string>;
    method: Validator;
  }): unknown;
}

/**
 * Register the validator of each widget, as a `validator` utility that
 * depends on the widget.
 *
 * @param config The Volto or Aurora configuration registry.
 * @returns The configuration.
 */
export function registerValidators<T extends UtilityRegistry>(config: T): T {
  for (const [widget, method] of Object.entries(validators)) {
    config.registerUtility({
      type: 'validator',
      name: widget,
      dependencies: { widget },
      method,
    });
  }
  return config;
}
