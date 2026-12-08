/**
 * Helpers for the tests of the validators.
 * @module testing
 */
import type { MessageDescriptor, Validator } from './types';

/**
 * Run a validator as Volto and Aurora do, with a `formatMessage` that
 * returns the message id.
 *
 * @param validator The validator.
 * @param value The value to validate.
 * @returns What the validator returns.
 */
export function validate(validator: Validator, value: unknown) {
  return validator({
    value,
    field: {},
    formData: {},
    formatMessage: (message: MessageDescriptor) => message.id,
  });
}
