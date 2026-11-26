let inventario = [
    {Nombre: 'Cebollines',Precio: 2.50,Stock: 500},
    {Nombre: 'Calabacines',Precio: 1.50,Stock: 130},
    {Nombre: 'Zanahoria',Precio: 3.50,Stock: 210}
]

function venderProducto(inventario, nombre, cantidad){
    for(let i=0; i <inventario.length; i++){
        if(inventario[i].Nombre === nombre){
            if(inventario[i].Stock >= cantidad){
                inventario[i].Stock -= cantidad;
                return 'Venta exitosa';
            } else{
                return 'Stock insuficiente';
            }
        }
    }
    return 'Producto no encontrado';
}

function aumentarPrecio(inventario){
    for(let i=0; i<inventario.length; i++){
        inventario[i].precio = Number((inventario[i].precio * 1.10))
    }
}
console.log(venderProducto(inventario, 'Cebollines', 200))
console.log(venderProducto(inventario, 'Calabacines', 75))
console.log(venderProducto(inventario, 'Zanahoria', 250))
console.log('Inventario Actualizado')
console.table(inventario)

aumentarPrecio(inventario)