import type { ConfigType } from '@plone/registry';

/**
 * The languages whose translations the build includes. Volto reads the
 * languages of the site from the backend, and the demo site is in Brazilian
 * Portuguese.
 */
export const SUPPORTED_LANGUAGES = ['pt-br', 'en'];

/**
 * Set the languages whose translations the build includes.
 *
 * @param config The Volto configuration.
 * @returns The configuration.
 */
export default function install(config: ConfigType) {
  config.settings.supportedLanguages = SUPPORTED_LANGUAGES;
  return config;
}
