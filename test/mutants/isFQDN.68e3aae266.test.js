import test from '../testFunctions';

describe('isFQDN (mutant 68e3aae266)', () => {
  it('accepts a TLD starting with a digit when require_tld is false and numeric TLDs are not allowed', () => {
    test({
      validator: 'isFQDN',
      args: [{ require_tld: false }],
      valid: ['example.1a'],
      invalid: ['example.1'],
    });
  });
});
