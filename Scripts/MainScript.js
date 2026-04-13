document.addEventListener('DOMContentLoaded', () => {

    // Función de Easing Math para un scroll tipo "Cinemático" o "Premium"
    // easeInOutExpo - Acelera y desacelera drásticamente de forma elegante
    function easeInOutExpo(t, b, c, d) {
        if (t === 0) return b;
        if (t === d) return b + c;
        if ((t /= d / 2) < 1) return c / 2 * Math.pow(2, 10 * (t - 1)) + b;
        return c / 2 * (-Math.pow(2, -10 * --t) + 2) + b;
    }

    // Motor de animación de scroll con custom duration
    function customSmoothScroll(targetElement, duration = 1200) {
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY;
        const startPosition = window.scrollY;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            
            // Aplicar la progresión matemática
            const run = easeInOutExpo(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            } else {
                window.scrollTo(0, targetPosition); // Asegurar exactitud al final
            }
        }
        
        requestAnimationFrame(animation);
    }

    // Interceptar clics en enlaces que contengan un hash para navegacion cinemática
    document.querySelectorAll('a[href*="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Validar que el link sea hacia la misma página actual
            const currentUrl = window.location.pathname;
            const linkUrl = new URL(this.href, window.location.href).pathname;
            
            // Si el enlace apunta a un fragmento dentro de la misma página
            if (currentUrl === linkUrl || currentUrl.endsWith(linkUrl) || linkUrl.endsWith(currentUrl)) {
                const targetId = this.hash;
                
                if (targetId && targetId !== '#') {
                    const targetElement = document.querySelector(targetId);
                    
                    if (targetElement) {
                        e.preventDefault(); // Prevenir comportamiento y salto por defecto
                        
                        // Scroll estético cinemático de 1.4 segundos de duración
                        customSmoothScroll(targetElement, 1400);
                        
                        // Opcional: Actualizar la URL de forma silenciosa
                        history.pushState(null, null, targetId);
                    }
                }
            }
        });
    });

    // Cierra automáticamente el menú responsive en móviles al elegir una opción
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.getElementById('navbarNav');
    
    if (navbarToggler && navbarCollapse) {
        document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
            link.addEventListener('click', () => {
                // Verificar si el menú está desplegado
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click(); // Desencadena el cierre
                }
            });
        });
    }
});
