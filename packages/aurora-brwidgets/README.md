# @plonegovbr/aurora-brwidgets

Plone Aurora widgets for the Brazilian fields of [`plonegovbr.brfields`](https://pypi.org/project/plonegovbr.brfields/): CEP, CNPJ, CPF, and phone numbers.

## Features

- The `cep`, `cnpj`, `cpf` and `telefone` widgets, which `plonegovbr.brfields` asks for on its fields. Each one shows the value formatted while the editor types, and stores only its digits.
- Their validators, and the translations of their messages, in English and Brazilian Portuguese, from [`@plonegovbr/brwidgets`](https://www.npmjs.com/package/@plonegovbr/brwidgets).

## Installation

Add `@plonegovbr/aurora-brwidgets` to the dependencies of your Plone Aurora app:

```shell
pnpm add @plonegovbr/aurora-brwidgets
```

Then add it to the add-ons in the app's `registry.config.ts`:

```ts
import { addons } from '@plone/aurora/registry.config';

addons.push('@plonegovbr/aurora-brwidgets');

export { addons };
```

Plone Aurora loads `@plonegovbr/brwidgets` with it.

The backend needs [`plonegovbr.brfields`](https://pypi.org/project/plonegovbr.brfields/).

## Contributing

See the [contributing guide](https://plonegovbr.github.io/brfieldsandwidgets/contributing.html) of the [repository](https://github.com/plonegovbr/brfieldsandwidgets).
