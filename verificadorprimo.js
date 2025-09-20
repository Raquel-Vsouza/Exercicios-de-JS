function ehPrimo(numero) {
  if (numero <= 1) return false;

  for (let i = 2; i < numero; i++) {
    if (numero % i === 0) {
      return false;
    }
  }

  return true;
}

// Exemplos de uso:
console.log(ehPrimo(2));  // true
console.log(ehPrimo(9));  // false
console.log(ehPrimo(17)); // true