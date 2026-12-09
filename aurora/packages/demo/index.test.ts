import { describe, expect, it } from 'vitest';
import type { ConfigType } from '@plone/registry';
import install from './index';

describe('install', () => {
  it('sets the languages of the demo site', () => {
    const config = {
      settings: { supportedLanguages: ['en'], defaultLanguage: 'de' },
    } as unknown as ConfigType;
    expect(install(config)).toBe(config);
    expect(config.settings.supportedLanguages).toEqual(['en', 'pt-BR']);
    expect(config.settings.defaultLanguage).toBe('en');
  });
});
