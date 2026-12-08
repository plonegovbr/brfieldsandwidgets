import type { FormWidgetProps } from '@plone/types';
import { formatCEP } from '@plonegovbr/brwidgets';
import { MaskedTextWidget } from '../MaskedTextWidget/MaskedTextWidget';

/** The widget of a CEP field: `99999-999`. */
export function CEPWidget(props: FormWidgetProps<string>) {
  return (
    <MaskedTextWidget
      {...props}
      format={formatCEP}
      maxLength={9}
      className={['cep', props.className].filter(Boolean).join(' ')}
    />
  );
}

CEPWidget.displayName = 'CEPWidget';
export default CEPWidget;
