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

const producto4 = {
    nombre: 'Audifonos Xperia',
    precio: 350,
}

// +Insertar a un arreglo un valor al final 
carrito.push(producto2);
carrito.push(producto);
carrito.push(producto4);

const producto3 = {
    nombre: 'Logitech Keyboard',
    precio: 200,
}


// +Insertar el primer valor al Arreglo 
carrito.unshift(producto3);
console.table(carrito);

// // -Eliminar ultimo elemento del Arreglo
// carrito.pop();
// console.table(carrito);

// // -Eliminar primer elemento del Arreglo
// carrito.shift();
// console.table(carrito);


carrito.splice(1, 2)
console.table(carrito);