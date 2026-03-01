
const producto = {
    nombre: "Monitor 20 Pulgadas",
    precio: 300,
    disponible: true,
};

// Forma anterior para acceder a la propiedad por medio de una variable
// const nombre = producto.nombre;
// console.log(nombre);


// Destructuring
const { disponible } = producto;

console.log(disponible)

// Descructuring con Arreglos
const numeros = [10, 20, 30, 40, 50];

const [ primero, ...tercero ] = numeros;

console.log(tercero);