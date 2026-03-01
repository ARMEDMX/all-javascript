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

const producto3 = {
    nombre: 'Logitech Keyboard',
    precio: 200,
}

let resultado;

resultado = [...carrito, producto];
resultado = [...resultado, producto2];
resultado = [ producto3, ...resultado];



console.table(resultado);
