import type { ConfigType } from '@plone/registry';
import { CEPWidget } from '../components/CEPWidget/CEPWidget';
import { CNPJWidget } from '../components/CNPJWidget/CNPJWidget';
import { CPFWidget } from '../components/CPFWidget/CPFWidget';
import { TelefoneWidget } from '../components/TelefoneWidget/TelefoneWidget';

/**
 * Register the widgets of this package.
 *
 * Each name is the widget `plonegovbr.brfields` asks for on its fields:
 * `cep`, `cnpj`, `cpf` and `telefone`.
 *
 * @param config The Plone Aurora configuration.
 * @returns The configuration, with the widgets registered.
 */
export default function install(config: ConfigType) {
  config.registerWidget({
    key: 'widget',
    definition: {
      cep: CEPWidget,
      cnpj: CNPJWidget,
      cpf: CPFWidget,
      telefone: TelefoneWidget,
    },
  });
  return config;
}
