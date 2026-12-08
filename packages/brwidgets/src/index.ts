import { registerValidators, type UtilityRegistry } from './validators';

export {
  applyMask,
  cleanUpValue,
  mapToNumbers,
  type MaybeString,
} from './mask';
export { cepMessages, formatCEP, isValidCEP } from './cep';
export { cnpjMessages, formatCNPJ, isValidCNPJ } from './cnpj';
export { cpfMessages, formatCPF, isValidCPF } from './cpf';
export {
  applyMaskTelefone,
  formatTelefone,
  isValidTelefone,
  telefoneMessages,
} from './telefone';
export { messages } from './messages';
export type { MessageDescriptor, Validator, ValidatorArgs } from './types';
export {
  registerValidators,
  validators,
  type UtilityRegistry,
} from './validators';

/**
 * Apply this package to a configuration registry: register the validators.
 *
 * Plone Aurora calls it when an add-on lists this package in its `addons`,
 * and then loads the translations in `locales/` as well.
 *
 * @param config The Volto or Aurora configuration registry.
 * @returns The configuration.
 */
export default function install<T extends UtilityRegistry>(config: T): T {
  return registerValidators(config);
}
