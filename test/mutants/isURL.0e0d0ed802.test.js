import test from '../testFunctions';

describe('isURL (mutant 0e0d0ed802)', () => {
  it('accepts a bare path when host is optional, even with require_port (early return before port check)', () => {
    test({
      validator: 'isURL',
      args: [{ require_host: false, require_port: true }],
      valid: ['/path'],
      invalid: [],
    });
  });
});
