import { describe, expect, it } from 'vitest';

import { cepMessages, formatCEP, isValidCEP } from './cep';
import { validate } from './testing';

describe('formatCEP', () => {
  it('formats the digits of a CEP', () => {
    expect(formatCEP('70609370')).toBe('70609-370');
  });

  it.each([[''], [null], [undefined]])('formats no value: %j', (value) => {
    expect(formatCEP(value)).toBe('');
  });
});

describe('isValidCEP', () => {
  it.each([['01310100'], ['70609370']])('accepts %s', (value) => {
    expect(validate(isValidCEP, value)).toBeUndefined();
  });

  it.each([['0131010'], ['013101000']])(
    'refuses %s for its length',
    (value) => {
      expect(validate(isValidCEP, value)).toBe(cepMessages.cepLength.id);
    },
  );

  it.each([[undefined], [null], ['']])('accepts no value: %j', (value) => {
    expect(validate(isValidCEP, value)).toBeUndefined();
  });
});
