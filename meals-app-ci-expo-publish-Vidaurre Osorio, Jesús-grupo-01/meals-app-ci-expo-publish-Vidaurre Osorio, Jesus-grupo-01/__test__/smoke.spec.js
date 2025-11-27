function sum(a, b) {
  return a + b;
}
function fibonacci(n) {
  if (n < 1) return 0;
  if (n === 1) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

describe("Fibonacci Feature", () => {
  describe("Fibonacci function test", () => {
    it("should return 0 for input 0", () => {
      expect(fibonacci(0)).toBe(0);
    });
    it("should return 1 for input 1", () => {
      expect(fibonacci(1)).toBe(1);
    });
    it("should return 1 for input 2", () => {
      expect(fibonacci(2)).toBe(1);
    });
    it("should return 2 for input 3", () => {
      expect(fibonacci(3)).toBe(2);
    });
  });
  describe("Fibonacci edge cases", () => {
    it("Fibonacci of negative number should return 0", () => {
      expect(fibonacci(-1)).toBe(0);
    });
    it("Fibonacci of a large number should return a valid result", () => {
      expect(fibonacci(10)).toBe(55); // 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55
      expect(fibonacci(20)).toBe(6765); // Fibonacci of 20 is 6765
    });
  });
  describe("Sum function test", () => {
    it("should return 3 for inputs 1 and 2", () => {
      expect(sum(1, 2)).toBe(3);
    });
    it("should return -1 for inputs -1 and 0", () => {
      expect(sum(-1, 0)).toBe(-1);
    });
    it("should return 0 for inputs 0 and 0", () => {
      expect(sum(0, 0)).toBe(0);
    });
    it("should return a negative number for inputs -5 and -5", () => {
      expect(sum(-5, -5)).toBe(-10);
    });
  });
});

/**
 * Feature. Describe la funcionalidad que hay que desarrollar.
 * Scenario. Son las características que se dan para lograr la funcionalidad.
 * Given. Hace referencia a las predicciones para que se puedan ejecutar las distintas acciones.
 * When. Son las condiciones de las acciones a ejecutar.
 * Then. Es el resultado de las acciones ejecutadas.
 */