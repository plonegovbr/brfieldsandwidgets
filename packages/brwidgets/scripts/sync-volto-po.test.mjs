import { describe, expect, it } from 'vitest';

import { messages } from '../src/messages';
import { catalogFor, flatten, syncPo } from './sync-volto-po.mjs';

const PO = `msgid ""
msgstr ""

#. Default: "The CEP is not valid"
#: helpers/messages
msgid "brwidgets.cep.invalid"
msgstr ""

#. Default: "Other"
#: components/Other
msgid "other.message"
msgstr "Kept"
`;

describe('flatten', () => {
  it('turns nested keys into dotted keys', () => {
    expect(flatten({ a: { b: 'x', c: { d: 'y' } } })).toEqual({
      'a.b': 'x',
      'a.c.d': 'y',
    });
  });
});

describe('syncPo', () => {
  it('sets the translation of a brwidgets message', () => {
    const synced = syncPo(PO, { 'brwidgets.cep.invalid': 'O CEP "x"' });
    expect(synced).toContain(
      'msgid "brwidgets.cep.invalid"\nmsgstr "O CEP \\"x\\""',
    );
  });

  it('empties a translation the catalog does not have', () => {
    const po = PO.replace(
      'msgid "brwidgets.cep.invalid"\nmsgstr ""',
      'msgid "brwidgets.cep.invalid"\nmsgstr "Old"',
    );
    expect(syncPo(po, {})).toContain(
      'msgid "brwidgets.cep.invalid"\nmsgstr ""',
    );
  });

  it('leaves the other messages alone', () => {
    expect(syncPo(PO, {})).toContain('msgid "other.message"\nmsgstr "Kept"');
  });
});

describe('catalogs', () => {
  const ids = Object.values(messages)
    .map((message) => message.id)
    .sort();

  it.each([['en'], ['pt_BR']])('%s translates every message', (language) => {
    expect(Object.keys(catalogFor(language)).sort()).toEqual(ids);
  });

  it('has the default messages in English', () => {
    const english = catalogFor('en');
    for (const message of Object.values(messages)) {
      expect(english[message.id]).toBe(message.defaultMessage);
    }
  });
});
