// Un poco más sobre el rest operator...

// El rest operator es muy útil para crear un nuevo arreglo sin modificar el original...
const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];

const carrito = [
    { nombre: 'Monitor 20 Pulgadas', precio: 500},
    { nombre: 'Televisión 50 Pulgadas', precio: 700},
    { nombre: 'Tablet', precio: 300},
    { nombre: 'Audifonos', precio: 200},
    { nombre: 'Teclado', precio: 50},
    { nombre: 'Celular', precio: 500},
    { nombre: 'Bocinas', precio: 300},
    { nombre: 'Laptop', precio: 800},
];

// spread operator con arreglo de indices
const meses2 = ['Agosto', ...meses ];
console.log(meses2)

const producto = { nombre: 'Disco Duro', precio: 300 };

// No puedes asignar un spread operator a un Objeto pero si a un Arreglo
const carrito2 = [ producto, ...carrito ];

console.log(carrito2);