// Un objeto puede contener cualquier tipo de dato dentro de el, incluso puede tener otros objetos:, esto se le conoce como Objetos anidados.

const producto = {
    nombre: "Monitor 20 Pulgadas",
    precio: 300,
    disponible: true,
};

// Forma anterior para acceder a la propiedad por medio de una variable
// const nombre = producto.nombre;
// console.log(nombre);


// Destructuring
const { nombre, precio, disponible } = producto;

console.log(nombre)
console.log(precio)
console.log(disponible)


