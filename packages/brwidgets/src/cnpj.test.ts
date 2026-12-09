import { describe, expect, it } from 'vitest';

import { cnpjMessages, formatCNPJ, isValidCNPJ } from './cnpj';
import { validate } from './testing';

describe('formatCNPJ', () => {
  it('formats the digits of a CNPJ', () => {
    expect(formatCNPJ('11222333000181')).toBe('11.222.333/0001-81');
  });

  it.each([[''], [null], [undefined]])('formats no value: %j', (value) => {
    expect(formatCNPJ(value)).toBe('');
  });
});

describe('isValidCNPJ', () => {
  it.each([['11222333000181'], ['00000000000191']])('accepts %s', (value) => {
    expect(validate(isValidCNPJ, value)).toBeUndefined();
  });

  it('refuses a value with the wrong length', () => {
    expect(validate(isValidCNPJ, '1122233300018')).toBe(
      cnpjMessages.cnpjLength.id,
    );
  });

  it.each([['11222333000180'], ['00000000000000']])(
    'refuses %s for its check digits',
    (value) => {
      expect(validate(isValidCNPJ, value)).toBe(cnpjMessages.cnpjInvalid.id);
    },
  );

  it.each([[undefined], [null], ['']])('accepts no value: %j', (value) => {
    expect(validate(isValidCNPJ, value)).toBeUndefined();
  });
});
