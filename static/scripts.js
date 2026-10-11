window.addEventListener('DOMContentLoaded', () => {

    window.addEventListener('scroll', () => {
        const elements = document.querySelectorAll('.scroll-reveal:not(.animation-locked)');
        const viewportHeight = window.innerHeight;
        const hitPageBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 10);

        elements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const animationEndLine = viewportHeight * 0.6;
            if (rect.top <= animationEndLine || (hitPageBottom && rect.top < viewportHeight)) {
                console.log("🔒 Target successfully locked:", element);
                element.classList.add('animation-locked');
            }
        });
    }, { passive: true });
});