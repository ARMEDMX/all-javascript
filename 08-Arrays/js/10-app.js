const carrito = [
    { nombre: 'Monitor 20 Pulgadas', precio: 500},
    { nombre: 'Televisión 50 Pulgadas', precio: 700},
    { nombre: 'Tablet ', precio: 300},
    { nombre: 'Audifonos', precio: 200},
    { nombre: 'Teclado', precio: 50},
    { nombre: 'Celular', precio: 500},
]

// Muy similar al forEach existe un array metod llamado map, la diferencia es que map te crea un array nuevo...

// const newCarrito = carrito.forEach(function(producto){
//        return `${producto.nombre} - Precio: $${producto.precio }`;
// });


const newCarrito2 = carrito.map(function(producto){
       return `${producto.nombre} - Precio: $${producto.precio }`;
});

console.log(newCarrito2);