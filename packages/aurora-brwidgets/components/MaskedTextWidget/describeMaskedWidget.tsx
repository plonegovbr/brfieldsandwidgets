import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { FormWidgetProps } from '@plone/types';
import type { ComponentType } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

/** What a widget built on `MaskedTextWidget` shows, and stores. */
export interface MaskedWidgetCase {
  /** The class of the widget's kind. */
  className: string;
  /** A stored value: digits only. */
  value: string;
  /** That value, as the widget shows it. */
  shown: string;
  /** What the editor types. */
  typed: string;
  /** The digits the widget emits for it. */
  emitted: string;
}

/**
 * The tests every widget built on `MaskedTextWidget` passes.
 *
 * @param Widget The widget.
 * @param example What the widget shows and stores.
 */
export function describeMaskedWidget(
  Widget: ComponentType<FormWidgetProps<string>>,
  { className, value, shown, typed, emitted }: MaskedWidgetCase,
) {
  describe(Widget.displayName ?? 'widget', () => {
    afterEach(cleanup);

    it('shows the stored digits formatted', () => {
      render(
        <Widget name="field" label="Field" value={value} onChange={vi.fn()} />,
      );
      expect(screen.getByRole('textbox')).toHaveValue(shown);
    });

    it('shows an empty field for an empty value', () => {
      render(
        <Widget name="field" label="Field" value={null} onChange={vi.fn()} />,
      );
      expect(screen.getByRole('textbox')).toHaveValue('');
    });

    it('emits only the digits of what the editor types', () => {
      const onChange = vi.fn();
      render(<Widget name="field" label="Field" onChange={onChange} />);
      fireEvent.change(screen.getByRole('textbox'), {
        target: { value: typed },
      });
      expect(onChange).toHaveBeenLastCalledWith(emitted);
    });

    it('labels the field, and marks it with the class of its kind', () => {
      const { container } = render(
        <Widget
          name="field"
          label="Field"
          className="extra"
          onChange={vi.fn()}
        />,
      );
      expect(screen.getByLabelText('Field')).toBeInTheDocument();
      expect(container.querySelector(`.${className}.extra`)).not.toBeNull();
    });

    it('shows the error message of an invalid field', () => {
      render(
        <Widget
          name="field"
          label="Field"
          value={value}
          invalid
          errorMessage="Wrong"
          onChange={vi.fn()}
        />,
      );
      expect(screen.getByRole('textbox')).toHaveAttribute(
        'aria-invalid',
        'true',
      );
      expect(screen.getByText('Wrong')).toBeInTheDocument();
    });
  });
}
