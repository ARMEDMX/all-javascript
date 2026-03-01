// Metodos de Propiedad
// Son propiedades de un OBJECT pero su valor es una function.
const reproductor = {
    reproducir: function(id){
        console.log(`Reproduciendo canción... con el ID ${id}`)
    },
    pausar: function(){
        console.log('Pausando...')
    },
    borrar: function(id){
        console.log(`Borrando canción... del ID ${id}`);
    },
    crearPlaylist: function(playlist){
        console.log(`Se esta creando la playlist ${playlist}`);
    },
    reproducirPlaylist: function(playlist){
        console.log(`Reproduciendo la playlist ${playlist}`);
    },
   
    
};

reproductor.reproducir(30);
reproductor.pausar();
reproductor.borrar(30);
reproductor.crearPlaylist('Musica chida');
reproductor.crearPlaylist('RockStyle');

reproductor.reproducirPlaylist('RockStyle');

