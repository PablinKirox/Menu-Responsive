let boton = document.getElementById('btn-menu');

function menuResponsive() {
   let enlaces = document.querySelectorAll('.nav-enlace');
   enlaces.forEach(enlace => {
    enlace.classList.toggle('off');
   });
}

boton.addEventListener('click', menuResponsive);


