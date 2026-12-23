import test from '../testFunctions';

describe('isURL (mutant a0e4c9fa1c)', () => {
  it('applies host_blacklist to the bracketed IPv6 host', () => {
    test({
      validator: 'isURL',
      args: [{ host_blacklist: ['::1'] }],
      valid: ['http://[2001:db8::1]/'],
      invalid: ['http://[::1]/'],
    });
  });
});
