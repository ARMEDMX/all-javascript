// Como se comunican las funciones entre si...

iniciarApp();

function iniciarApp(){
    console.log('Iniciando app...')
    segundaFuncion();
}

function segundaFuncion(){
    console.log('Desde la segunda función')
    userAuthenticated('Keneth');
}

function userAuthenticated(usuario){
    console.log('Autenticando usuario... espere...')
    console.log(`Usuario Autenticado existosamente, ${usuario}`)
    
}