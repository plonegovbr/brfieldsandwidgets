# Changelog

<!-- You should *NOT* be adding new change log entries to this file.
     You should create a file in the news directory instead.
     For helpful instructions, please see:
     https://6.docs.plone.org/contributing/index.html#contributing-change-log-label
-->

<!-- towncrier release notes start -->

## 1.0.0-beta.2 (2026-12-09)


### Feature

- Initial release: formatting, validators and translated messages for CEP, CNPJ, CPF and phone numbers, shared by the Volto and Plone Aurora widgets. Its default export registers the validators, so Plone Aurora loads it as an add-on, with the translations in `locales/`. @ericof [#7](https://github.com/plonegovbr/brfieldsandwidgets/issues/7)


### Internal

- Update the package keywords, in the same order as the add-ons, and drop react, since the package has no React code. @ericof
