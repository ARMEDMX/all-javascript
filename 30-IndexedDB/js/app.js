let DB;


document.addEventListener('DOMContentLoaded', () => {
    crmDB();

    setTimeout(() => {
        crearCliente();

    }, 5000);
});


function crmDB(){
    // Crear base de datos version 1.0
    let crmDB = window.indexedDB.open('crm', 1);

    // Si hay un Error
    crmDB.onerror = function(){
        console.log('Hubo un error al crear la base de datos...')
    }

    // Si se creo Bien
    crmDB.onsuccess = function(){
        console.log('Base de datos creada')

        DB = crmDB.result;
    }

    // Configuracion de la base de datos
    crmDB.onupgradeneeded = function(e){
        const db = e.target.result;
        
        const objectStore = db.createObjectStore('crm', {
            keyPath: 'crm',
            autoIncrement: true
        });

        // Definir las columnas
        objectStore.createIndex('nombre', 'nombre', { unique: false } );
        objectStore.createIndex('email', 'email', { unique: true } );
        objectStore.createIndex('telefono', 'telefono', { unique: false } );


        console.log('Columnas Creadas');
    }
}


function crearCliente(){
    let transaction = DB.transaction(['crm'], 'readwrite');

    transaction.oncompl
}
