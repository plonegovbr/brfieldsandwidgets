/**
 * The registration of the validators, for Volto and Plone Aurora.
 *
 * Both register a validator as a `validator` utility, matched to a field by
 * its widget, and call it with the field's value and a react-intl style
 * `formatMessage`.
 * @module validators
 */
import { isValidCEP } from './cep';
import { isValidCNPJ } from './cnpj';
import { isValidCPF } from './cpf';
import { isValidTelefone } from './telefone';
import type { Validator } from './types';

export type { Validator, ValidatorArgs } from './types';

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
