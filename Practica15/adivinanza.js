let numeroSecreto = 7;

let intentos = [3, 9, 7];
let i = 0;

let intentoActual = intentos[i];

while (intentoActual !== numeroSecreto) {
    
    if (intentoActual < numeroSecreto) {
        console.log(`Intentaste con ${intentoActual}: Muy bajo.`);
    } else {
        console.log(`Intentaste con ${intentoActual}: Muy alto.`);
    }
    
    i++;
    intentoActual = intentos[i];
}

console.log(`\n¡Felicidades! Adivinaste el número secreto: ${numeroSecreto} (Intentaste con: ${intentoActual})`);