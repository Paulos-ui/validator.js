import test from '../testFunctions';

describe('isURL (mutant 184e66a687)', () => {
  it('treats host:port followed by an @ in the path as a host, not a protocol', () => {
    test({
      validator: 'isURL',
      args: [],
      valid: ['example.com:8080/a@b.com'],
      invalid: [],
    });
  });
});
