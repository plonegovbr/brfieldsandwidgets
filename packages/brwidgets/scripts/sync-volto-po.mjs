#!/usr/bin/env node
/**
 * Fill the translations of a Volto add-on's `.po` files from the catalogs of
 * this package, `locales/<language>/common.json`.
 *
 * The catalogs are the only source of the translations of the `brwidgets.*`
 * messages. Volto's `i18n` script writes the `.po` files from the add-on's
 * source, with empty translations for new messages; this script then sets
 * the `msgstr` of every `brwidgets.*` message to the catalog's text, or
 * empties it when the catalog of that language has none. Other messages are
 * left alone.
 *
 * Usage: node scripts/sync-volto-po.mjs <volto add-on locales folder> [--check]
 *
 * With `--check`, nothing is written, and the script exits with 1 when a
 * `.po` file is out of date.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PREFIX = 'brwidgets.';
const catalogsFolder = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../locales',
);

/**
 * Flatten a nested catalog into dotted keys.
 *
 * @param {object} tree The catalog, or a part of it.
 * @param {string} prefix The key of the part.
 * @returns {Record<string, string>} The messages, by dotted key.
 */
export function flatten(tree, prefix = '') {
  return Object.entries(tree).reduce((acc, [key, value]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'string') {
      acc[fullKey] = value;
    } else {
      Object.assign(acc, flatten(value, fullKey));
    }
    return acc;
  }, {});
}

/**
 * The catalog of a language, as Volto names it (`pt_BR` is `pt-BR` here).
 *
 * @param {string} voltoLanguage The language folder of the `.po` file.
 * @returns {Record<string, string>} The messages, or none.
 */
export function catalogFor(voltoLanguage) {
  const file = path.join(
    catalogsFolder,
    voltoLanguage.replace('_', '-'),
    'common.json',
  );
  if (!fs.existsSync(file)) return {};
  return flatten(JSON.parse(fs.readFileSync(file, 'utf8')));
}

const escape = (text) => text.replace(/\\/g, '\\\\').replace(/"/g, '\\"');

/**
 * Set the translation of every `brwidgets.*` message of a `.po` file.
 *
 * @param {string} content The `.po` file.
 * @param {Record<string, string>} catalog The messages of its language.
 * @returns {string} The `.po` file, updated.
 */
export function syncPo(content, catalog) {
  const lines = content.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const match = /^msgid "(.*)"$/.exec(lines[i]);
    if (!match || !match[1].startsWith(PREFIX)) continue;
    if (!lines[i + 1]?.startsWith('msgstr "')) {
      throw new Error(`No single-line msgstr after msgid "${match[1]}"`);
    }
    lines[i + 1] = `msgstr "${escape(catalog[match[1]] ?? '')}"`;
  }
  return lines.join('\n');
}

function main(argv) {
  const [localesFolder, ...flags] = argv;
  if (!localesFolder) {
    console.error('Usage: sync-volto-po.mjs <locales folder> [--check]');
    return 2;
  }
  const check = flags.includes('--check');
  const outdated = [];
  for (const language of fs.readdirSync(localesFolder)) {
    const poFile = path.join(localesFolder, language, 'LC_MESSAGES', 'volto.po');
    if (!fs.existsSync(poFile)) continue;
    const content = fs.readFileSync(poFile, 'utf8');
    const synced = syncPo(content, catalogFor(language));
    if (synced === content) continue;
    outdated.push(poFile);
    if (!check) fs.writeFileSync(poFile, synced);
  }
  for (const file of outdated) {
    console.log(`${check ? 'Out of date' : 'Updated'}: ${file}`);
  }
  return check && outdated.length ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exit(main(process.argv.slice(2)));
}
