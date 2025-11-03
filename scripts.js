// Animaciones para elementos al hacer scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('animate-active');
        }
    });
};

// Transiciones suaves para modales
const modalTransitions = {
    show: (modal) => {
        modal.style.opacity = '0';
        modal.classList.remove('hidden');
        modal.style.transform = 'scale(0.95)';
        
        requestAnimationFrame(() => {
            modal.style.opacity = '1';
            modal.style.transform = 'scale(1)';
        });
    },
    
    hide: (modal) => {
        modal.style.opacity = '0';
        modal.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.style.transform = 'scale(1)';
        }, 300);
    }
};

// Animaciones para el carrito
const cartAnimations = {
    addItem: (item) => {
        item.classList.add('scale-110', 'bg-primary/10');
        setTimeout(() => {
            item.classList.remove('scale-110', 'bg-primary/10');
        }, 300);
    },
    
    removeItem: (item) => {
        item.style.height = item.offsetHeight + 'px';
        item.classList.add('slide-out-right');
        setTimeout(() => item.remove(), 300);
    }
};

// Animaciones para notificaciones toast
const createToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-up
        ${type === 'success' ? 'bg-green-500' : 'bg-red-500'} text-white`;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('animate-fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// Animaciones para botones
const buttonEffects = {
    init: () => {
        document.querySelectorAll('.hover-lift').forEach(button => {
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'translateY(-2px)';
                button.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translateY(0)';
                button.style.boxShadow = 'none';
            });
        });
    }
};

// Animaciones para imágenes
const imageEffects = {
    init: () => {
        document.querySelectorAll('.img-hover-zoom').forEach(img => {
            img.addEventListener('mouseenter', () => {
                img.style.transform = 'scale(1.05)';
            });
            
            img.addEventListener('mouseleave', () => {
                img.style.transform = 'scale(1)';
            });
        });
    }
};

// Inicializar todas las animaciones
document.addEventListener('DOMContentLoaded', () => {
    window.addEventListener('scroll', animateOnScroll);
    buttonEffects.init();
    imageEffects.init();
    animateOnScroll(); // Primera ejecución
});

// Agregar estilos CSS necesarios
const styles = `
    .animate-on-scroll {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    
    .animate-active {
        opacity: 1;
        transform: translateY(0);
    }
    
    .animate-slide-up {
        animation: slideUp 0.3s ease-out;
    }
    
    .animate-fade-out {
        animation: fadeOut 0.3s ease-out;
    }
    
    .slide-out-right {
        animation: slideOutRight 0.3s ease-out;
    }
    
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeOut {
        to {
            opacity: 0;
        }
    }
    
    @keyframes slideOutRight {
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
    
    .img-hover-zoom {
        transition: transform 0.3s ease-out;
    }
    
    .hover-lift {
        transition: transform 0.2s ease-out, box-shadow 0.2s ease-out;
    }
`;

// Agregar estilos al documento
const styleSheet = document.createElement('style');
styleSheet.textContent = styles;
document.head.appendChild(styleSheet);

// (agrega/actualiza estas secciones en scripts.js)

/////////////////////////////////////////
// 1) Extiende estilos para "flotar"   //
/////////////////////////////////////////
const floatingStyles = `
    /* Floating chars: entrada (reveal) + oscilación continua (float) */
    #heroTitle .char {
        display: inline-block;
        opacity: 0;
        transform-origin: center;
        /* reveal animation (one-shot) */
        animation-name: heroReveal;
        animation-duration: 0.68s;
        animation-timing-function: cubic-bezier(.2,.9,.2,1);
        animation-fill-mode: both;
        animation-delay: var(--delay, 0s);
    }

    /* Float animation (infinite, starts after reveal) */
    #heroTitle .char.float {
        /* duración y delay personalizados por variable */
        animation-name: floatY, none;
        animation-duration: var(--float-dur, 4s), 0s;
        animation-timing-function: ease-in-out, linear;
        animation-iteration-count: infinite, 1;
        animation-direction: alternate, normal;
        animation-delay: calc(0.7s + var(--delay, 0s)), 0s;
        will-change: transform, opacity;
    }

    @keyframes floatY {
        from {
            transform: translateY(0px) rotateX(0deg);
        }
        to {
            transform: translateY(var(--float-range, 8px)) rotateX(var(--float-tilt, 2deg));
        }
    }

    /* reveal keyframes (ya existía, se vuelve a declarar por seguridad) */
    @keyframes heroReveal {
        from {
            opacity: 0;
            transform: translateY(18px) rotateX(12deg) scale(0.98);
        }
        to {
            opacity: 1;
            transform: translateY(0) rotateX(0) scale(1);
        }
    }
`;

// Añadir floatingStyles al stylesheet ya existente (si existe variable styles)
(function appendFloatingStyles() {
    try {
        // Si ya creaste styleSheet en este archivo, simplemente añadir contenido
        let existing = document.querySelector('style[data-generated="scripts-js"]');
        if (!existing) {
            const sheet = document.createElement('style');
            sheet.setAttribute('data-generated', 'scripts-js');
            sheet.textContent = floatingStyles;
            document.head.appendChild(sheet);
        } else {
            existing.textContent += '\n' + floatingStyles;
        }
    } catch (e) {
        // silent fail
    }
})();

/////////////////////////////////////////
// 2) Inicializador: crea spans y aplica variables de "float" //
/////////////////////////////////////////
function initHeroTextFloatAnimation() {
    const title = document.getElementById('heroTitle');
    if (!title) return;
    if (title.dataset.split === '1') return; // ya inicializado
    title.dataset.split = '1';

    const text = title.textContent.trim();
    title.innerHTML = '';

    // parámetros para el efecto flotante
    const delayStep = 0.04; // reveal stagger
    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        const span = document.createElement('span');
        span.className = 'char';
        span.textContent = ch === ' ' ? '\u00A0' : ch;

        // reveal delay por carácter
        span.style.setProperty('--delay', `${(i * delayStep).toFixed(3)}s`);

        // float: duración aleatoria entre 3.5s y 6.5s
        const dur = (Math.random() * 3 + 3.5).toFixed(2) + 's';
        span.style.setProperty('--float-dur', dur);

        // rango vertical aleatorio (px) entre 6 y 14
        const range = (Math.random() * 8 + 6).toFixed(2) + 'px';
        span.style.setProperty('--float-range', `${range}`);

        // ligera oscilación 3D: tilt entre 0.5deg y 3deg (con signo aleatorio)
        const tilt = (Math.random() * 2.5 + 0.5).toFixed(2) + 'deg';
        span.style.setProperty('--float-tilt', (Math.random() > 0.5 ? '' : '-') + tilt);

        // añadir clase 'float' para iniciar la animación secundaria
        span.classList.add('float');

        title.appendChild(span);
    }

    // activar animación del subtítulo si existe
    const subtitle = document.getElementById('heroSubtitle');
    if (subtitle) {
        subtitle.style.opacity = '0';
        subtitle.style.transform = 'translateY(8px)';
        // revelar con pequeño delay
        setTimeout(() => {
            subtitle.style.transition = 'opacity 520ms cubic-bezier(.2,.9,.2,1), transform 520ms cubic-bezier(.2,.9,.2,1)';
            subtitle.style.opacity = '1';
            subtitle.style.transform = 'translateY(0)';
        }, 380);
    }

    // opcional: cuando la sección hero salga de viewport, ralentizar floats (mejora rendimiento)
    const heroSection = document.getElementById('hero');
    if (!heroSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const playing = entry.isIntersecting;
            // si no está en vista, aplicar una animación más lenta para ahorrar CPU
            const chars = title.querySelectorAll('.char.float');
            chars.forEach(span => {
                if (playing) {
                    // restaurar duración original (la variable ya está puesta)
                    span.style.animationPlayState = 'running';
                } else {
                    // ralentiza multiplicando la duración (suave)
                    span.style.animationPlayState = 'paused';
                    // reactivar con menor frecuencia para seguir efecto mínimo
                    setTimeout(() => { span.style.animationPlayState = 'running'; }, 1200);
                }
            });
        });
    }, { threshold: 0.05 });

    observer.observe(heroSection);
}

// Llamar desde DOMContentLoaded (añade si no existe)
document.addEventListener('DOMContentLoaded', () => {
    try { initHeroTextFloatAnimation(); } catch (e) { /* silent */ }
});