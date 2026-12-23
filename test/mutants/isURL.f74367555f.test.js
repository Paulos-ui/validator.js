import test from '../testFunctions';

describe('isURL (mutant f74367555f)', () => {
  it('validates the port of a bracketed IPv6 host', () => {
    test({
      validator: 'isURL',
      valid: ['http://[::1]:8080'],
      invalid: ['http://[::1]:99999', 'http://[::1]:0'],
    });
  });

  it('requires a port for a bracketed IPv6 host only when one is present', () => {
    test({
      validator: 'isURL',
      args: [{ require_port: true }],
      valid: ['http://[::1]:8080'],
      invalid: ['http://[::1]'],
    });
  });
});
