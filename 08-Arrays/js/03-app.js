// Veamos algunas operaciones útiles en los arreglos,


const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio']

console.table(meses);
console.table(meses[0]);
console.table(meses[1]);
console.table(meses[2]);

// Si quieres saber cuantos elementos hay un arreglo puedes utilizar la propiedad
console.log(meses.length);

for(let i = 0; i < meses.length; i++) {
    console.log(meses[i])
}
