const { addition, multiplication } = require('../src/app.js');

describe('Fonctions mathématiques', () => {
  test('addition de 2 + 3 = 5', () => {
    expect(addition(2, 3)).toBe(5);
  });

  test('addition de nombres négatifs', () => {
    expect(addition(-1, -2)).toBe(-3);
  });

  test('multiplication de 3 * 4 = 12', () => {
    expect(multiplication(3, 4)).toBe(12);
  });

  test('multiplication par zéro', () => {
    expect(multiplication(5, 0)).toBe(0);
  });
});