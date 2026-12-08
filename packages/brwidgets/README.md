# @plonegovbr/brwidgets

Formatting, validation and messages for Brazilian data, shared by the Volto and Plone Aurora widgets of [`plonegovbr.brfields`](https://pypi.org/project/plonegovbr.brfields/): CEP, CNPJ, CPF, and phone numbers.

You don't install it on its own: [`@plonegovbr/volto-brwidgets`](https://www.npmjs.com/package/@plonegovbr/volto-brwidgets) and `@plonegovbr/aurora-brwidgets` depend on it.

## What it holds

- **Formatting**: `formatCEP`, `formatCNPJ`, `formatCPF` and `formatTelefone` format the digits of a value for display, and `applyMask` and `cleanUpValue` format and clean a value while the editor types.
- **Validators**: `isValidCEP`, `isValidCNPJ`, `isValidCPF` and `isValidTelefone`, with the signature Volto and Plone Aurora give a `validator` utility. `registerValidators(config)` registers each one for its widget: `cep`, `cnpj`, `cpf` and `telefone`.
- **Messages**: the messages of the validators, with ids such as `brwidgets.cep.invalid` and English default messages.
- **Translations**: `locales/<language>/common.json`, the only source of the translations of the messages. Plone Aurora reads them as an add-on's catalogs, and the `.po` files of the Volto add-on are generated from them.

It has no React code, so the Volto add-on, on React 18, and the Aurora add-on, on React 19, use the same build.

## Translations

Edit `locales/<language>/common.json`, then update the `.po` files of the Volto add-on from the root of the repository:

```shell
make i18n
```

## Contributing

See the [contributing guide](https://plonegovbr.github.io/brfieldsandwidgets/contributing.html) of the [repository](https://github.com/plonegovbr/brfieldsandwidgets).
