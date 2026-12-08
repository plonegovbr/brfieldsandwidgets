import { describe, expect, it } from 'vitest';
import { messages as shared } from '@plonegovbr/brwidgets';

import { messages } from './MessageLabels';

describe('messages', () => {
  it('declares the messages of @plonegovbr/brwidgets, as they are', () => {
    expect(messages).toEqual(shared);
  });
});
