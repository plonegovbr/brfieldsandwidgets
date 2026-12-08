import type { ConfigType } from '@plone/registry';

/** The languages of the interface: the demo site is in Brazilian Portuguese. */
export const SUPPORTED_LANGUAGES = ['en', 'pt-BR'];

/**
 * The language of a browser that asks for none of them, and the fallback of a
 * missing translation. Plone Aurora's Brazilian Portuguese catalog doesn't
 * translate every message yet: with `pt-BR` here, those would show as keys.
 */
export const DEFAULT_LANGUAGE = 'en';

/**
 * Set the languages of the interface. Plone Aurora supports only English
 * unless the app's configuration adds more.
 *
 * @param config The Plone Aurora configuration.
 * @returns The configuration.
 */
export default function install(config: ConfigType) {
  config.settings.supportedLanguages = SUPPORTED_LANGUAGES;
  config.settings.defaultLanguage = DEFAULT_LANGUAGE;
  return config;
}
