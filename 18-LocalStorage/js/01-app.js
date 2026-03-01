// Veamos algunos ejemeplos de LocalStorage...

localStorage.setItem('name', 'Takakura');
// sessionStorage.setItem('name', 'kun');

const producto = {
    nombre: 'Monitor 27p',
    precio: 3500,
}
localStorage.setItem('producto', JSON.stringify(producto))


const meses = ['Enero','Febrero','Marzo','Abril'];
localStorage.setItem('meses', JSON.stringify(meses));