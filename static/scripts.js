document.addEventListener('DOMContentLoaded', function () {
    const traits = [
        { badge: "01 / 04", title: "Velocity", desc: "Optimized for swift execution and rapid deployment cycles." },
        { badge: "02 / 04", title: "Precision", desc: "Meticulous attention to layout accuracy and code clarity." },
        { badge: "03 / 04", title: "Resilience", desc: "Robust architecture built to handle scale seamlessly under heavy load." },
        { badge: "04 / 04", title: "Adaptability", desc: "Flexible frameworks tailored dynamically to evolving design needs." }
    ];

    const banner = document.getElementById('traitBanner');
    const cardEl = document.getElementById('singleTraitCard');
    const badgeEl = document.getElementById('traitBadge');
    const titleEl = document.getElementById('traitTitle');
    const descEl = document.getElementById('traitDesc');

    if (!banner || !titleEl) return;

    let activeIndex = -1;

    function updateSingleTraitOnScroll() {
        const rect = banner.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Total scrollable distance of the runway (350vh minus 1 viewport height)
        const totalDistance = rect.height - windowHeight;
        if (totalDistance <= 0) return;

        // How far the user has scrolled into the banner runway
        const scrolled = -rect.top;
        let progress = scrolled / totalDistance;
        progress = Math.max(0, Math.min(1, progress));

        // Maps progress strictly across the 4 items
        const index = Math.min(
            Math.floor(progress * traits.length),
            traits.length - 1
        );

        if (index !== activeIndex) {
            activeIndex = index;

            // Trigger side-slide fade out animation
            cardEl.classList.add('slide-out');

            setTimeout(() => {
                // Update text content
                badgeEl.textContent = traits[activeIndex].badge;
                titleEl.textContent = traits[activeIndex].title;
                descEl.textContent = traits[activeIndex].desc;

                // Slide in from the opposite side
                cardEl.classList.remove('slide-out');
                cardEl.classList.add('slide-in');

                setTimeout(() => {
                    cardEl.classList.remove('slide-in');
                }, 50);
            }, 180);
        }
    }

    let ticking = false;
    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                updateSingleTraitOnScroll();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    updateSingleTraitOnScroll();
});