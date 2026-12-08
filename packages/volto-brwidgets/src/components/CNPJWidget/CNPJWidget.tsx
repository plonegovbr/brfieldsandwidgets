/**
 * CNPJWidget component.
 * @module components/CNPJWidget/CNPJWidget
 */
import React from 'react';
import MaskedInputWidget, {
  type WidgetDisplayProps,
  type WidgetProps,
} from '../MaskedInputWidget/MaskedInputWidget';
import { formatCNPJ } from '@plonegovbr/brwidgets';

/** CNPJWidget, a widget for a CNPJ value. */
const CNPJWidget = (props: WidgetProps) => (
  <MaskedInputWidget
    maxLength={18}
    {...props}
    format={formatCNPJ}
    className="cnpj"
  />
);

/** CNPJWidgetDisplay, the view widget for a CNPJ value. */
const CNPJWidgetDisplay = ({ value, className }: WidgetDisplayProps) => (
  <span className={`cnpj ${className ?? ''}`.trim()}>{formatCNPJ(value)}</span>
);

export { CNPJWidget, CNPJWidgetDisplay };
