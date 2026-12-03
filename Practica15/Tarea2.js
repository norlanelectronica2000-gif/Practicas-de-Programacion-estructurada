// Tarea 2: Cajero Automático (Bucle do...while)
// Cree un programa con un menú usando do...while y switch para un cajero automático.
// El saldo inicial es de $500.
// Opciones:
// 1. Consultar saldo.
// 2. Retirar dinero (validar que no retire más de lo que tiene).
// 3. Salir.
// El menú debe repetirse hasta que se elija la opción 3.
// (Para simular las opciones sin readline, puedes usar un arreglo de opciones predefinidas: 
// [1, 2, 3] y recorrerlo).

let saldo = 500;
let opciones = [1, 2, 3];
let montoRetiro = [275];
let indiceOpciones = 0;
let indiceRetiro = 0;
let opcion = 0;

do{
    console.log('---CAJERO AUTOMATICO---')
    console.log('Por favor, seleccione una opcion:\n1. Consultar saldo\n2. Retirar dinero\n3. Salir')
    
    opcion = opciones[indiceOpciones] ?? 3;
    indiceOpciones++;
    console.log(`Opcion seleccionada: ${opcion}`);

    switch(opcion){
        case 1:
            console.log(`Saldo actual: $${saldo.toFixed(2)}`);
            break;
        case 2:
            const retiro = montoRetiro[indiceRetiro] ?? 0;
            indiceRetiro++;
            console.log(`Monto a retirar: $${retiro.toFixed(2)}`);
            if(retiro <= 0){
                console.log('Error: El monto debe ser mayor a 0');
            } else if(retiro>saldo){
                console.log('Fondos insuficientes.')
            } else{
                saldo -= retiro;
                console.log(`El retiro fue un exito.\nNuevo saldo: $${saldo.toFixed(2)}`)
            }
            break;
        case 3:
            console.log('Saliendo del cajero automatico...\nTenga un nuevo dia.');
            break;
        default:
            console.log('Opcion Invalida');
            break;
    }
}
while(opcion !== 3)