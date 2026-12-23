import test from '../testFunctions';

describe('isURL (mutant bc9d5783fc)', () => {
  it('only treats a leading scheme as a protocol, not a scheme-like token inside an IPv6 host', () => {
    test({
      validator: 'isURL',
      args: [{ allow_protocol_relative_urls: true }],
      valid: ['//[::a:b]:80'],
      invalid: [],
    });
  });
});
