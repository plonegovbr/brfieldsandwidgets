import { describe, expect, it, vi } from 'vitest';

import { messages, type MessageDescriptor } from './messages';
import {
  isValidCEP,
  isValidCNPJ,
  isValidCPF,
  isValidTelefone,
  registerValidators,
  validators,
  type Validator,
} from './validators';

/**
 * Run a validator as Volto and Aurora do, with a `formatMessage` that
 * returns the message id.
 *
 * @param validator The validator.
 * @param value The value to validate.
 * @returns What the validator returns.
 */
function validate(validator: Validator, value: any) {
  return validator({
    value,
    field: {},
    formData: {},
    formatMessage: (message: MessageDescriptor) => message.id,
  });
}

describe('isValidCEP', () => {
  it.each([['01310100'], ['70609370']])('accepts %s', (value) => {
    expect(validate(isValidCEP, value)).toBeUndefined();
  });

  it.each([['0131010'], ['013101000']])(
    'refuses %s for its length',
    (value) => {
      expect(validate(isValidCEP, value)).toBe(messages.cepLength.id);
    },
  );

  it.each([[undefined], [null], ['']])('accepts no value: %j', (value) => {
    expect(validate(isValidCEP, value)).toBeUndefined();
  });
});

describe('isValidCNPJ', () => {
  it.each([['11222333000181'], ['00000000000191']])('accepts %s', (value) => {
    expect(validate(isValidCNPJ, value)).toBeUndefined();
  });

  it('refuses a value with the wrong length', () => {
    expect(validate(isValidCNPJ, '1122233300018')).toBe(messages.cnpjLength.id);
  });

  it.each([['11222333000180'], ['00000000000000']])(
    'refuses %s for its check digits',
    (value) => {
      expect(validate(isValidCNPJ, value)).toBe(messages.cnpjInvalid.id);
    },
  );

  it.each([[undefined], [null], ['']])('accepts no value: %j', (value) => {
    expect(validate(isValidCNPJ, value)).toBeUndefined();
  });
});

describe('isValidCPF', () => {
  it.each([['37731335453'], ['00829102868']])('accepts %s', (value) => {
    expect(validate(isValidCPF, value)).toBeUndefined();
  });

  it.each([['3773133545'], ['377313354530']])(
    'refuses %s for its length',
    (value) => {
      expect(validate(isValidCPF, value)).toBe(messages.cpfLength.id);
    },
  );

  it.each([['37731335450'], ['99999999999']])(
    'refuses %s for its check digits',
    (value) => {
      expect(validate(isValidCPF, value)).toBe(messages.cpfInvalid.id);
    },
  );

  it.each([[undefined], [null], ['']])('accepts no value: %j', (value) => {
    expect(validate(isValidCPF, value)).toBeUndefined();
  });
});

describe('isValidTelefone', () => {
  it.each([['1133334444'], ['11987654321']])('accepts %s', (value) => {
    expect(validate(isValidTelefone, value)).toBeUndefined();
  });

  it('refuses a number that is too short', () => {
    expect(validate(isValidTelefone, '113333444')).toBe(
      messages.telefoneLength.id,
    );
  });

  it('refuses a number that is too long', () => {
    expect(validate(isValidTelefone, '119876543210')).toBe(
      messages.telefoneInvalid.id,
    );
  });

  it.each([['1103334444'], ['0133334444']])(
    'refuses %s for its format',
    (value) => {
      expect(validate(isValidTelefone, value)).toBe(
        messages.telefoneInvalid.id,
      );
    },
  );

  it.each([[undefined], [null], ['']])('accepts no value: %j', (value) => {
    expect(validate(isValidTelefone, value)).toBeUndefined();
  });
});

describe('registerValidators', () => {
  it('registers one validator per widget, depending on the widget', () => {
    const config = { registerUtility: vi.fn() };
    expect(registerValidators(config)).toBe(config);
    expect(config.registerUtility).toHaveBeenCalledTimes(4);
    for (const [widget, method] of Object.entries(validators)) {
      expect(config.registerUtility).toHaveBeenCalledWith({
        type: 'validator',
        name: widget,
        dependencies: { widget },
        method,
      });
    }
  });

  it('covers the widgets of plonegovbr.brfields', () => {
    expect(Object.keys(validators).sort()).toEqual([
      'cep',
      'cnpj',
      'cpf',
      'telefone',
    ]);
  });
});
