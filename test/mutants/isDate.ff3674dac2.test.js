import test from '../testFunctions';

describe('isDate (mutant ff3674dac2)', () => {
  it('rejects a format with a trailing segment after the day pattern', () => {
    test({
      validator: 'isDate',
      args: ['YYYY/MM/DD/XX'],
      invalid: ['2020/01/01/zz'],
    });
  });
});
