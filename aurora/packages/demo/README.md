# demo

The demo project of the Aurora app, as `demo` in `backend/` is the Plone project.
It isn't published.

- It installs `@plonegovbr/aurora-brwidgets`, which its `addons` lists.
- It holds the configuration of the demo site `aurora`: its interface is in Brazilian Portuguese for a browser that asks for it, and in English otherwise, and for every message Plone Aurora doesn't translate yet.

The app registers it last, in `registry.config.ts`, so its configuration wins over the add-ons'.
