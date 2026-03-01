// Veamos la diferencia entre un método y una función...
const numero1 = 20;
const numero2 = "20";

// Metodos y Funciones son similares la forma que son nombrados tiene que ver el contexto en el cual
// son utilizados

console.log(parseInt(numero2)) // Esto es una Función

console.log(numero1.toString()) // Esto es un Método


function sumar() {
    console.log( 2 + 2 );
}

sumar();