import { describe, expect, it } from 'vitest';
import type { ConfigType } from '@plone/registry';
import applyConfig from './index';

describe('applyConfig', () => {
  it('limits the translations to those of the demo site', () => {
    const config = {
      settings: { supportedLanguages: ['en', 'de', 'pt_BR'] },
    } as unknown as ConfigType;
    expect(applyConfig(config)).toBe(config);
    expect(config.settings.supportedLanguages).toEqual(['pt-br', 'en']);
  });
});
