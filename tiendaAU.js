// Buscamos todos los botones de filtro
const botones = document.querySelectorAll('.boton-filtro');

botones.forEach(boton => {
    boton.addEventListener('click', function() {
        // Quitamos la clase 'activo' de todos los botones
        botones.forEach(b => b.classList.remove('activo'));
        
        // Se la ponemos solo al que tocamos
        this.classList.add('activo');
        
        console.log("Filtrando por: " + this.innerText);
    });
});