// Veamos los eventos para un formulario, básicamente es uno pero es muy importante y merecia su propio video...

// Cuando envias un formulario usualmente lo que este en el action, es la página que se abre...

const formulario = document.querySelector('#formulario');

formulario.addEventListener('submit', validarFormulario);

function validarFormulario(e){
    e.preventDefault();

    // console.log('Buscando...');
    console.log('Consultando API');

    // console.log(e.target.method);
    console.log(e.target.action);
    // console.log(e.target);
}