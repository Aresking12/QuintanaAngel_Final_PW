// Variables globales
const likedItems = {};

// Menú desplegable móvil
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });

        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target);
            const isClickOnToggle = menuToggle.contains(event.target);

            if (!isClickInsideNav && !isClickOnToggle && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    }

    // Inicializar funcionalidad de likes
    initializeLikes();
});

// Funcionalidad de likes
function initializeLikes() {
    const likeButtons = document.querySelectorAll('.like-btn');

    likeButtons.forEach(button => {
        const itemId = button.getAttribute('data-id');
        
        // Cargar estado guardado
        if (likedItems[itemId]) {
            button.classList.add('liked');
            const heartIcon = button.querySelector('.heart-icon');
            if (heartIcon) {
                heartIcon.textContent = '♥';
            }
        }

        button.addEventListener('click', function(e) {
            e.preventDefault();
            toggleLike(this);
        });
    });
}

function toggleLike(button) {
    const itemId = button.getAttribute('data-id');
    const heartIcon = button.querySelector('.heart-icon');
    const likeCount = button.querySelector('.like-count');
    
    if (!heartIcon || !likeCount) return;

    let currentCount = parseInt(likeCount.textContent.replace('K', '000').replace('.', ''));
    
    if (button.classList.contains('liked')) {
        // Quitar like
        button.classList.remove('liked');
        heartIcon.textContent = '♡';
        currentCount--;
        likedItems[itemId] = false;
        
        // Animación
        button.style.transform = 'scale(0.9)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
    } else {
        // Dar like
        button.classList.add('liked');
        heartIcon.textContent = '♥';
        currentCount++;
        likedItems[itemId] = true;
        
        // Animación
        button.style.transform = 'scale(1.2)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 200);
        
        // Crear corazones flotantes
        createFloatingHearts(button);
    }
    
    // Actualizar contador
    if (currentCount >= 1000) {
        const thousands = (currentCount / 1000).toFixed(1);
        likeCount.textContent = thousands + 'K';
    } else {
        likeCount.textContent = currentCount;
    }
}

// Crear efecto de corazones flotantes
function createFloatingHearts(button) {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const heart = document.createElement('span');
            heart.textContent = '♥';
            heart.style.position = 'absolute';
            heart.style.color = '#e0245e';
            heart.style.fontSize = '1.5rem';
            heart.style.pointerEvents = 'none';
            heart.style.animation = 'float-up 1s ease-out forwards';
            heart.style.left = (button.offsetLeft + Math.random() * 50) + 'px';
            heart.style.top = button.offsetTop + 'px';
            
            button.parentElement.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 1000);
        }, i * 100);
    }
}

// Agregar estilos de animación
const style = document.createElement('style');
style.textContent = `
    @keyframes float-up {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) scale(0.5);
        }
    }
    
    .like-btn {
        position: relative;
        transition: transform 0.2s ease;
    }
`;
document.head.appendChild(style);

// Funcionalidad adicional para botones de responder y compartir
document.addEventListener('DOMContentLoaded', function() {
    const replyButtons = document.querySelectorAll('.reply-btn');
    const shareButtons = document.querySelectorAll('.share-btn');
    
    replyButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Función de respuesta en desarrollo');
        });
    });
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Función para compartir en desarrollo');
        });
    });
});

// Responsive: ajustar altura del menú móvil
window.addEventListener('resize', function() {
    const navMenu = document.getElementById('navMenu');
    if (navMenu && window.innerWidth > 768) {
        navMenu.classList.remove('active');
        const menuToggle = document.getElementById('menuToggle');
        if (menuToggle) {
            menuToggle.classList.remove('active');
        }
    }
});