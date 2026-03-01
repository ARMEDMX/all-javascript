// Creamos nuestra etiqueta HTML
const enlace = document.createElement('A');

// Configurando atributos - Añadiendo href y Agregando el texto
enlace.textContent = 'Inicio';
enlace.href = '/nuevo-enlace';
enlace.target = '_blank';

console.log(enlace);

// Podemos añadir un Atributo
enlace.setAttribute('data-enlace', 'nuevo-enlace');
// Como también Clases
enlace.classList.add('alguna-clase');
// Y también anidar Funciones
// enlace.onclick = miFuncion;

// Selecciona la navegacion
const navegacion = document.querySelector('.navegacion');
console.log(navegacion.children)

// navegacion.appendChild(enlace);
navegacion.insertBefore(enlace, navegacion.children[0]);
// function miFuncion(){
    //     alert('Diste click')
    // };
    
    
    // Crear un Card de forma dinamica
    const parrafo1 = document.createElement('p');
    parrafo1.textContent = "Concierto";
    parrafo1.classList.add('categoria', 'concierto'); 
    
    const parrafo2 = document.createElement('p');
    parrafo2.textContent = "Concierto de Ozzy Osborn"
    parrafo2.classList.add('titulo'); 
    
    const parrafo3 = document.createElement('p');
    parrafo3.textContent = '$850 por persona'
    parrafo3.classList.add('precio');
    
    // Crear div con la clase de info
    const info = document.createElement('div');
    info.classList.add('info');
    // appendChild sirve para otorgarle al padre un hijo
    info.appendChild(parrafo1);
    info.appendChild(parrafo2);
    info.appendChild(parrafo3);
    
    // Crear la imagen
    const imagen = document.createElement('img');
    imagen.src = 'img/hacer2.jpg';
    
    // Crear el Card
    const card = document.createElement('div');
    card.classList.add('card');
    
    // Asignar la imagen
    card.appendChild(imagen);
    card.appendChild(info);
    
    // Inserta la Card en el HTML
    const contenedorCards = document.querySelector('.hacer .contenedor-cards');
    // contenedorCards.appendChild(card);
    contenedorCards.insertBefore(card, contenedorCards.children[0]);
    
    
console.log(contenedorCards);
