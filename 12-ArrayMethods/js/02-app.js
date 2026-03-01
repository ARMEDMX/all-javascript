// El Segundo Array Method que quiero mostrarte es findIndex...

const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'];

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

meses.forEach( (mes, i) => {
    if(mes === 'Diciembre'){
        console.log(`Encontrado en el indice ${i}`)
    }
}) 


// Encontrar el indice de Abril

const indice = meses.findIndex( mes => mes === 'Diciembre');
console.log(indice);

const indice2 = carrito.findIndex( producto => producto.precio === 100);
console.log(indice2);

// const checkMonth = meses.includes('Abril');
// console.log(checkMonth);

// carrito.forEach( (producto) => {
//     if(producto.precio === 100){
//         console.log(producto.producto, `Es un producto en rebaja con precio de:`, producto.precio)
//     }
// })

const verifyProduct = carrito.some( p => p.producto === "Tablet");
console.log(verifyProduct);