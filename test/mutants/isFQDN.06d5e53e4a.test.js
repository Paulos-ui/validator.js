import test from '../testFunctions';

describe('isFQDN (mutant 06d5e53e4a)', () => {
  it('rejects a TLD that only ends with a valid alphabetic suffix', () => {
    test({
      validator: 'isFQDN',
      args: [],
      valid: ['example.com'],
      invalid: ['example.1com', 'example.9abc'],
    });
  });
});
