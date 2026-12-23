import test from '../testFunctions';

describe('isURL (mutant 74493938c1)', () => {
  it('rejects a bracketed IPv6 literal that is not the whole host', () => {
    test({
      validator: 'isURL',
      args: [],
      valid: [
        'http://[::1]',
        'http://[::1]:8080',
      ],
      invalid: [
        'http://foo[::1]',
      ],
    });
  });
});
