const busqueda = document.querySelector('.busqueda');

// KEYDOWN - se activa al escribir
// busqueda.addEventListener('keydown', () => {
//     console.log('escribiendo...');
// });

// KEYUP - se activa al terminar de soltar la tecla
// busqueda.addEventListener('keyup', () => {
//     console.log('escribiendo al soltar...');
// });

// BLUR - se activa al salir del input
// busqueda.addEventListener('blur', () => {
//     console.log('Salio del input...');
// });

// COPY - se activa al copiar texto dentro del input
// busqueda.addEventListener('copy', () => {
//     console.log('Copiado...');
// });

// PASTE - se activa al pegar texto dentro del input
// busqueda.addEventListener('paste', () => {
//     console.log('Pegado...');
// });

// CUT - se activa al cortar texto dentro del input
// busqueda.addEventListener('cut', () => {
//     console.log('Se a cortado el texto...');
// });

// INPUT - todo en uno menos blur
busqueda.addEventListener('input', (e) => {
    // console.log(e.type);
    console.log(e.target);
    // console.log(e.target.value);
    
    // if( e.target.value === ''){
    //     console.log('Campo obligatorio, requiere ser completado.')
    // }
});





