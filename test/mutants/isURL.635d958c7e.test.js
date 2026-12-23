import test from '../testFunctions';

describe('isURL (mutant 635d958c7e)', () => {
  it('accepts a path-only URL with an empty host when require_host is false, even with a host whitelist', () => {
    test({
      validator: 'isURL',
      args: [{ require_host: false, host_whitelist: ['example.com'] }],
      valid: ['/foo'],
      invalid: [],
    });
  });
});
