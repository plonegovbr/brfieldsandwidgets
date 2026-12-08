import { describeMaskedWidget } from '../MaskedTextWidget/describeMaskedWidget';
import { CEPWidget } from './CEPWidget';

describeMaskedWidget(CEPWidget, {
  className: 'cep',
  value: '70609370',
  shown: '70609-370',
  typed: '01330-001x',
  emitted: '01330001',
});
