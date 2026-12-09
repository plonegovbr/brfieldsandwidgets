import { describe, expect, it, vi } from 'vitest';
import install, { validators } from './index';

describe('install', () => {
  it('registers the validators and returns the configuration', () => {
    const config = { registerUtility: vi.fn() };
    expect(install(config)).toBe(config);
    expect(config.registerUtility).toHaveBeenCalledTimes(
      Object.keys(validators).length,
    );
  });
});
