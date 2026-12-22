import test from '../testFunctions';

describe('isEmail (mutant 1217d81f0c)', () => {
  it('only strips a trailing ">" from the address after a display name', () => {
    test({
      validator: 'isEmail',
      args: [{ allow_display_name: true }],
      valid: [
        'John <john@example.com>',
      ],
      invalid: [
        // A ">" inside the address is not a closing bracket and must not be removed.
        'John <a>b@example.com>',
      ],
    });
  });
});
