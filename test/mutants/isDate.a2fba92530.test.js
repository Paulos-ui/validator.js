import test from '../testFunctions';

describe('isDate (mutant a2fba92530)', () => {
  it('rejects a format whose year is followed by extra text', () => {
    test({
      validator: 'isDate',
      args: ['mm/dd/yyyy/zz'],
      invalid: ['01/02/2020/zz'],
    });
  });
});
