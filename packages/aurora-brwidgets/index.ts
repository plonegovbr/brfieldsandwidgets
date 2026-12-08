import type { ConfigType } from '@plone/registry';
import installWidgets from './config/widgets';

/**
 * Plone Aurora add-on of `plonegovbr.brfields`: the `cep`, `cnpj`, `cpf` and
 * `telefone` widgets. Their validators, and the translations of their
 * messages, come from `@plonegovbr/brwidgets`, which Plone Aurora loads as an
 * add-on of this one.
 */
export default function install(config: ConfigType) {
  installWidgets(config);
  return config;
}
