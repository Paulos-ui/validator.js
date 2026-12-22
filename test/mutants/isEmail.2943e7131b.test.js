import test from '../testFunctions';

describe('isEmail (mutant 2943e7131b)', () => {
  it('treats a quoted local part containing < as a local part when display names are not enabled', () => {
    test({
      validator: 'isEmail',
      args: [],
      valid: ['"a<b"@example.com'],
    });
  });
});
