/**
 * The messages of the validators.
 *
 * Each id is a key of the translation catalogs in `locales/<language>/common.json`:
 * Plone Aurora reads them as i18next keys, and the Volto add-on's `.po` files
 * are generated from them. The default message is the English text.
 * @module messages
 */

/** A message, as react-intl's `formatMessage` and Aurora's validators take it. */
export interface MessageDescriptor {
  /** The key of the message in the translation catalogs. */
  id: string;
  /** The English text, used when a catalog has no translation. */
  defaultMessage: string;
}

export const messages = {
  cepLength: {
    id: 'brwidgets.cep.length',
    defaultMessage: 'The CEP must have the format 99999-999',
  },
  cepInvalid: {
    id: 'brwidgets.cep.invalid',
    defaultMessage: 'The CEP is not valid',
  },
  cnpjLength: {
    id: 'brwidgets.cnpj.length',
    defaultMessage: 'The CNPJ must have the format 99.999.999/9999-99',
  },
  cnpjInvalid: {
    id: 'brwidgets.cnpj.invalid',
    defaultMessage: 'The CNPJ is not valid',
  },
  cpfLength: {
    id: 'brwidgets.cpf.length',
    defaultMessage: 'The CPF must have the format 999.999.999-99',
  },
  cpfInvalid: {
    id: 'brwidgets.cpf.invalid',
    defaultMessage: 'The CPF is not valid',
  },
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
