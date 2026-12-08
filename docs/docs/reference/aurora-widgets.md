---
myst:
  html_meta:
    "description": "The widgets and validators the aurora-brwidgets add-on provides for Plone Aurora."
    "property=og:description": "The widgets and validators the aurora-brwidgets add-on provides for Plone Aurora."
    "property=og:title": "Plone Aurora add-on"
    "keywords": "Plone, Plone Aurora, aurora-brwidgets, brwidgets, widgets, validators"
---

(reference-aurora-widgets)=

# Plone Aurora add-on

The add-on's default export registers the widgets below in the configuration of Plone Aurora.
Its package lists `@plonegovbr/brwidgets` in its `addons`, so Plone Aurora loads that package too.

## Widgets

| Name | Widget | Shows |
|---|---|---|
| `cep` | `CEPWidget` | `01310-100` |
| `cnpj` | `CNPJWidget` | `11.222.333/0001-81` |
| `cpf` | `CPFWidget` | `377.313.354-53` |
| `telefone` | `TelefoneWidget` | `(11)98765-4321` or `(11)3333-4444` |

The widgets are registered by name with `config.registerWidget`, under the `widget` key.

Every widget:

-   takes the props of the Plone Aurora widget contract, `FormWidgetProps`;
-   shows the value formatted while the editor types;
-   calls `onChange` with the value's digits, or an empty string when the input is empty;
-   limits the input to the length of a formatted value;
-   sets the class of its name on the field.

Plone Aurora has no view widgets, so the add-on has none.

## Validators

`@plonegovbr/brwidgets` registers one `validator` utility per widget, with a dependency on that widget, and with the same methods as the Volto add-on.
See {ref}`the validators of the Volto add-on <reference-widgets>`.

Plone Aurora reads the translations of their messages from the package's `locales/<language>/common.json`.

## Components

| Component | Module |
|---|---|
| `MaskedTextWidget` | `components/MaskedTextWidget/MaskedTextWidget` |

`MaskedTextWidget` is the text field every widget is built on.
It takes the props of a Plone Aurora widget, a `format` function that formats the digits of a value, and a `maxLength`.

## Storybook

Every component has stories next to its source, under {guilabel}`Aurora add-on` in the published [Storybook](https://plonegovbr.github.io/brfieldsandwidgets/storybook/).
