---
myst:
  html_meta:
    "description": "Add the aurora-brwidgets add-on to a Plone Aurora app."
    "property=og:description": "Add the aurora-brwidgets add-on to a Plone Aurora app."
    "property=og:title": "How to install the Plone Aurora frontend"
    "keywords": "Plone, Plone Aurora, aurora-brwidgets, install, add-on"
---

(howto-install-the-aurora-frontend)=

# How to install the Plone Aurora frontend

This guide shows you how to add `@plonegovbr/aurora-brwidgets` to a Plone Aurora app.

Do {doc}`install` first.
The backend fields name the widgets this add-on registers.

## Requirements

| | |
|---|---|
| Plone Aurora | 1.0.0-alpha.35 or later |
| React | 19 |
| Backend | `plone.volto` 6.2.1 or later, with its `plone.volto:aurora` profile applied |

## Add the add-on

1.  Add the package to the dependencies of the app.

    ```shell
    pnpm add @plonegovbr/aurora-brwidgets
    ```

2.  Add it to the add-ons in the app's `registry.config.ts`.

    ```ts
    import { addons } from '@plone/aurora/registry.config';

    addons.push('@plonegovbr/aurora-brwidgets');

    export { addons };
    ```

    Plone Aurora loads `@plonegovbr/brwidgets` with it, which registers the validators and brings the translations of their messages.

3.  Restart the app.

## Show the messages in Brazilian Portuguese

Plone Aurora uses only the languages in `config.settings.supportedLanguages`, which holds only English by default.
To show the messages in Brazilian Portuguese, the app's configuration must add `pt-BR` to that list.

## Verify the installation

Open the edit form of a content type that uses one of the fields, and choose {guilabel}`Metadata`.
The field shows its value formatted, such as `01310-100` for a CEP.

See {doc}`/reference/aurora-widgets` for everything the add-on registers.
