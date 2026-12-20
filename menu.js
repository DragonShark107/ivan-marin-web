// Menú desplegable "Actividades" (compartido por varias páginas)
// En móvil (<= 900px) el primer toque en "Actividades" abre el submenú
// y el segundo lleva a actividades.html.
document.addEventListener('DOMContentLoaded', () => {
    const dropdown = document.querySelector('.dropdown');
    const dropbtn = document.querySelector('.dropbtn');
    const arrow = document.querySelector('.dropdown-arrow');
    const menu = document.querySelector('.dropdown-menu');

    if (!dropdown || !dropbtn || !menu) return;

    const cerrar = () => {
        menu.classList.remove('active');
        if (arrow) arrow.classList.remove('active');
    };

    dropbtn.addEventListener('click', (e) => {
        if (window.innerWidth <= 900 && !menu.classList.contains('active')) {
            e.preventDefault();
            e.stopPropagation();
            menu.classList.add('active');
            if (arrow) arrow.classList.add('active');
        }
    });

    if (arrow) {
        arrow.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            menu.classList.toggle('active');
            arrow.classList.toggle('active');
        });
    }

    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', cerrar));

    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target)) cerrar();
    });
});
