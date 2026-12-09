# Brazilian Fields and Widgets for Plone: demo project

The `backend` component of this repository: `demo`, a Plone project to develop and try [`plonegovbr.brfields`](../packages/plonegovbr-brfields/).
It is not published.

`demo` installs the add-on, from `../packages/plonegovbr-brfields`, and has two profiles:

- `demo:default` installs `plonegovbr.brfields`.
- `demo:volto` adds the `DemoContent` type, with every Brazilian field, and imports the example content of the Volto site.

`make create-site` creates the Plone site `volto`, for the Volto frontend in `../volto`.

## Development

From the root of the repository:

```shell
make backend-install
make backend-start
```

The virtual environment is in `.venv`, at the root of the repository.

`make test` runs the tests of the add-on, in `../packages/plonegovbr-brfields/tests`, and those of the demo project, in `tests`.
