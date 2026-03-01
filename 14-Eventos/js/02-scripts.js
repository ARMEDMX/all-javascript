const nav = document.querySelector('.navegacion');

// REGISTRA UN EVENTO

// CLICK - Se activa al dar un click
// nav.addEventListener('click', () => {
//     console.log('Clickeando la navegacion');
//     nav.style.backgroundColor = 'White';
// });

// MOUSEOUT - se activa cuando sales del área
nav.addEventListener('mouseout', () => {
    console.log('Saliendo de la navegacion');
    nav.style.backgroundColor = 'transparent';
});

// MOUSEENTER - se activa cuando entras al área
// nav.addEventListener('mouseenter', () => {
//     console.log('Saliendo de la navegacion');
//     nav.style.backgroundColor = 'White';
// });

// MOUSEDOWN - Se activa al dar click similar a CLICK
// nav.addEventListener('mousedown', () => {
//     console.log('Entrando a la navegacion');
//     nav.style.backgroundColor = 'White';
// });

// MOUSEUP - Se actriva al soltar el click izquierdo
// nav.addEventListener('mouseup', () => {
//     console.log('Entrando a la navegacion');
//     nav.style.backgroundColor = 'White';
// });

// DBLCKICK - Se activa presionando doble click 
nav.addEventListener('dblclick', () => {
    console.log('Doble click a navegacion');
    nav.style.backgroundColor = 'White';
});

