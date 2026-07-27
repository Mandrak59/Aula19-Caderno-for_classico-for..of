// Problema 1 - Somar idades
let idades = [18, 20, 16, 25];
let soma = 0;

for (let idade of idades) {
    soma += idade;
}

console.log("Soma das idades:", soma);

// Problema 2 - Contar maiores de idade
let maiores = 0;

for (let idade of idades) {
    if (idade >= 18) {
        maiores++;
    }
}

console.log("Maiores de idade:", maiores);

// Problema 3 - Encontrar primeiro nome com A
let nomes = ["Carlos", "Bruno", "Amanda", "Ana"];

for (let nome of nomes) {
    if (nome.startsWith("A")) {
        console.log("Primeiro nome com A:", nome);
        break;
    }
}