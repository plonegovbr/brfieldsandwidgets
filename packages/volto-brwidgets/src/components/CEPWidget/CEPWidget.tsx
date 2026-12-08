/**
 * CEPWidget component.
 * @module components/CEPWidget/CEPWidget
 */
import React from 'react';
import MaskedInputWidget, {
  type WidgetDisplayProps,
  type WidgetProps,
} from '../MaskedInputWidget/MaskedInputWidget';
import { formatCEP } from '@plonegovbr/brwidgets';

/** CEPWidget, a widget for a CEP value. */
const CEPWidget = (props: WidgetProps) => (
  <MaskedInputWidget
    maxLength={9}
    {...props}
    format={formatCEP}
    className="cep"
  />
);

/** CEPWidgetDisplay, the view widget for a CEP value. */
const CEPWidgetDisplay = ({ value, className }: WidgetDisplayProps) => (
  <span className={`cep ${className ?? ''}`.trim()}>{formatCEP(value)}</span>
);

export { CEPWidget, CEPWidgetDisplay };
