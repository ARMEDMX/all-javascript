// En este video veamos como obtener lo sdatos de Local storage

const nombre = localStorage.getItem('name');
console.log(nombre);

// JSON.parse puede convertir el string a su valor original en este caso un Object
const productoJSON = localStorage.getItem('producto');
console.log(JSON.parse( productoJSON ));

// JSON.parse puede convertir el string a su valor original en este caso un Array
const mesesJSON = localStorage.getItem('meses');
const mesesArray = JSON.parse( mesesJSON );
console.log( mesesArray );