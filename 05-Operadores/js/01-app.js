// Veamos un capitulo Sobre operadores, previamente ya vimos que existen operadores de suma, resta, multiplicación, pero existen unos muy útiles de compraración

const numero1 = 20;
const numero2 = "20";
const numero3 = 30;

// Operador Mayor a 
console.log(numero1 == numero3)
console.log(numero1 == numero2)


// Operador Menor que
// Comparador mas estricto de acuerdo al tipo de dato
console.log(numero1 === numero2)
console.log(numero1 === parseInt(numero2))
console.log(typeof numero1)
console.log(typeof numero2)

// Diferente
const password1 = "admin";
const password2 = "Admin";

// Comparador diferente que 
console.log(password1 != password2);
console.log(numero1 != numero2);
// Comparador diferente que "mas estricto" 
console.log(numero1 !== parseInt(numero2));




