/**
 * The messages of the validators, from the module of each kind of value.
 *
 * Each id is a key of the translation catalogs in `locales/<language>/common.json`:
 * Plone Aurora reads them as i18next keys, and the Volto add-on's `.po` files
 * are generated from them. The default message is the English text.
 * @module messages
 */
import { cepMessages } from './cep';
import { cnpjMessages } from './cnpj';
import { cpfMessages } from './cpf';
import { telefoneMessages } from './telefone';

export type { MessageDescriptor } from './types';

export const messages = {
  ...cepMessages,
  ...cnpjMessages,
  ...cpfMessages,
  ...telefoneMessages,
};
