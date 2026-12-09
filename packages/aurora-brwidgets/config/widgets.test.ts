import { describe, expect, it, vi } from 'vitest';
import type { ConfigType } from '@plone/registry';
import install from '../index';
import { CEPWidget } from '../components/CEPWidget/CEPWidget';
import { CNPJWidget } from '../components/CNPJWidget/CNPJWidget';
import { CPFWidget } from '../components/CPFWidget/CPFWidget';
import { TelefoneWidget } from '../components/TelefoneWidget/TelefoneWidget';

describe('install', () => {
  it('registers a widget for each field of plonegovbr.brfields', () => {
    const config = { registerWidget: vi.fn() } as unknown as ConfigType;
    expect(install(config)).toBe(config);
    expect(config.registerWidget).toHaveBeenCalledWith({
      key: 'widget',
      definition: {
        cep: CEPWidget,
        cnpj: CNPJWidget,
        cpf: CPFWidget,
        telefone: TelefoneWidget,
      },
    });
  });
});
