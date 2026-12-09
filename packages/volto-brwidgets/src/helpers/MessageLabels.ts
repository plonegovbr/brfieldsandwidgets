/**
 * The messages of the validators, for Volto's message extraction.
 *
 * The validators live in `@plonegovbr/brwidgets`, with these messages. Volto's
 * `i18n` script only extracts messages from this package's source, so they
 * are declared here again, with the same ids and default messages; a test
 * keeps the two in step. Their translations come from the catalogs of
 * `@plonegovbr/brwidgets`: see its `scripts/sync-volto-po.mjs`.
 * @module helpers/MessageLabels
 */
import { defineMessages } from 'react-intl';

export const messages = defineMessages({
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
});
