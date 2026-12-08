import type { FormWidgetProps } from '@plone/types';
import { formatCNPJ } from '@plonegovbr/brwidgets';
import { MaskedTextWidget } from '../MaskedTextWidget/MaskedTextWidget';

/** The widget of a CNPJ field: `99.999.999/9999-99`. */
export function CNPJWidget(props: FormWidgetProps<string>) {
  return (
    <MaskedTextWidget
      {...props}
      format={formatCNPJ}
      maxLength={18}
      className={['cnpj', props.className].filter(Boolean).join(' ')}
    />
  );
}

CNPJWidget.displayName = 'CNPJWidget';
export default CNPJWidget;
