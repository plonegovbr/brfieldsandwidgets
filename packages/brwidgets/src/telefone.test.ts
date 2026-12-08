import { describe, expect, it } from 'vitest';

import {
  applyMaskTelefone,
  isValidTelefone,
  telefoneMessages,
} from './telefone';
import { validate } from './testing';

describe('applyMaskTelefone', () => {
  it('applies mask to cellphone', () => {
    expect(applyMaskTelefone('11942539913')).toEqual('(11)94253-9913');
  });
  it('applies mask to fixed number', () => {
    expect(applyMaskTelefone('1142539913')).toEqual('(11)4253-9913');
  });
  it.each([[''], [null], [undefined]])(
    'returns an empty string for %j',
    (value) => {
      expect(applyMaskTelefone(value)).toEqual('');
    },
  );
});

describe('isValidTelefone', () => {
  it.each([['1133334444'], ['11987654321']])('accepts %s', (value) => {
    expect(validate(isValidTelefone, value)).toBeUndefined();
  });

  it('refuses a number that is too short', () => {
    expect(validate(isValidTelefone, '113333444')).toBe(
      telefoneMessages.telefoneLength.id,
    );
  });

  it('refuses a number that is too long', () => {
    expect(validate(isValidTelefone, '119876543210')).toBe(
      telefoneMessages.telefoneInvalid.id,
    );
  });

  it.each([['1103334444'], ['0133334444']])(
    'refuses %s for its format',
    (value) => {
      expect(validate(isValidTelefone, value)).toBe(
        telefoneMessages.telefoneInvalid.id,
      );
    },
  );

  it.each([[undefined], [null], ['']])('accepts no value: %j', (value) => {
    expect(validate(isValidTelefone, value)).toBeUndefined();
  });
});
