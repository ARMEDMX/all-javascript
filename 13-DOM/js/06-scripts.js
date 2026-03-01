const encabezado = document.querySelector('.contenido-hero h1');
console.log(encabezado);


// console.log(encabezado.innerText); //  si en el CSS - visibility: hidden; no lo va a encontrar.
// console.log(encabezado.textContent); // si lo va a encontrar
// console.log(encabezado.innerHTML); // se trae el HTML

// const newHeading = 'New Heading for this Site Web for Vacations';
// document.querySelector('.contenido-hero h1').textContent = newHeading;


const imagen = document.querySelector('.card img');
imagen.src = 'img/hacer3.jpg';

// const firstInterval = setInterval(() => {
//     imagen.src = 'img/hacer3.jpg';

//     setInterval(() => {
//         imagen.src = 'img/hacer2.jpg';

//         setInterval(() => {
//             imagen.src = 'img/hacer1.jpg';
//         }, 3000)
//     }, 3000)
// }, 3000);

