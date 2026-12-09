import { describeMaskedWidget } from '../MaskedTextWidget/describeMaskedWidget';
import { TelefoneWidget } from './TelefoneWidget';

describeMaskedWidget(TelefoneWidget, {
  className: 'telefone',
  value: '61994340171',
  shown: '(61)99434-0171',
  typed: '(61) 3301-1285',
  emitted: '6133011285',
});
