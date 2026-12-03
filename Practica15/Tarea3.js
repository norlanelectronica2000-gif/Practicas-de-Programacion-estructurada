// Tarea 3: Suma de Dígitos de un Número (Bucle While)
// Cree un programa que reciba un número entero positivo (puedes definirlo fijo en el código, ej. 12345).
// Utilice un bucle while para sumar todos sus dígitos.
// Pista: Para obtener el último dígito usa el módulo (numero % 10), y para eliminar el último dígito usa
// la división entera (Math.floor(numero / 10)).

let numeroOG = 23072006;

if(!Number.isInteger(numeroOG) || numeroOG <= 0){
    console.log('Por favor, defina un numero entero positivo valido.')
} else{
    let numeroRestante = numeroOG;
    let sumaDigitos = 0;

    while(numeroRestante>0){
        const ultimoDigito = numeroRestante % 10;
        sumaDigitos += ultimoDigito;
        numeroRestante = Math.floor(numeroRestante/10);
    }

    console.log(`Numero: ${numeroOG}\nSuma de digitos: ${sumaDigitos}`)
}