// const meses = ['Enero', 'Febrero', 'Marzo'];

// // meses[3] = 'Abril';

// // Agregar al final del Array
// meses.push('Abril');
// meses.push('Mayo');

// console.table(meses)

const carrito = [];

// Definir un producto 
const producto = {
    nombre: 'Monitor de 32 pulgadas',
    precio: 400,
}

const producto2 = {
    nombre: 'Xiaomi',
    precio: 800,
}

// Insertar a un arreglo un valor al final 
carrito.push(producto2);
carrito.push(producto);

const producto3 = {
    nombre: 'Logitech Keyboard',
    precio: 200,
}

// Insertar a un arreglo un valor al inicio 
carrito.unshift(producto3);

console.table(carrito);