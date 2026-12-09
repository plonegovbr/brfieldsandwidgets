---
myst:
  html_meta:
    "description": "The GenericSetup profiles of plonegovbr.brfields, and those of the demo project of its repository."
    "property=og:description": "The GenericSetup profiles of plonegovbr.brfields, and those of the demo project of its repository."
    "property=og:title": "Profiles"
    "keywords": "Plone, GenericSetup, plonegovbr.brfields, profile, demo"
---

(reference-profiles)=

# Profiles

## `plonegovbr.brfields`

| Profile | Title | Version |
|---|---|---|
| `plonegovbr.brfields:default` | Brazilian Fields for Dexterity and Volto: Install | `1000` |
| `plonegovbr.brfields:uninstall` | Brazilian Fields for Dexterity and Volto: Uninstall | |

### `default`

-   Registers the browser layer `plonegovbr.brfields.interfaces.IBrowserLayer`.
-   Depends on `plone.volto:default`.

### `uninstall`

-   Removes the browser layer.

The uninstall profile is hidden from the site creation form and the add-ons control panel.

```{versionremoved} 1.0.0b2
The `plonegovbr.brfields:demo` profile, and the `DemoContent` type.
They moved to the demo project of the repository, below.
```

## The demo project

The `backend/` folder of the repository holds `demo`, a Plone project to develop and try the package.
It isn't published.

| Profile | Title | Version |
|---|---|---|
| `demo:default` | Brazilian Fields Demo: Install | `1000` |
| `demo:volto` | Brazilian Fields Demo: Volto example content | `1000` |
| `demo:aurora` | Brazilian Fields Demo: Plone Aurora example content | `1000` |

### `demo:default`

-   Depends on `plonegovbr.brfields:default`.
-   Registers the browser layer `demo.interfaces.IBrowserLayer`.
-   Adds the `DemoContent` content type, using every field of the package.
-   Adds `DemoContent` to the types shown in the navigation.

### `demo:volto`

-   Depends on `demo:default`.
-   Enables the Barceloneta theme.
-   Imports the example content of the Volto site: the site root's title and blocks, and a published `DemoContent` named `exemplo`.

### `demo:aurora`

-   Depends on `demo:default` and `plone.volto:aurora`, which configures the site for Plone Aurora.
-   Imports the example content of the Plone Aurora site: the site root's title and blocks, in the `main` region, and a published `DemoContent` named `exemplo`.

### `DemoContent`

| Field | Type | Fieldset |
|---|---|---|
| `title` | `TextLine` | default |
| `description` | `TextLine` | default |
| `cnpj` | `CNPJ` | default |
| `cpf` | `CPF` | default |
| `estado` | `Estados` | `endereco` |
| `cep` | `CEP` | `endereco` |
| `telefone` | `Telefone` | `contato` |
| `fax` | `Telefone` | `contato` |

The type is folderish, addable anywhere, and needs the `cmf.AddPortalContent` permission.
Its behaviors are `plone.namefromtitle`, `plone.shortname`, and `plone.excludefromnavigation`.
