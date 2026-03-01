// 1. Variables
const marca = document.querySelector('#marca');
const year = document.querySelector('#year');
const minimo = document.querySelector('#minimo');
const maximo = document.querySelector('#maximo');
const puertas = document.querySelector('#puertas');
const transmision = document.querySelector('#transmision');
const color = document.querySelector('#color');
const formulario = document.querySelector('#buscador');
const btnReset = document.querySelector('#buscador button[type="reset"]');

// Contenedor para los resultados
const resultado = document.querySelector('#resultado');


const max = new Date().getFullYear();
const min = max - 10;

// Generar un Objeto con la Búsqueda

const datosBusqueda = {
    marca:       '',
    year:        '',
	minimo:      '',
	maximo:      '',
	puertas:     '',
	transmision: '',
	color:       '',
}

// 2. eventos
document.addEventListener('DOMContentLoaded', () => {
    mostrarAutos(autos); // Muestra los automoviles al cargar

    // Llena las opciones de años
    llenarSelect();

});

// Eventlistener para los select de búsqueda
marca.addEventListener('change', e => {
    datosBusqueda.marca = e.target.value;

    filtrarAuto();
});

year.addEventListener('change', e => {
    datosBusqueda.year = parseInt(e.target.value);  

    filtrarAuto();
});

minimo.addEventListener('change', e => {
    datosBusqueda.minimo = e.target.value;   

    filtrarAuto();
});

maximo.addEventListener('change', e => {
    datosBusqueda.maximo = e.target.value;

    filtrarAuto();
});

puertas.addEventListener('change', e => {
    datosBusqueda.puertas = parseInt(e.target.value);

    filtrarAuto();
});

transmision.addEventListener('change', e => {
    datosBusqueda.transmision = e.target.value;

    filtrarAuto();
});

color.addEventListener('change', e => {
    datosBusqueda.color = e.target.value;
    
    filtrarAuto();
});

btnReset.addEventListener('click', e => {
    e.preventDefault();

    resetFormulario();
})


// 3. Funciones
function mostrarAutos(autos){

    limpiarHTML(); // Elimina el HTML previo

    autos.forEach( auto => {
        const { marca, modelo, year, precio, puertas, color, transmision} = auto;
        const autoHTML = document.createElement('p');

        autoHTML.textContent = `
            ${marca} - ${modelo} - ${year} - ${puertas} Puertas - Transmisión: ${transmision} - Precio: ${precio}DLS - Color: ${color}
        `;

        // insertar en HTML
        resultado.appendChild(autoHTML);
    })
}

// Limpiar HTML
function limpiarHTML(){
    while(resultado.firstChild){
        resultado.removeChild(resultado.firstChild);
    }
}

// Genera los años del select

function llenarSelect(){
    for(let i = max; i >= min; i--){
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        year.appendChild(option); // Agrega las opciones de año al select

    }
}

// Funcion que filtra en base a la Búsqueda

function filtrarAuto(){
    const resultadoHTML = autos.filter( filtrarMarca ).filter( filtrarYear ).filter( filtrarMinimo ).filter( filtrarMaximo ).filter( filtrarPuertas ).filter( filtrarTransmision ).filter( filtrarColor );

    // console.log(resultadoHTML);
    // console.log(resultadoHTML); 

    if( resultadoHTML.length ){  
        mostrarAutos(resultadoHTML);
    }else {
        limpiarHTML();

        const empty = document.createElement('P');  
        empty.classList.add('alerta', 'error');
        empty.textContent = 'No es posible buscar ningun resultado, intenta con diferentes filtros';

        resultado.appendChild(empty)
    }

}

function filtrarMarca( auto ){
    const { marca } = datosBusqueda;
    if( marca ){
        return auto.marca === marca;
    }
    return auto;
}

function filtrarYear( auto ){
    const { year } = datosBusqueda;
    if( year ) {
        return auto.year === year;
    }
    return auto;
}

function filtrarMinimo( auto ){
    const { minimo } = datosBusqueda;
    if( minimo ) {
        return auto.precio >= minimo;
    }
    return auto;
}

function filtrarMaximo( auto ){
    const { maximo } = datosBusqueda;
    if( maximo ) {
        return auto.precio <= maximo;
    }
    return auto;
}

function filtrarPuertas( auto ){
    const { puertas } = datosBusqueda;
    if( puertas ) {
        return auto.puertas === puertas;
    }
    return auto;
}

function filtrarTransmision( auto ){
    const { transmision } = datosBusqueda;
    if( transmision ){
        return auto.transmision === transmision;
    }
    return auto;
}

function filtrarColor( auto ){
    const { color } = datosBusqueda;
    if( color ){
        return auto.color === color;
    }
    return auto;
}

function resetFormulario(){
    datosBusqueda.marca = '';
    datosBusqueda.year  = '',
	datosBusqueda.minimo = '';
	datosBusqueda.maximo = '';
	datosBusqueda.puertas = '';
	datosBusqueda.transmision = '';
	datosBusqueda.color = '';

    formulario.reset();
    filtrarAuto();
    

}