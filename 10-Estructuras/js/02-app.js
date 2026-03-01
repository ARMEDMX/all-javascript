const puntaje  =  1000;
const puntaje2 = "1000";

console.log(typeof puntaje)
console.log(typeof puntaje2)

// if (puntaje != 1000) { // != diferente o == igual
//     console.log('si! es diferente')
// }

if (puntaje !== "1000") { // != diferente o == igual
    console.log('Si, es diferente!')
} else {
    console.log('no, no es diferente')
}

// Operador con dos signos == se le conoce como un operador no estricto
// Operador con tres signos == se le conoce como un operador estricto = revisa tipo de dato y valor
