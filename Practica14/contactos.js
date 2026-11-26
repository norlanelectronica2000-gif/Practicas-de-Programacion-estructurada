let contacto = [
    {Nombre: 'Brayan', Telefono: 5764143, Correo: 'Brayan@gmai.com'},
    {Nombre: 'Ronaldo', Telefono: 5764143, Correo: 'Ronaldo@gmai.com'},
    {Nombre: 'Flores', Telefono: 5764143, Correo: 'Flores@gmai.com'},
    {Nombre: 'Stanley', Telefono: 5764143, Correo: 'Stanley@gmai.com'},
]

function MostrarContactos(arreglo){
    console.log(arreglo.map(arreglo =>({
        Nombre: arreglo.Nombre,
        Telefono: arreglo.Telefono
    })))
}

function buscarPorNombre(arreglo, nombre){
    let existe = false;
    arreglo.forEach(arreglo =>{
        if(arreglo.Nombre == nombre){
            console.log('Contacto encontrado')
            console.table(arreglo)
            existe = true
        }
    })

    if(existe){
        console.log('Contacto no encontrado')
    }
}

buscarPorNombre(contacto, 'Flores')
// MostrarContactos(contacto)