const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function factorial(n) {
  if (n < 0) return "No existe factorial de números negativos";
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

rl.question("Ingrese un número para calcular su factorial: ", function(input) {
  const numero = Number(input);
  console.log(`Factorial de ${numero} = ${factorial(numero)}`);
  rl.close();
});
