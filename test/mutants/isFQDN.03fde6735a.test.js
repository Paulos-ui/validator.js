import test from '../testFunctions';

describe('isFQDN (mutant 03fde6735a)', () => {
  it('rejects a label longer than 63 characters by default', () => {
    test({
      validator: 'isFQDN',
      args: [],
      valid: [`${'a'.repeat(63)}.com`],
      invalid: [`${'a'.repeat(64)}.com`],
    });
  });
});
