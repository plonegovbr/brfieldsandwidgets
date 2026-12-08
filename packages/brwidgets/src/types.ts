/**
 * The types the validators share.
 * @module types
 */

/** A message, as react-intl's `formatMessage` and Aurora's validators take it. */
export interface MessageDescriptor {
  /** The key of the message in the translation catalogs. */
  id: string;
  /** The English text, used when a catalog has no translation. */
  defaultMessage: string;
}

/** What Volto and Aurora pass to a validator, as these validators read it. */
export interface ValidatorArgs {
  /** The field's value: its digits only. */
  value?: unknown;
  /** Translate a message. */
  formatMessage: (message: MessageDescriptor) => string;
  /** Anything else the host passes. */
  [key: string]: unknown;
}

/** A validator: the error message, or nothing when the value is valid. */
export type Validator = (args: ValidatorArgs) => string | undefined;
