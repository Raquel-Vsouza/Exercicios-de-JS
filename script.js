function verificarNumero() {
  const numero = parseFloat(document.getElementById("numero").value);
  const resultado = document.getElementById("resultado-numero");

  if (isNaN(numero)) {
    resultado.textContent = "Por favor, insira um número válido.";
  } else if (numero > 0) {
    resultado.textContent = "O número é positivo.";
  } else if (numero < 0) {
    resultado.textContent = "O número é negativo.";
  } else {
    resultado.textContent = "O número é igual a zero.";
  }
}

function verificarMaioridade() {
  const idade = parseInt(document.getElementById("idade").value);
  const resultado = document.getElementById("resultado-idade");

  if (isNaN(idade) || idade < 0) {
    resultado.textContent = "Por favor, insira uma idade válida.";
  } else if (idade >= 18) {
    resultado.textContent = "Você é maior de idade.";
  } else {
    resultado.textContent = "Você é menor de idade.";
  }
}

for (let i = 1; i <= 10; i++) {
  console.log(i);
}