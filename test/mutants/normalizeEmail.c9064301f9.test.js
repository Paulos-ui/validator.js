import assert from 'assert';
import normalizeEmail from '../../src/lib/normalizeEmail';

describe('normalizeEmail (mutant c9064301f9)', () => {
  it('removes the iCloud subaddress by default', () => {
    assert.strictEqual(normalizeEmail('foo+bar@icloud.com'), 'foo@icloud.com');
    assert.strictEqual(normalizeEmail('foo+bar@me.com'), 'foo@me.com');
  });
});
