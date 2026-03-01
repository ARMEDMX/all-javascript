const producto = {
    nombre: "Monitor 20 Pulgadas",
    precio: 300,
    disponible: true,
}

// Los objetos si se puede Re-Asignar como también que una variable aunque este declarada como "const"
// sus propiedades si podran reescribirse o eliminarse 

producto.disponible = false;

delete producto.precio;

console.log(producto)