import test from '../testFunctions';

describe('isDate (mutant 831b219809)', () => {
  it('accepts a DD/MM/YYYY date with the DD/MM/YYYY format', () => {
    test({
      validator: 'isDate',
      args: ['DD/MM/YYYY'],
      valid: ['01/02/2020'],
    });
  });

  it('rejects a DD/MM/YYYY format with trailing characters after the year', () => {
    test({
      validator: 'isDate',
      args: ['DD/MM/YYYYxyz'],
      invalid: ['01/02/+002020'],
    });
  });
});
