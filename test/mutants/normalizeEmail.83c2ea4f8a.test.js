import assert from 'assert';
import normalizeEmail from '../../src/lib/normalizeEmail';

describe('normalizeEmail (mutant 83c2ea4f8a)', () => {
  it('removes the subaddress for Outlook.com by default', () => {
    // The test helper only checks boolean validators, so assert the normalized string directly.
    assert.strictEqual(normalizeEmail('foo+bar@outlook.com'), 'foo@outlook.com');
    assert.strictEqual(normalizeEmail('foo+bar@hotmail.com'), 'foo@hotmail.com');
  });
});
