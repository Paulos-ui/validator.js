import test from '../testFunctions';

describe('isFQDN (mutant 29f1d87537)', () => {
  it('strips only a leading "*." when allow_wildcard is set', () => {
    test({
      validator: 'isFQDN',
      args: [{ allow_wildcard: true }],
      valid: ['*.example.com', 'a.com'],
    });
  });

  it('rejects a leading wildcard when allow_wildcard is not set', () => {
    test({
      validator: 'isFQDN',
      args: [{}],
      invalid: ['*.example.com', 'a.com.'],
    });
  });
});
