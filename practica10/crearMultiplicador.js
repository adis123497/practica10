
const readline = require('readline');


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


function crearMultiplicador(base) {
  return function(numero) {
    return numero * base;
  };
}


rl.question("Ingrese la base: ", function(baseInput) {
  const base = Number(baseInput);
  const multiplicador = crearMultiplicador(base);

 
  rl.question("Ingrese el número a multiplicar: ", function(numeroInput) {
    const numero = Number(numeroInput);
    console.log(`Resultado: ${multiplicador(numero)}`);
    rl.close(); 
  });
});