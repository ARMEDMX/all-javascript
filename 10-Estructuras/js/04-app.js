// Operador Mayor que y menor que

const dinero = 100;
const totalPagar = 500;
const tarjeta = false;
const cheque = false;

if(dinero >= totalPagar){
    console.log("Si podemos pagar")
} else if(cheque){
    console.log("Si tengo el cheque")
} else if(tarjeta){
    console.log("Si puedo pagar, porque tengo la tarjeta")
} else {
    console.log("Fondos insuficientes")
}