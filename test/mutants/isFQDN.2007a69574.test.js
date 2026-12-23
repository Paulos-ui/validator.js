import test from '../testFunctions';

describe('isFQDN (mutant 2007a69574)', () => {
  it('only strips a leading "*." when the string actually starts with it', () => {
    test({
      validator: 'isFQDN',
      args: [{ allow_wildcard: true }],
      valid: ['a.com', 'example.com', '*.example.com'],
      invalid: ['*'],
    });
  });
});
