// MomentJS
const today = new Date();

moment.locale('es');

console.log( moment().format('MMMM Do YYYY h:mm:ss a') );

console.log(moment().format('LLLL a', today)); // Wednesday, August 13, 2025 12:13 PM

console.log( moment().add(3, 'days').calendar() ); // Crear un timepo limite para verificar un tiempo estimado
