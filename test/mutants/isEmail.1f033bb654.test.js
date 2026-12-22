import test from '../testFunctions';

describe('isEmail (mutant 1f033bb654)', () => {
  it('rejects gmail user parts with characters outside [a-z\\d] when domain_specific_validation is set', () => {
    test({
      validator: 'isEmail',
      args: [{ domain_specific_validation: true }],
      valid: [
        'johndoe@gmail.com',
        'john.doe@gmail.com',
      ],
      invalid: [
        'john-doe@gmail.com',
        'john_doe@gmail.com',
        'john!x@gmail.com',
      ],
    });
  });
});
