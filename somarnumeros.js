function somarAte(limite) {
  let soma = 0;
  for (let i = 1; i <= limite; i++) {
    soma += i;
  }
  return soma;
}


const resultado = somarAte(5);
console.log("Resultado da soma:", resultado); // Deve aparecer: 15