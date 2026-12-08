---
myst:
  html_meta:
    "description": "Create the demo sites of the repository, with a content type using every field and an example item."
    "property=og:description": "Create the demo sites of the repository, with a content type using every field and an example item."
    "property=og:title": "How to use the demo profiles"
    "keywords": "Plone, plonegovbr.brfields, demo, profile, example content, Volto, Plone Aurora"
---

(howto-use-the-demo-profile)=

# How to use the demo profiles

This guide shows you how to create the demo sites of the repository, which have a content type using every field and an example item.

The demo profiles belong to `demo`, the Plone project in the `backend/` folder of the repository.
They aren't part of the published `plonegovbr.brfields` package.

## Prerequisites

-   A clone of the [repository](https://github.com/plonegovbr/brfieldsandwidgets), with the backend installed by `make install`.

## Create the sites

From the repository root, run the following command.

```shell
make backend-create-site
```

It creates one Plone site per frontend, each with its own example content:

| Site | Profiles | Frontend |
|---|---|---|
| `volto` | `demo:default`, `demo:volto` | Volto, `make volto-start`, at `http://localhost:3000` |
| `aurora` | `demo:default`, `demo:aurora` | Plone Aurora, `make aurora-start`, at `http://localhost:3100` |

The command leaves a site that already exists as it is.
To create the sites again, remove them first.

```shell
cd backend
DELETE_EXISTING=1 make create-site
```

```{warning}
`DELETE_EXISTING=1` deletes the sites and everything in them.
```

Each site has the `DemoContent` content type, and an item named **Exemplo** at its root.

See {doc}`/reference/profiles` for everything the profiles apply.

## The frontends of the demo sites

Each frontend app has a `demo` add-on of its own, in its `packages/demo` folder, which plays the part `demo` plays in the backend.
It installs the widgets add-on, which its `addons` lists, and holds the configuration of the demo site.

| App | Add-on | Installs | Configures |
|---|---|---|---|
| `volto/` | `volto/packages/demo` | `@plonegovbr/volto-brwidgets` | The build includes the translations of Brazilian Portuguese and English only. |
| `aurora/` | `aurora/packages/demo` | `@plonegovbr/aurora-brwidgets` | The interface is in Brazilian Portuguese for a browser that asks for it, and in English otherwise. |

The apps register only `demo`, in `volto/volto.config.js` and `aurora/registry.config.ts`.
They aren't published.
