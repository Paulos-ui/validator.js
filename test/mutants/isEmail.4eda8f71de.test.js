import test from '../testFunctions';

describe('isEmail (mutant 4eda8f71de)', () => {
  it('accepts gmail usernames containing digits with domain_specific_validation', () => {
    test({
      validator: 'isEmail',
      args: [{ domain_specific_validation: true }],
      valid: ['abc123@gmail.com', 'user1234@googlemail.com'],
      invalid: [],
    });
  });
});
