import test from '../testFunctions';

describe('isURL (mutant 8a99f0994c)', () => {
  it('treats host:port followed by a later @ as a host, not a protocol', () => {
    test({
      validator: 'isURL',
      args: [],
      valid: ['example.com:8080/path@x'],
      invalid: [],
    });
  });
});
