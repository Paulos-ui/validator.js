import test from '../testFunctions';

describe('isURL (mutant d816ed63eb)', () => {
  it('rejects non-empty hosts that fail host checks when require_host is false', () => {
    test({
      validator: 'isURL',
      args: [{ require_host: false }],
      valid: ['http://example.com'],
      invalid: ['http://localhost', 'http://!!!'],
    });
  });
});
