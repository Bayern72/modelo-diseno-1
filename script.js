// ─── Selección de elementos ───────────────────────────────────────────────────
const hamburgerBtn = document.getElementById('hamburgerBtn');
const drawer       = document.getElementById('drawer');
const overlayMenu  = document.getElementById('overlayMenu');
const drawerCerrar = document.getElementById('drawerCerrar');
const paginaActual = window.location.pathname.split('/').pop() || 'index.html';
 
// ─── Funciones abrir / cerrar ─────────────────────────────────────────────────
 
function abrirDrawer() {
    drawer.classList.add('open');          // Desliza el panel desde la derecha
    overlayMenu.classList.add('active');   // Muestra el fondo oscuro
    hamburgerBtn.classList.add('open');    // Anima las 3 líneas → X
    document.body.style.overflow = 'hidden'; // Bloquea el scroll del fondo
}
 
function cerrarDrawer() {
    drawer.classList.remove('open');       // Oculta el panel
    overlayMenu.classList.remove('active'); // Oculta el fondo oscuro
    hamburgerBtn.classList.remove('open'); // Regresa las líneas a hamburger
    document.body.style.overflow = '';     // Restaura el scroll
}
 
// ─── Eventos ──────────────────────────────────────────────────────────────────
 
// Abre al hacer clic en el botón hamburguesa
hamburgerBtn.addEventListener('click', abrirDrawer);
 
// Cierra con el botón ✕ dentro del drawer
drawerCerrar.addEventListener('click', cerrarDrawer);
 
// Cierra al hacer clic en el overlay oscuro (fuera del drawer)
overlayMenu.addEventListener('click', cerrarDrawer);

document.querySelectorAll('.drawer-item').forEach(function(item) {
    const href = item.getAttribute('href');
    if (href === paginaActual) {
        item.classList.add('active');
    } else {
        item.classList.remove('active');
    }
});
 
// Cierra al presionar la tecla Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') cerrarDrawer();
});

document.querySelectorAll('.drawer-item').forEach(function(item) {
    item.addEventListener('click', function() {
        // Pequeño delay para que el usuario vea el clic antes de navegar
        setTimeout(cerrarDrawer, 150);
    });
});

const dropdownWrapper = document.querySelector('.nav-dropdown-wrapper');
const dropdownBtn     = document.querySelector('.nav-dropdown-btn');

if (dropdownBtn) {
    // Abre/cierra al hacer clic en el botón
    dropdownBtn.addEventListener('click', function (e) {
        e.stopPropagation(); // Evita que el clic llegue al document
        const isOpen = dropdownWrapper.classList.toggle('is-open');
        dropdownBtn.setAttribute('aria-expanded', isOpen);
    });

    // Cierra al hacer clic en cualquier parte fuera del dropdown
    document.addEventListener('click', function () {
        dropdownWrapper.classList.remove('is-open');
        dropdownBtn.setAttribute('aria-expanded', 'false');
    });

    // Cierra si el usuario presiona Escape
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            dropdownWrapper.classList.remove('is-open');
            dropdownBtn.setAttribute('aria-expanded', 'false');
        }
    });
}
 
// ─── Manejo de resize: si se amplía la pantalla, cerrar el drawer ─────────────
window.addEventListener('resize', function() {
    if (window.innerWidth > 767) {
        cerrarDrawer();
    }
});