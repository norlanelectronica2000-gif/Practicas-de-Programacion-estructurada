let entradas = [20, 13, 4, 0];

let sumaTotal = 0;
let i = 0;
let numeroActual = entradas[i]; 

while (numeroActual !== 0) {
    sumaTotal += numeroActual;
    console.log(`Sumando: ${numeroActual} (Suma parcial: ${sumaTotal})`);
    i++;
    numeroActual = entradas[i];
}

console.log(`\nEl 0 detuvo el bucle.`);
console.log(`La suma total es: ${sumaTotal}`);