// Class Declaration
class Cliente {
    constructor(nombre, saldo) {
        this.nombre = nombre;
        this.saldo = saldo;
    }

    mostrarInformacion(){
        return `Cliente: ${this.nombre}, tu saldo es de ${this.saldo}`;
    }

    static bienvenida(){
        return `Bienvenido al cajero`;
    }
}

// RESULTADOS
const keneth = new Cliente('Keneth', 400);
console.log(keneth.mostrarInformacion());
console.log(keneth)

console.log( Cliente.bienvenida() );



// Class Expression
const Cliente2 = class {
    constructor(nombre, saldo) {
        this.nombre = nombre;
        this.saldo = saldo;
    }

    mostrarInformacion(){
        return `Cliente: ${this.nombre}, tu saldo es de ${this.saldo}`;
    }
}

// RESULTADOS
const salomon = new Cliente2('Keneth', 400);
console.log(salomon.mostrarInformacion());
console.log(salomon)