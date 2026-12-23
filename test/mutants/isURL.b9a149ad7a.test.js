import test from '../testFunctions';

describe('isURL (mutant b9a149ad7a)', () => {
  it('still validates the host when require_host is false and the host is not empty', () => {
    test({
      validator: 'isURL',
      args: [{ require_host: false }],
      valid: ['http://example.com'],
      invalid: ['http://localhost'],
    });
  });
});
