import test from '../testFunctions';

describe('isFQDN (mutant 29b198751d)', () => {
  it('only strips a trailing dot when the input actually ends with one', () => {
    test({
      validator: 'isFQDN',
      args: [{ allow_trailing_dot: true }],
      valid: ['a.bc', 'example.com.'],
      invalid: ['a.b'],
    });
  });
});
