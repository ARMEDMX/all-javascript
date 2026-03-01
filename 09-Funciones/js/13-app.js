// Metodos de Propiedad
// Son propiedades de un OBJECT pero su valor es una function.
const reproductor = {
    cancion: '',
    reproducir: id => console.log(`Reproduciendo canción... con el ID ${id}`),
    pausar: () => console.log('Pausando...'),
    borrar: id => console.log(`Borrando canción... del ID ${id}`),
    crearPlaylist: nombre => console.log(`Se esta creando la playlist ${nombre}`),
    reproducirPlaylist: nombre => console.log(`Reproduciendo la playlist ${nombre}`),

    set nuevaCancion(cancion) {
        this.cancion = cancion;
        console.log(`Añadiendo ${cancion}`);
    },
    get obtenerCancion(){
        console.log(`${this.cancion}`)
    }

};

reproductor.nuevaCancion = 'Flow DBZ'; 
reproductor.obtenerCancion; 


reproductor.reproducir(30);
reproductor.pausar();
reproductor.borrar(30);
reproductor.crearPlaylist('Musica chida');
reproductor.crearPlaylist('RockStyle');

reproductor.reproducirPlaylist('RockStyle');

