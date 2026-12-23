import test from '../testFunctions';

describe('isURL (mutant c1916b9d23)', () => {
  it('treats a lone % before @ as auth, not as URL-encoded protocol content', () => {
    test({
      validator: 'isURL',
      args: [],
      valid: ['user:%4@example.com'],
      invalid: ['javascript:%61%6c%65%72%74%28%31%29@example.com'],
    });
  });
});
