// Selectores 
const petInput = document.querySelector('#paciente')
const propertyInput = document.querySelector('#propietario')
const phoneInput = document.querySelector('#telefono')
const dateInput = document.querySelector('#fecha')
const hoursInput = document.querySelector('#hora')
const feltInput = document.querySelector('#sintomas')
const containButton = document.querySelector('#button-contain')

const formulario = document.querySelector('#nueva-cita')

// Eventos
petInput.addEventListener('change', dateInfo);
propertyInput.addEventListener('change', dateInfo);
phoneInput.addEventListener('change', dateInfo);
dateInput.addEventListener('change', dateInfo);
hoursInput.addEventListener('change', dateInfo);
feltInput.addEventListener('change', dateInfo);

formulario.addEventListener('submit', submitCita);

// Crearemos un objeto para que vaya almacenando los datos de la cita
// Objeto de Cita
const dateObj = {
    paciente: '',
    propietario: '',
    telefono: '',
    fecha: '',
    hora: '',
    sintomas: '',
}

// Funciones
function dateInfo(e) {
    dateObj[e.target.name] = e.target.value;
    console.log(dateObj)
}


function submitCita(e){
    e.preventDefault();
    
    if( Object.values(dateObj).some(valor => valor.trim() === '') ){
        new Notificacion({
            texto: 'Todos los campos son Obligatorios',
            tipo: 'error'

        });
        
        return
    }

    console.log('Despues del if')
}

class Notificacion {
    constructor({texto, tipo}) {
        this.texto = texto;
        this.tipo = tipo;

        this.mostrar();
    }

    mostrar(){
        // crear la notificacion
        const alerta = document.createElement('DIV');
        alerta.classList.add('text-center', 'w-full', 'p-3', 'text=white', 'my-5', 'alert', 'uppercase', 
        'font-bold', 'text-sm');

        // Eliminar alertas duplicadas
        const alertaPrevia = document.querySelector('.alert');

        // if(alertaPrevia){
        //     alertaPrevia.remove();
        // }
        
        // Encadenamiento Opcional o Optional Chaining, si existe este elemento entonces ejecuta la funcion de lado derecho
        alertaPrevia?.remove();

        // Si es de tipo error, agrega una clase
        this.tipo === 'error' ? alerta.classList.add('bg-red-500') : alerta.classList.add('bg-green-500');

        // Mensaje de error
        alerta.textContent = this.texto;

        // Insertar en el DOM 
        containButton.parentElement.insertBefore(alerta, containButton);

        // Quitar despues de 5s
        setTimeout(() => {
            alerta.remove();
        }, 3000);

    }
}