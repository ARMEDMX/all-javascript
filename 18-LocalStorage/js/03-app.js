// En este video veamos como eliminar elementos del storage...
// El metodo removeItem, elimina el elemento del storage mediante su key
localStorage.removeItem('meses');

// Si quieres ACTUALIZAR un registro 
const productoObject = JSON.parse( localStorage.getItem('producto') );
console.log(productoObject);

