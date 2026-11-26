let carrito = [
    {Nombre: 'Jabon',Precio: 12,Cantidad: 10},
    {Nombre: 'Azucar',Precio: 8,Cantidad: 10},
    {Nombre: 'Aceite',Precio: 7,Cantidad: 10}
]

function calcularTotal(arreglo){
    let totalP = 0
    arreglo.forEach(arreglo => {
        totalP += arreglo.Cantidad * arreglo.Precio
        let totalPorP = arreglo.Cantidad * arreglo.Precio
        arreglo.totalP = totalPorP
        console.table(arreglo)        
    });

    console.table(arreglo)
    console.log(`Total a pagar: $${totalP.toFixed(2)}`)
};

function buscarPorNombre(arreglo, nombre){
    arreglo.forEach(arreglo =>{
        if(arreglo.Nombre == nombre){
            console.log('Producto encontrado')
            console.table(arreglo)
            existe = true
        }
    })

    if(existe){
        console.log('Producto no encontrado.')
    }
}

// calcularTotal(carrito)
buscarPorNombre(carrito, 'Jabon')