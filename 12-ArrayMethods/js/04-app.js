
const carrito = [
    { nombre: 'Monitor 20 Pulgadas', precio: 500},
    { nombre: 'Televisión 50 Pulgadas', precio: 700},
    { nombre: 'Tablet', precio: 300},
    { nombre: 'Audifonos', precio: 100},
    { nombre: 'Teclado', precio: 100}
];


let resultado;

resultado = carrito.filter( p => p.precio > 100);
resultado = carrito.filter( p => p.precio < 400);
resultado = carrito.filter( p => p.nombre !== 'Audifonos')
resultado = carrito.filter( p => p.nombre === 'Audifonos')

console.log(resultado);

