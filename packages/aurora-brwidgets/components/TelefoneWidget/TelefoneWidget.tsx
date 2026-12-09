import type { FormWidgetProps } from '@plone/types';
import { formatTelefone } from '@plonegovbr/brwidgets';
import { MaskedTextWidget } from '../MaskedTextWidget/MaskedTextWidget';

/** The widget of a phone number field: `(99)9999-9999` or `(99)99999-9999`. */
export function TelefoneWidget(props: FormWidgetProps<string>) {
  return (
    <MaskedTextWidget
      {...props}
      format={formatTelefone}
      maxLength={14}
      className={['telefone', props.className].filter(Boolean).join(' ')}
    />
  );
}

TelefoneWidget.displayName = 'TelefoneWidget';
export default TelefoneWidget;
