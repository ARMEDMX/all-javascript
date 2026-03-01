// Declaracion de Función { Function Declaration }

sumar();
function sumar() {
    console.log( 2 + 2 );
}


// Expresión de Función { Function Expression }

sumar2();
const sumar2 = function() {
    console.log(3 + 3)
}

// Hoising JS escanea el documento y registra todas las funciones
// y determina que variables va a crear 