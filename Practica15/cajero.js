let opcionesSimuladas = [1, 2, 1, 3]; 
let i = 0;
let opcion;

let saldo = 500;

do {
    console.log("\n--- CAJERO AUTOMÁTICO ---");
    console.log("1. Consultar saldo");
    console.log("2. Retirar dinero");
    console.log("3. Salir");
    
    opcion = opcionesSimuladas[i];
    console.log(`Opción elegida: ${opcion}`);
    
    switch (opcion) {
        case 1:
            console.log(`Su saldo actual es: $${saldo}`);
            break;
        case 2:
            let retiro = 100;
            if (saldo >= retiro) {
                saldo -= retiro;
                console.log(`Retiró $${retiro}. Su nuevo saldo es: $${saldo}`);
            } else {
                console.log("Fondos insuficientes.");
            }
            break;
        case 3:
            console.log("Saliendo del sistema...");
            break;
        default:
            console.log("Opción no válida.");
    }
    
    i++;
    
} while (opcion !== 3);