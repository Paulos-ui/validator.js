import test from '../testFunctions';

describe('isCurrency (mutant 4409600390)', () => {
  it('does not allow a space after digits when allow_space_after_digits is unset and the symbol follows the digits', () => {
    test({
      validator: 'isCurrency',
      args: [{ symbol_after_digits: true }],
      valid: ['1$'],
      invalid: ['1 $'],
    });
  });
});
