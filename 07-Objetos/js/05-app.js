// Veamos como hacer destructuring de un objeto que esta dentro de otro objeto..

const producto = {
    nombre: "Monitor 20 Pulgadas",
    precio: 300,
    disponible: true,
    informacion: {
        medidas: {
            peso: '1kg',
            medida: '1m'
        },
        fabricacion: {
            pais: 'China',
        }
    }
};


// console.log(producto)
// console.log(producto.informacion.fabricacion.pais)

const { peso, medida } = producto.informacion.medidas;

console.log(peso)
console.log(medida)

