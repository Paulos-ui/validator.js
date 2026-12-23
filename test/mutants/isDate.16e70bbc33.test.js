import test from '../testFunctions';

describe('isDate (mutant 16e70bbc33)', () => {
  it('accepts two-digit year in MM/DD/YY format', () => {
    test({
      validator: 'isDate',
      args: [{ format: 'MM/DD/YY' }],
      valid: ['12/31/99'],
      invalid: [],
    });
  });
});
