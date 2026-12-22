import test from '../testFunctions';

describe('isEmail (mutant 034b8ef6e6)', () => {
  it('only applies gmail username rules to gmail.com and googlemail.com domains', () => {
    test({
      validator: 'isEmail',
      args: [{ domain_specific_validation: true }],
      valid: ['ab@example.com'],
      invalid: [],
    });
  });
});
