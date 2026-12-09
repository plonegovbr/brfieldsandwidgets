import type { FormWidgetProps } from '@plone/types';
import { formatCPF } from '@plonegovbr/brwidgets';
import { MaskedTextWidget } from '../MaskedTextWidget/MaskedTextWidget';

/** The widget of a CPF field: `999.999.999-99`. */
export function CPFWidget(props: FormWidgetProps<string>) {
  return (
    <MaskedTextWidget
      {...props}
      format={formatCPF}
      maxLength={14}
      className={['cpf', props.className].filter(Boolean).join(' ')}
    />
  );
}

CPFWidget.displayName = 'CPFWidget';
export default CPFWidget;
