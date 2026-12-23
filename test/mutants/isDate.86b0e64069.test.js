import test from '../testFunctions';

describe('isDate (mutant 86b0e64069)', () => {
  it('returns false in strict mode when input length differs from format length, before parsing the format', () => {
    test({
      validator: 'isDate',
      args: [{ format: ['YYYY/MM/DD'], strictMode: true }],
      invalid: ['2020/01/01'],
    });
  });
});
