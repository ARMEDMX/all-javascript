// Constructores
function Seguro(marca, year, tipo){
     this.marca = marca;
     this.year = year;
     this.tipo = tipo;
}

// Realiza la cotizacion con los datos
Seguro.prototype.cotizarSeguro = function(){
     /* 
          1 = Americano 1.15
          2 = Asiatico 1.05
          3 = Europeo 1.35
     */   

     let cantidad;
     const base = 2000;

     switch(this.marca){
          case '1':
               cantidad = base * 1.15;
               break;
          case '2':
               cantidad = base * 1.05;
               break;
          case '3':
               cantidad = base * 1.35;
               break;
          default:
               break;
          }

          // Leer el año
          const diferencia = new Date().getFullYear() - this.year;

          // Cada año la diferencia es mayor, el costo va a reducirse un 3 %
          cantidad -= ( (diferencia * 3) * cantidad ) / 100;

          /*
               Si el seguro es básico se multiplica por un 30 % mas
               Si el seguro es completa se multiplica por un 50 % mas
          */

          if(this.tipo === 'básico'){
               cantidad *= 1.30;
          }else{
               cantidad *= 1.50;
          }

          return cantidad;
}

function UI(){

}

// Crear funcion con prototype de llena las opciones de los años
UI.prototype.llenarOpciones = () => {
     const max = new Date().getFullYear(),
           min = max -20;

     const selectYear = document.querySelector('#year');

     // Creamos la logica
     for(let i = max; i > min; i--){
          let option = document.createElement('option');
          // Una vez realizada la logica jugando con el DOM
          // Asisgnamos los datos por medio del DOM a nuestros campos
          option.value = i;
          option.textContent = i;
          // Finalizamos agregando todo con appendChild
          selectYear.appendChild(option);
     }
}

// Muestra alertas en pantalla
UI.prototype.mostrarMensaje = (mensaje, tipo) => {
     const div = document.createElement('div');

     if(tipo === 'error') {
          div.classList.add('mensaje', 'error'); 
     } else {
          div.classList.add('mensaje', 'correcto');
     }

     div.classList.add('mensaje', 'mt-10');
     div.textContent = mensaje;

     // Insertar en el HTML
     const formulario = document.querySelector('#cotizar-seguro');
     formulario.insertBefore(div, document.querySelector('#resultado'));

     setTimeout(() => {
          div.remove();
     }, 3000);
}

UI.prototype.mostrarResultado = (total, seguro) => {
     const {marca, year, tipo} = seguro;

     switch(marca){
          case '1':
               textoMarca = 'Americano';
               break;
          case '2':
               textoMarca = 'Asiatico';
               break;
          case '3':
               textoMarca = 'Europeo';
               break;

          default:
               break;
     }

     // Crear el resultado
     const div = document.createElement('div');
     div.classList.add('mt-10');

     div.innerHTML = `
          <p class="header">Tu Resumen</p>
          <p class="font-bold">Marca: <span class="font-normal"> ${textoMarca}</span></p>
          <p class="font-bold">Año: <span class="font-normal"> ${year}</span></p>
          <p class="font-bold">Seguro: <span class="font-normal capitalize"> ${tipo}</span></p>
          <p class="font-bold">Total: $<span class="font-normal"> ${total}</span></p>
     `;

     const resultadoDiv = document.querySelector('#resultado');

     // Mostrar el spinner
     const spinner = document.querySelector('#cargando');
     spinner.style.display = 'block';

     setTimeout(() => {
          spinner.style.display = 'none'; // Se borra el spinner pero se muestra el resultado
          resultadoDiv.appendChild(div);
     }, 3000);
}

// Instanciar UI
const ui = new UI();


document.addEventListener('DOMContentLoaded', () => {
     ui.llenarOpciones(); // Llena el select con los años....
})


evenListeners();
function evenListeners(){
     const formulario = document.querySelector('#cotizar-seguro');
     formulario.addEventListener('submit', cotizarSeguro);
}

function cotizarSeguro(e){
     e.preventDefault();

     // Leer la marca seleccionada
     const marca = document.querySelector('#marca').value;

     // Leer el año seleccionado
     const year = document.querySelector('#year').value;
     
     // Leer el tipo de cobertura
     const tipo = document.querySelector('input[name="tipo"]:checked').value;
     
     if(marca === '' || year === '' || tipo === ''){
          ui.mostrarMensaje('Todos los campos son obligatorios', 'error');
          return;
     }

     ui.mostrarMensaje('Cotizando....', 'correcto');

     // Ocultar las cotizaciones previas
     const resultados = document.querySelector('#resultado div');
     if(resultados != null){
          resultados.remove();
     }

     // Instanciar el Seguro

     const seguro = new Seguro(marca, year, tipo);
     const total = seguro.cotizarSeguro();
     
     // Utilizar el prototype que va a cotizar
     ui.mostrarResultado(total, seguro);
}