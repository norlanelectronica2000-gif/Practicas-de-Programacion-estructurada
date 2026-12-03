let entradas = [15, 105, 25]; 
let i = 0;

let edad = entradas[i];

while (edad < 18 || edad > 100) {
    
    console.log(`Error: La edad ${edad} no es válida. Debe estar entre 18 y 100.`);
    
    i++;
    edad = entradas[i];
    
    console.log(`Volviendo a pedir la edad...`);
}

console.log(`\nEdad válida ingresada: ${edad}`);
console.log("Registro completado.");