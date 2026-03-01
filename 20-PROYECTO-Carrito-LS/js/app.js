// Variables

const carrito = document.querySelector('#carrito');               // Contenedor del Carrito
const containerCart = document.querySelector('#lista-carrito tbody');   // Tabla carrito <tbody>
const deleteCartBtn = document.querySelector('#vaciar-carrito');    	// Boton con función vaciar
const curseList = document.querySelector('#lista-cursos');              // Dashboard de Cursos
let articleCart = [];


registerEventListeners();
function registerEventListeners(){
     
     // Cuando agregamos un curso al cargarlo con el btn
     curseList.addEventListener('click', addCurse);
     
     // Elimina cursos del carrito
     carrito.addEventListener('click', deleteCurse);
     
     // Vaciar el carrito
     deleteCartBtn.addEventListener('click', () => {
          articleCart = []; // Reseteamos el arreglo
          limpiarHTML(); // Eliminamos todo el HTML
          
     });
     
     // Cuando el documento cargue debemos obtener los datos de LocalStorage
     document.addEventListener('DOMContentLoaded', () => {
          articleCart = JSON.parse( localStorage.getItem('cart')) || [];
          cartHTML();
     });
}

// Funciones()
function addCurse(e){
    e.preventDefault();
    if( e.target.classList.contains('agregar-carrito') ){
        const selectCurse = e.target.parentElement.parentElement;  
        readDataCurse(selectCurse);
    }
}

function deleteCurse(e){
    if( e.target.classList.contains('borrar-curso')){
        const curseId = e.target.getAttribute('data-id');
        
        // Elimina del arreglo articleCart por el data-id
        articleCart = articleCart.filter( curse => curse.id !== curseId);
        
        cartHTML(); // Iterar sobre el carrito y mostrar su HTML
    }
}

// Lee el contenido del HTML clickeado y extraer su información (curso)
function readDataCurse(curse){
    
    
    // Crear un objeto con el contenido del curso actual
    const curseInfo = {
        imagen: curse.querySelector('img').src,
        titulo: curse.querySelector('h4').textContent,
        precio: curse.querySelector('.precio span').textContent,
        id: curse.querySelector('a').getAttribute('data-id'),
        cantidad: 1
    }

    // Revisa si un elemento ya existe en un elemento
    const exist = articleCart.some( curse => curse.id === curseInfo.id);
    
    if(exist){
        // Actualizamos la cantidad
        const curses = articleCart.map( curse => {
            if( curse.id === curseInfo.id ){
                curse.cantidad++;
                return curse; // Retorna el objeto actualizado
            }else{
                return curse; // Retorna los objetos que no son los duplicados
            }
        });
        articleCart = [...curses];
    }else{
        // Agregamos el curso al carrito
        articleCart = [...articleCart, curseInfo];
    }
    
    // Limpiamos el HTML anterior 
    cartHTML();

}

// Muestra el carrito de compras en el HTML
function cartHTML(){

    // Limpiar el HTML
    limpiarHTML();

    // Recorre el carrito y genera el HTML
    articleCart.forEach( curse => {
        const {id, imagen, titulo, precio, cantidad} = curse;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <img src="${imagen}" width="100">
            </td>
            <td> ${titulo} </td>
            <td> ${precio} </td>
            <td> ${cantidad} </td>
            <td> <a href="#" class="borrar-curso" data-id="${id}"> X </td>
        `;

        // Agrega el HTML del carrito en el tbody MOSTRAR
        containerCart.appendChild(row); 
    });

    // Agregar el carrito de compras al Storage
    sincronizarStorage();
}

function sincronizarStorage(){
     localStorage.setItem('cart', JSON.stringify(articleCart));
}


// Elimina los cursos del tbody
function limpiarHTML(){
    // Forma Lenta
    // containerCart.innerHTML = ''

    while( containerCart.firstChild ){
        containerCart.removeChild(containerCart.firstChild);
    } 
}








