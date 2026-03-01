const carrito = [
    { nombre: 'Monitor 20 Pulgadas', precio: 500},
    { nombre: 'Televisión 50 Pulgadas', precio: 700},
    { nombre: 'Tablet', precio: 300},
    { nombre: 'Audifonos', precio: 100},
    { nombre: 'Teclado', precio: 100}
];

// forEach

let resultado = '';
carrito.forEach((producto, index) => {
    if(producto.nombre === 'Tablet'){
        resultado = carrito[index]
    }
}) ;

console.log(resultado)

// con .find

const resultado2 = carrito.find( p => p.precio === 100 );
// const resultado3 = carrito.filter( p => p.precio === 100);
console.log(resultado2);