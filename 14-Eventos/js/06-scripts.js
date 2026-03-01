// Veamos lo que se conoce como Event Bubbling...

// Event Bubling es cuando presionas en un evento, pero ese evento se propaga por muchos otros dando resultados inesperados

// tenemos diferentes cards, con información...
//  vamos a crear 3 selectores

const cardDiv = document.querySelector('.card');
const infoDiv = document.querySelector('.info');
const titleDiv = document.querySelector('.titulo');

cardDiv.addEventListener('click', e => {
    e.stopPropagation();
    console.log('Click en Card')
});

infoDiv.addEventListener('click', e => {
    e.stopPropagation();
    console.log('Click en Info')
});

titleDiv.addEventListener('click', e => {
    e.stopPropagation();
    console.log('Click en Titulo')
});


