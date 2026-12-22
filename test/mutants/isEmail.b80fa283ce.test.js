import test from '../testFunctions';

describe('isEmail (mutant b80fa283ce)', () => {
  it('does not take a display name from a later segment when the leading run is not followed by <', () => {
    // The display-name regex must be anchored at the start. Here the leading
    // run `"a` is followed by a control character, so no display name exists and
    // the whole string is a valid quoted local part. Without the anchor, the
    // regex would find `x.` before `<` and reject the display name `x.`.
    test({
      validator: 'isEmail',
      args: [{ allow_display_name: true }],
      valid: ['"a\x01x.<c"@example.com'],
      invalid: [],
    });
  });
});
