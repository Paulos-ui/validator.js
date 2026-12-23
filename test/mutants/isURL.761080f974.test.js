import test from '../testFunctions';

describe('isURL (mutant 761080f974)', () => {
  it('validates the port of a bracketed IPv6 host instead of skipping the port check', () => {
    test({
      validator: 'isURL',
      args: [],
      valid: [
        'http://[::1]:8080',
      ],
      invalid: [
        'http://[::1]:99999',
        'http://[::1]:0',
      ],
    });
  });
});
