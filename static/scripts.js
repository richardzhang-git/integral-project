document.addEventListener('DOMContentLoaded', function () {
    const traits = [
        { badge: "01 / 04", title: "Leverage AI Tools", desc: "Go beyond the hype. Apply ethical, practical AI to streamline your workflow and tackle complex academic challenges." },
        { badge: "02 / 04", title: "Expand Your Network", desc: "Connect with peers, mentors, and industry leaders across universities who share your drive for responsible innovation." },
        { badge: "03 / 04", title: "Build Communities", desc: "Collaborate on student-led initiatives that foster belonging and turn shared ideas into lasting campus impact." },
        { badge: "04 / 04", title: "Advance Research", desc: "Accelerate discovery by combining human curiosity with responsible AI to elevate the quality and reach of your work." }
    ];

    const banner = document.getElementById('traitBanner');
    const cardEl = document.getElementById('singleTraitCard');
    const badgeEl = document.getElementById('traitBadge');
    const titleEl = document.getElementById('traitTitle');
    const descEl = document.getElementById('traitDesc');
    const themeBgEl = document.getElementById('traitThemeBg');
    const fadeMaskEl = document.getElementById('traitFadeMask');

    if (!banner || !titleEl) return;

    function lerp(start, end, t) {
        return Math.round(start + (end - start) * t);
    }

    function updateTraitThemeBlend(progress) {
        if (!themeBgEl || !fadeMaskEl) return;

        // First 1/4 (0.0 -> 0.25) transitions from light (#EBEAE8) to lavender-tint (#D7D6E6)
        const blendT = Math.max(0, Math.min(1, progress / 0.25));

        const r = lerp(235, 215, blendT);
        const g = lerp(234, 214, blendT);
        const b = lerp(232, 230, blendT);

        const solidColor = `rgb(${r}, ${g}, ${b})`;
        const midColor = `rgba(${r}, ${g}, ${b}, 0.72)`;

        themeBgEl.style.background = solidColor;
        fadeMaskEl.style.setProperty('--banner-bg', solidColor);
        fadeMaskEl.style.setProperty('--fade-mid', midColor);
    }

    let activeIndex = -1;
    let lastScrollTop = window.pageYOffset || document.documentElement.scrollTop;

    function updateSingleTraitOnScroll() {
        const currentScrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const isScrollingDown = currentScrollTop > lastScrollTop;
        lastScrollTop = currentScrollTop <= 0 ? 0 : currentScrollTop;

        const rect = banner.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        const totalDistance = rect.height - windowHeight;
        if (totalDistance <= 0) return;

        const scrolled = -rect.top;
        let progress = scrolled / totalDistance;
        progress = Math.max(0, Math.min(1, progress));

        updateTraitThemeBlend(progress);

        const index = Math.min(
            Math.floor(progress * traits.length),
            traits.length - 1
        );

        if (index !== activeIndex) {
            activeIndex = index;

            // Choose exit class based on scroll direction
            const slideOutClass = isScrollingDown ? 'slide-out-up' : 'slide-out-down';
            // Choose entry class based on scroll direction
            const slideInClass = isScrollingDown ? 'slide-in-from-bottom' : 'slide-in-from-top';

            cardEl.classList.add(slideOutClass);

            setTimeout(() => {
                badgeEl.textContent = traits[activeIndex].badge;
                titleEl.textContent = traits[activeIndex].title;
                descEl.textContent = traits[activeIndex].desc;

                cardEl.classList.remove(slideOutClass);
                cardEl.classList.add(slideInClass);

                setTimeout(() => {
                    cardEl.classList.remove(slideInClass);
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

document.addEventListener('DOMContentLoaded', function () {
    // Feature Matrix Data Payload
    const matrixData = [
        {
            badge: "Active Node: 01",
            icon: "fa-microchip",
            title: "Neural Core Sync",
            desc: "Autonomous load balancing algorithms distribute data compute cycles dynamically across high-availability clusters.",
            status: "System Operational",
            metricVal: "99.4%",
            statNum: "14.2 GB/s"
        },
        {
            badge: "Active Node: 02",
            icon: "fa-shield-halved",
            title: "Zero-Trust Shield",
            desc: "End-to-end hardware-level encryption safeguards telemetry across edge points without performance throttling.",
            status: "Shield Encrypted",
            metricVal: "100%",
            statNum: "0 Violations"
        },
        {
            badge: "Active Node: 03",
            icon: "fa-bolt",
            title: "Edge Sync Gateway",
            desc: "Low-latency regional routing delivers real-time asset hydration to clients worldwide instantly.",
            status: "Ultra-Low Latency",
            metricVal: "97.8%",
            statNum: "1.4 ms Ping"
        }
    ];

    const pillBtns = document.querySelectorAll('.matrix-pill-btn');
    const badgeEl = document.getElementById('matrixBadge');
    const iconEl = document.getElementById('matrixIcon');
    const titleEl = document.getElementById('matrixTitle');
    const descEl = document.getElementById('matrixDesc');
    const statusEl = document.getElementById('matrixStatus');
    const metricValEl = document.getElementById('matrixMetricVal');
    const barEl = document.getElementById('matrixBar');
    const statNumEl = document.getElementById('matrixStatNum');
    const mainCard = document.querySelector('.floating-main-card');

    if (pillBtns.length && mainCard) {
        pillBtns.forEach((btn, idx) => {
            btn.addEventListener('click', function () {
                pillBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                // Smooth fade/slide transition out
                mainCard.style.opacity = '0';
                mainCard.style.transform = 'translateY(15px)';

                setTimeout(() => {
                    const data = matrixData[idx];
                    badgeEl.textContent = data.badge;
                    iconEl.className = `fa-solid ${data.icon}`;
                    titleEl.textContent = data.title;
                    descEl.textContent = data.desc;
                    statusEl.textContent = data.status;
                    metricValEl.textContent = data.metricVal;
                    barEl.style.width = data.metricVal;
                    statNumEl.textContent = data.statNum;

                    // Smooth fade/slide transition in
                    mainCard.style.opacity = '1';
                    mainCard.style.transform = 'translateY(0)';
                }, 200);
            });
        });
    }
});