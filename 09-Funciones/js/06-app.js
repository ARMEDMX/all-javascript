// Parametros por Default
function saludar(nombre = 'Desconocido', apellido = ''){ // Si no tiene un valor, se le asigna por defecto el valor de la derecha
    console.log(`Hola ${nombre} ${apellido}`)
}

saludar();