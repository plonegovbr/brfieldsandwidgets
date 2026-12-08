import { useState, type ComponentType } from 'react';
import type { FormWidgetProps } from '@plone/types';

/**
 * A story's render function that holds the widget's value, as a form does:
 * the widgets are controlled, so without it, typing would change nothing.
 *
 * @param Widget The widget of the story.
 * @returns The render function.
 */
export function controlled(Widget: ComponentType<FormWidgetProps<string>>) {
  function ControlledWidget(args: FormWidgetProps<string>) {
    const [value, setValue] = useState(args.value);
    return (
      <Widget
        {...args}
        value={value}
        onChange={(next) => {
          setValue(next);
          args.onChange(next);
        }}
      />
    );
  }
  return ControlledWidget;
}
