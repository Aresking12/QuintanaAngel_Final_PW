let userData = {};

// Manejo del formulario de bienvenida
document.getElementById('welcomeForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const edad = parseInt(document.getElementById('edad').value);
    
    userData = { nombre, apellido, edad };
    
    // Determinar si es mayor o menor
    let mensajeEdad = edad >= 20 ? 'Mayor de edad' : 'Menor de edad';
    
    // Mostrar mensaje de bienvenida
    const welcomeMsg = document.getElementById('welcomeMessage');
    welcomeMsg.innerHTML = `
        ¡Hola ${nombre} ${apellido}! 👋<br>
        Edad: ${edad} años - ${mensajeEdad}
    `;
    welcomeMsg.classList.remove('hidden');
    
    // Ocultar modal
    document.getElementById('welcomeModal').classList.add('hidden');
});

// Toggle botones desplegables
function toggleFeature(button) {
    const featureItem = button.parentElement;
    const wasActive = featureItem.classList.contains('active');
    
    // Cerrar todos los dropdowns
    document.querySelectorAll('.feature-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Abrir el clickeado si no estaba activo
    if (!wasActive) {
        featureItem.classList.add('active');
    }
}

// Cerrar dropdown al hacer clic en un enlace
document.querySelectorAll('.feature-dropdown a').forEach(link => {
    link.addEventListener('click', function(e) {
        const featureItem = link.closest('.feature-item');
        
        // Solo prevenir el comportamiento por defecto si el href empieza con #
        if (link.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            if (featureItem) {
                featureItem.classList.remove('active');
            }
        } else {
            // Si es un enlace a otra página (.html), permitir la navegación normal
            if (featureItem) {
                featureItem.classList.remove('active');
            }
        }
    });
});

// Cerrar dropdown al hacer clic fuera
document.addEventListener('click', function(e) {
    if (!e.target.closest('.feature-item')) {
        document.querySelectorAll('.feature-item').forEach(item => {
            item.classList.remove('active');
        });
    }
});