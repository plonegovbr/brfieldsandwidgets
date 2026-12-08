import { describeMaskedWidget } from '../MaskedTextWidget/describeMaskedWidget';
import { CNPJWidget } from './CNPJWidget';

describeMaskedWidget(CNPJWidget, {
  className: 'cnpj',
  value: '11222333000181',
  shown: '11.222.333/0001-81',
  typed: '00.000.000/0001-91',
  emitted: '00000000000191',
});
