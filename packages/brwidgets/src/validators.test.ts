import { describe, expect, it, vi } from 'vitest';

import { registerValidators, validators } from './validators';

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
