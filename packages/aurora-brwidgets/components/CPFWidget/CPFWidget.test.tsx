import { describeMaskedWidget } from '../MaskedTextWidget/describeMaskedWidget';
import { CPFWidget } from './CPFWidget';

describeMaskedWidget(CPFWidget, {
  className: 'cpf',
  value: '37731335453',
  shown: '377.313.354-53',
  typed: '008.291.028-68',
  emitted: '00829102868',
});
