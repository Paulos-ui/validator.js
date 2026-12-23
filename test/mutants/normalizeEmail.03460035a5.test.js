import assert from 'assert';
import normalizeEmail from '../../src/lib/normalizeEmail';

describe('normalizeEmail (mutant 03460035a5)', () => {
  it('removes the Yahoo subaddress by default', () => {
    assert.strictEqual(normalizeEmail('foo-bar@yahoo.com'), 'foo@yahoo.com');
  });
});
