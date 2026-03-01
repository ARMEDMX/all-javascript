// De aquí en adelante estaremos viendo una serie de métodos de arreglos

const carrito = [
    { nombre: 'Monitor 27-Plg Alienware', precio: 500},
    { nombre: 'Television', precio: 350},
    { nombre: 'Nintendo Switch 2', precio: 600},
    { nombre: 'Headsets HyperX', precio: 150},
    { nombre: 'Memoria RAM 8gb 3200Mhz', precio: 50},
    { nombre: 'PLaystation 5 Slim', precio: 480},
]

// for(let i = 0; i < carrito.length; i++) {
//     console.log(`${carrito[i].nombre} - Precio: $${carrito[i].precio }` );
// }

carrito.forEach(function(producto){
       console.log(`${producto.nombre} - Precio: $${producto.precio }` );
});

