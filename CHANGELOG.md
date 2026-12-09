# Changelog

<!-- towncrier release notes start -->
## 1.0.0b2 (2026-12-09)

### plonegovbr.brfields


#### Breaking changes:

- Remove the `demo` profile and the `DemoContent` type, which only served to try the fields. They move to the demo project of the repository, which is not published. @ericof [#7](https://github.com/plonegovbr/brfieldsandwidgets/issues/7)


#### Internal:

- Update the package keywords: add Widgets, Brazil, CPF, CNPJ, and CEP, and drop Python. @ericof

### @plonegovbr/volto-brwidgets


#### Feature

- Translate the validation messages, in English and Brazilian Portuguese, from the catalogs of the new `@plonegovbr/brwidgets` package, which now holds the formatting and the validators shared with the Plone Aurora widgets. The messages have new ids, such as `brwidgets.cep.invalid`, and English default messages. @ericof [#7](https://github.com/plonegovbr/brfieldsandwidgets/issues/7)


#### Internal

- Move the add-on to `packages/volto-brwidgets`, outside the Volto app that develops it, and run its tests, lint and Storybook from there. @ericof [#7](https://github.com/plonegovbr/brfieldsandwidgets/issues/7)
- Update the package keywords, in the same order as the Plone Aurora add-on: add cep, cnpj, and cpf. @ericof 


#### Documentation

- Add the Storybook stories of `MaskedInputWidget`, the input every widget is built on. @ericof [#7](https://github.com/plonegovbr/brfieldsandwidgets/issues/7)

### @plonegovbr/aurora-brwidgets


#### Feature

- Add the Plone Aurora widgets of the Brazilian fields: CEP, CNPJ, CPF and phone numbers, with the validators and translations of `@plonegovbr/brwidgets`, and a Storybook story for every component. @ericof [#7](https://github.com/plonegovbr/brfieldsandwidgets/issues/7)


#### Internal

- Update the package keywords, in the same order as the Volto add-on: add aurora-addon and aurora-widgets. @ericof

### @plonegovbr/brwidgets


#### Feature

- Initial release: formatting, validators and translated messages for CEP, CNPJ, CPF and phone numbers, shared by the Volto and Plone Aurora widgets. Its default export registers the validators, so Plone Aurora loads it as an add-on, with the translations in `locales/`. @ericof [#7](https://github.com/plonegovbr/brfieldsandwidgets/issues/7)


#### Internal

- Update the package keywords, in the same order as the add-ons, and drop react, since the package has no React code. @ericof

### Project


#### Internal

- Reorganize the repository into repoplone 2 components: the published packages live in `packages/`, `backend/` is the `demo` project with one Plone site per frontend, `volto/` replaces `frontend/`, and the new `aurora/` component is a Plone Aurora 1.0.0-alpha.35 app for `@plonegovbr/aurora-brwidgets`, on port 3100 with the site `aurora`. Both apps build `@plonegovbr/brwidgets`, the package the two add-ons share. Each app installs its widgets add-on through a `demo` add-on of its own, which configures the demo site, as the `demo` project does in the backend. The images build from the repository root, the local stack starts both frontends as Compose profiles, the Storybook is the Aurora app's with the Volto app's composed in it, the CI builds it and tests every story of both apps (render, play function, accessibility) on each frontend change, and reads the components from `repository.toml`. @ericof [#7](https://github.com/plonegovbr/brfieldsandwidgets/issues/7)
- Publish the four packages from GitHub Actions with trusted publishing (OIDC): publishing a GitHub release starts the `Release` workflow, which builds `plonegovbr.brfields` and uploads it to PyPI, and packs the three Node packages in their app workspace and publishes them to npm, `@plonegovbr/brwidgets` first. The repository stores no registry token. @ericof [#8](https://github.com/plonegovbr/brfieldsandwidgets/issues/8)
## 1.0.0b1 (2026-10-23)

### plonegovbr.brfields


#### Breaking changes:

- Support Plone 6.1 and 6.2 on Python 3.11 to 3.14, and drop support for Plone 6.0 and Python 3.10. @ericof [#4](https://github.com/plonegovbr/brfieldsandwidgets/issues/4)


#### New features:

- Validate CEP, CNPJ, CPF, and phone numbers with the brutils library instead of validate-docbr. A CEP may now be punctuated with a dot, and a landline number must start with a digit from 2 to 5 after the area code. @ericof [#1](https://github.com/plonegovbr/brfieldsandwidgets/issues/1)


#### Bug fixes:

- Fix the add permission of the demo content type, which named a permission that does not exist, so no one could add a `DemoContent` item. @ericof [#4](https://github.com/plonegovbr/brfieldsandwidgets/issues/4)


#### Tests

- Cover the fields, serializers, vocabulary, profiles, and REST API with tests, using pytest-plone 1.1. @ericof [#4](https://github.com/plonegovbr/brfieldsandwidgets/issues/4)



### @plonegovbr/volto-brwidgets


#### Feature

- Validate and format CEP, CNPJ, CPF, and phone numbers with the @brazilian-utils/brazilian-utils library. The phone validator now refuses a number that is neither a valid landline nor a valid mobile number. @ericof [#1](https://github.com/plonegovbr/brfieldsandwidgets/issues/1)
- Created Storybooks for the components. @humanice [#2](https://github.com/plonegovbr/brfieldsandwidgets/issues/2)


#### Bugfix

- Fix the CPF validator refusing every CPF, and the CPF widget accepting one digit more than a CPF holds. @ericof [#1](https://github.com/plonegovbr/brfieldsandwidgets/issues/1)
- Fix the CEP widget crashing when more digits than a CEP holds were typed, and the CEP and phone widgets setting the `cpf` class on their field. @ericof [#4](https://github.com/plonegovbr/brfieldsandwidgets/issues/4)


#### Internal

- Convert the add-on to TypeScript, build every widget on a shared `MaskedInputWidget`, and develop it against Volto 19.5.1. @ericof [#4](https://github.com/plonegovbr/brfieldsandwidgets/issues/4)


#### Tests

- Test every widget, validator, and helper with Vitest. @ericof [#4](https://github.com/plonegovbr/brfieldsandwidgets/issues/4)



### Project


#### Internal

- Align the repository with the cookieplone-templates monorepo add-on template: GitHub Actions workflows, Dependabot, editor settings, and container stack. @ericof [#4](https://github.com/plonegovbr/brfieldsandwidgets/issues/4)


#### Documentation

- Add the documentation, published on GitHub Pages together with Storybook. @ericof [#4](https://github.com/plonegovbr/brfieldsandwidgets/issues/4)



## 1.0.0a3 (2025-03-14)

### plonegovbr.brfields


#### Bug fixes:

- Fix declaration of namespace package (plonegovbr) @ericof



### @plonegovbr/volto-brwidgets

No significant changes.


## 1.0.0a2 (2025-03-10)

### plonegovbr.brfields

No significant changes

### @plonegovbr/volto-brwidgets

#### Internal

- Fix versioning for @plonegovbr/volto-brwidgets package. @ericof



## 1.0.0a1 (2025-03-10)

### plonegovbr.brfields


#### New features:

- Add fields for CEP, CNPJ, CPF, Estados and Telefone @ericof



### @plonegovbr/volto-brwidgets

#### Feature

- Add widgets for CEP, CNPJ, CPF, Estados and Telefone @ericof
