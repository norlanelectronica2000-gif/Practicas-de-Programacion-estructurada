// Tarea 1: Validación de Contraseña (Bucle While)
// Cree un programa que simule un sistema de login. Defina una contraseña correcta (ej. "admin123"). 
// Utilice un bucle while para simular hasta 3 intentos fallidos. En cada intento, 
// compare la contraseña ingresada (puedes simularla con variables o un arreglo de intentos) con la correcta. 
// Si acierta, muestre "Acceso concedido" y termine el bucle. Si falla los 3 intentos, muestre "Cuenta bloqueada".

let contraseña = 'norlanyocky06';
let intentos = ['norlan26', 'norelectronia2026', 'norlanyocky06'];
let intentosRealizados = 0;
const intentoMax = 3;
let accesoAceptado = false;

while(intentosRealizados < intentoMax && !accesoAceptado){
    const actual = intentos[intentosRealizados] ?? "";
    intentosRealizados++;

    console.log(`Intento ${intentosRealizados} de ${intentoMax}: ${actual}`);

    if(actual === contraseña){
        accesoAceptado = true;
        console.log('Acceso aceptado')
    } else{
        console.log('La contraseña no es correcta, sigue intentando.')
    }
}

if(!accesoAceptado){
    console.log('Se bloqueo la cuenta\nEspere en las proximas 3 horas.');
}