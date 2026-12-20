import test from '../testFunctions';

describe('isEmail (mutant 6e8269e22e)', () => {
  it('rejects a display name whose quoted part is followed by other text', () => {
    test({
      validator: 'isEmail',
      args: [{ allow_display_name: true }],
      valid: [
        '"John Doe" <john@example.com>',
      ],
      invalid: [
        '"a.b" x <user@example.com>',
      ],
    });
  });
});
