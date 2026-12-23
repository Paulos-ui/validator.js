import test from '../testFunctions';

describe('isFQDN (mutant 93d05e7957)', () => {
  it('accepts a TLD that ends in a digit but is not all digits', () => {
    test({
      validator: 'isFQDN',
      args: [],
      valid: ['example.xn12'],
      invalid: ['example.123'],
    });
  });

  it('accepts a non-numeric TLD ending in a digit when require_tld is false', () => {
    test({
      validator: 'isFQDN',
      args: [{ require_tld: false }],
      valid: ['example.com1'],
      invalid: [],
    });
  });
});
