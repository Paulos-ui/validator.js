import test from '../testFunctions';

describe('isEmail (mutant 86cf4844ef)', () => {
  it('rejects gmail user parts with a leading non-alphanumeric character when domain_specific_validation is on', () => {
    test({
      validator: 'isEmail',
      args: [{ domain_specific_validation: true }],
      valid: ['abcdef@gmail.com'],
      invalid: ['_abcdef@gmail.com'],
    });
  });
});
