import { describe, expect, it } from 'vitest';

import { cpfMessages, formatCPF, isValidCPF } from './cpf';
import { validate } from './testing';

describe('formatCPF', () => {
  it('formats the digits of a CPF', () => {
    expect(formatCPF('37731335453')).toBe('377.313.354-53');
  });

  it.each([[''], [null], [undefined]])('formats no value: %j', (value) => {
    expect(formatCPF(value)).toBe('');
  });
});

describe('isValidCPF', () => {
  it.each([['37731335453'], ['00829102868']])('accepts %s', (value) => {
    expect(validate(isValidCPF, value)).toBeUndefined();
  });

  it.each([['3773133545'], ['377313354530']])(
    'refuses %s for its length',
    (value) => {
      expect(validate(isValidCPF, value)).toBe(cpfMessages.cpfLength.id);
    },
  );

  it.each([['37731335450'], ['99999999999']])(
    'refuses %s for its check digits',
    (value) => {
      expect(validate(isValidCPF, value)).toBe(cpfMessages.cpfInvalid.id);
    },
  );

  it.each([[undefined], [null], ['']])('accepts no value: %j', (value) => {
    expect(validate(isValidCPF, value)).toBeUndefined();
  });
});
