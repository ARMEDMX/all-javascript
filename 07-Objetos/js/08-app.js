"use strict";

const producto = {
    nombre: "Monitor 20 pulgadas",
    precio: 300,
    disponible: true
}

Object.freeze( producto );

// producto.disponible = false;
// producto.imagen = "imagen08.jpg"
// delete producto.disponible;

console.log(producto)

console.log(Object.isFrozen(producto));
