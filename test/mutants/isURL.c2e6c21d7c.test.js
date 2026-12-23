import test from '../testFunctions';

describe('isURL (mutant c2e6c21d7c)', () => {
  it('requires the bracketed IPv6 host and optional port to end the host segment', () => {
    test({
      validator: 'isURL',
      args: [],
      valid: [
        'http://[::1]',
        'http://[::1]:8080',
      ],
      invalid: [
        'http://[::1]x',
        'http://[::1]:80x',
      ],
    });
  });
});
