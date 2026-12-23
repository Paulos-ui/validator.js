import assert from 'assert';
import normalizeEmail from '../../src/lib/normalizeEmail';

describe('normalizeEmail (mutant 60bf5dd888)', () => {
  it('lowercases the local part of an unknown domain by default (all_lowercase defaults to true)', () => {
    assert.strictEqual(normalizeEmail('John.Doe@Example.com'), 'john.doe@example.com');
  });
});
