function Cliente(nombre, saldo){
    this.nombre = nombre;
    this.saldo = saldo;
}

Cliente.prototype.tipoCliente = function(){ // Un function busca en el objeto actual y el Arrow siempre buscara en la ventana global
    let tipo;

    if(this.saldo > 10000){
        tipo = 'Gold';
    }else if(this.saldo > 5000){
        tipo = 'Platinum';
    }else {
        tipo = 'Normal';
    }

    return tipo;
}

Cliente.prototype.nombreClienteSaldo = function() {
    return `Nombre: ${this.nombre}, Saldo: ${this.saldo}, Tipo Cliente: ${this.tipoCliente() }`;
}

Cliente.prototype.retiraSaldo = function(retira){
    this.saldo -= retira
}


function Persona(nombre, saldo, telefono){
    Cliente.call(this, nombre, saldo);
    this.telefono = telefono;
}

// Heredar prototypes, funciones y constructores
Persona.prototype = Object.create( Cliente.prototype );

Persona.prototype.constructor = Cliente;

// Instanciarlo
const keneth = new Persona('Keneth', 11000, 8781358538)
console.log(keneth)
console.log(keneth.nombreClienteSaldo());

Persona.prototype.mostrarTelefono = function(){
    return `El telefono de esta persona es ${this.telefono}`
}

console.log(keneth.mostrarTelefono())