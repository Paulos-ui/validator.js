import test from '../testFunctions';

describe('isEmail (mutant cd1dfe5f7d)', () => {
  it('does not strip an interior "<" left after the display name is removed', () => {
    // The display name regex stops before the control char, so the remaining
    // "<" in the domain must make the address invalid. The mutant strips every
    // "<" and wrongly accepts it.
    test({
      validator: 'isEmail',
      args: [{ allow_display_name: true }],
      invalid: ['a<"\x01"@exa<mple.com'],
    });
  });
});
