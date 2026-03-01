// En este video estaremos viendo eventos que suceden con el scroll del sitio web...

// Es muy común que muchos sitios agreguen funcionalidad de que al dar scroll y llegar a ver un elemento este tenga alguna animación, eso se hace con eventos en el mouse..

window.addEventListener('scroll', () => {
    const premium  = document.querySelector('.premium');
    const location = premium.getBoundingClientRect();
    
    // console.log(location);

    if(location.top < 776){
        premium.classList.add('visible');
        console.log('El elemento esta visible');
    } else {
        premium.classList.remove('visible');
        console.log('Aun no, scrollea mas!!')
    }

    // console.log('Scrolling...')

    // const scrollPX = window.scrollY;
    // console.log(scrollPX);
});
