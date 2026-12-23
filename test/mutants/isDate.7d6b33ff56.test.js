import test from '../testFunctions';

describe('isDate (mutant 7d6b33ff56)', () => {
  it('rejects a format whose date pattern is not anchored at the start', () => {
    test({
      validator: 'isDate',
      args: [{ format: 'x/yyyy/mm/dd' }],
      invalid: ['x/2020/01/01'],
    });
  });
});
