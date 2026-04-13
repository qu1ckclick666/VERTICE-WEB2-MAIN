document.addEventListener('DOMContentLoaded', () => {

    function easeInOutExpo(t, b, c, d) {
        if (t === 0) return b;
        if (t === d) return b + c;
        if ((t /= d / 2) < 1) return c / 2 * Math.pow(2, 10 * (t - 1)) + b;
        return c / 2 * (-Math.pow(2, -10 * --t) + 2) + b;
    }


    function customSmoothScroll(targetElement, duration = 1200) {
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY;
        const startPosition = window.scrollY;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            

            const run = easeInOutExpo(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            } else {
                window.scrollTo(0, targetPosition); 
            }
        }
        
        requestAnimationFrame(animation);
    }


    document.querySelectorAll('a[href*="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {

            const currentUrl = window.location.pathname;
            const linkUrl = new URL(this.href, window.location.href).pathname;
            

            if (currentUrl === linkUrl || currentUrl.endsWith(linkUrl) || linkUrl.endsWith(currentUrl)) {
                const targetId = this.hash;
                
                if (targetId && targetId !== '#') {
                    const targetElement = document.querySelector(targetId);
                    
                    if (targetElement) {
                        e.preventDefault(); 
                        

                        customSmoothScroll(targetElement, 1400);
                        

                        history.pushState(null, null, targetId);
                    }
                }
            }
        });
    });


    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.getElementById('navbarNav');
    
    if (navbarToggler && navbarCollapse) {
        document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
            link.addEventListener('click', () => {

                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click(); 
                }
            });
        });
    }
});
