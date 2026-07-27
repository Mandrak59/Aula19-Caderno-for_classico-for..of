// Problema 1 - Somar idades
let idades = [18, 20, 16, 25];
let soma = 0;

for (let i = 0; i < idades.length; i++) {
    soma += idades[i];
}

console.log("Soma das idades:", soma);

// Problema 2 - Contar maiores de idade
let maiores = 0;

for (let i = 0; i < idades.length; i++) {
    if (idades[i] >= 18) {
        maiores++;
    }
}

console.log("Maiores de idade:", maiores);

// Problema 3 - Encontrar primeiro nome com A
let nomes = ["Carlos", "Bruno", "Amanda", "Ana"];

for (let i = 0; i < nomes.length; i++) {
    if (nomes[i].startsWith("A")) {
        console.log("Primeiro nome com A:", nomes[i]);
        break;
    }
}