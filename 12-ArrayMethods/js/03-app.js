

const carrito = [
    { producto: 'Monitor 20 Pulgadas', precio: 500},
    { producto: 'Televisión 50 Pulgadas', precio: 700},
    { producto: 'Tablet', precio: 300},
    { producto: 'Audifonos', precio: 100},
    { producto: 'Teclado', precio: 100},
    { producto: 'Celular', precio: 500},
    { producto: 'Bocinas', precio: 100},
    { producto: 'Laptop', precio: 800},
];

// forEach

let total = 0;
carrito.forEach( p => total += p.precio);
console.log(total)

// reduce

let resultado = carrito.reduce( (total, producto) => total + producto.precio, 0 );
console.log(resultado)