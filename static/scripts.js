(() => {
    "use strict";

    const TRAITS = [
        {
            badge: "01 / 04",
            title: "Leverage AI Tools",
            desc: "Use responsible AI tools to support academic excellence and student-led projects.",
            icon: "static/ai-tools.svg"
        },
        {
            badge: "02 / 04",
            title: "Expand Network",
            desc: "Connect with peers, mentors, and professionals.",
            icon: "static/expand-network.svg"
        },
        {
            badge: "03 / 04",
            title: "Build Communities",
            desc: "Strengthen the university community through belonging.",
            icon: "static/community-building.svg"
        },
        {
            badge: "04 / 04",
            title: "Advance Research",
            desc: "Drive academic excellence with ethical innovation.",
            icon: "static/research.svg"
        }
    ];

    const THEME_RGB = {
        light: [235, 234, 232],       // #EBEAE8
        lavender: [215, 214, 230],    // #D7D6E6
        plum: [84, 39, 66]            // #542742
    };

    const traitBanner = document.getElementById("traitBanner");
    const traitThemeBg = document.getElementById("traitThemeBg");
    const traitFadeMask = document.getElementById("traitFadeMask");
    const singleTraitCard = document.getElementById("singleTraitCard");
    const traitBadge = document.getElementById("traitBadge");
    const traitTitle = document.getElementById("traitTitle");
    const traitDesc = document.getElementById("traitDesc");
    const traitIcon = document.getElementById("traitIcon");

    let activeTraitIndex = -1;
    let swapTimeoutId = null;
    let rafId = null;

    function clamp01(value) {
        return Math.max(0, Math.min(1, value));
    }

    function lerp(start, end, t) {
        return start + (end - start) * t;
    }

    function lerpRgb(rgbA, rgbB, t) {
        return [
            Math.round(lerp(rgbA[0], rgbB[0], t)),
            Math.round(lerp(rgbA[1], rgbB[1], t)),
            Math.round(lerp(rgbA[2], rgbB[2], t))
        ];
    }

    function renderTraitContent(index) {
        const trait = TRAITS[index];
        if (!trait) return;

        if (traitBadge) traitBadge.textContent = trait.badge;
        if (traitTitle) traitTitle.textContent = trait.title;
        if (traitDesc) traitDesc.textContent = trait.desc;
        if (traitIcon) {
            traitIcon.src = trait.icon;
            traitIcon.alt = `${trait.title} icon`;
        }
    }

    function setTraitIndex(nextIndex, direction = "down") {
        const boundedIndex = Math.max(0, Math.min(TRAITS.length - 1, nextIndex));
        if (boundedIndex === activeTraitIndex) return;

        const prevIndex = activeTraitIndex;
        activeTraitIndex = boundedIndex;

        if (!singleTraitCard || prevIndex === -1) {
            renderTraitContent(boundedIndex);
            return;
        }

        if (swapTimeoutId) {
            window.clearTimeout(swapTimeoutId);
            swapTimeoutId = null;
        }

        const outClass = direction === "up" ? "slide-out-down" : "slide-out-up";
        const inClass = direction === "up" ? "slide-in-from-top" : "slide-in-from-bottom";

        singleTraitCard.classList.remove(
            "slide-out-up",
            "slide-out-down",
            "slide-in-from-top",
            "slide-in-from-bottom"
        );
        singleTraitCard.classList.add(outClass);

        swapTimeoutId = window.setTimeout(() => {
            renderTraitContent(boundedIndex);
            singleTraitCard.classList.remove(outClass);
            singleTraitCard.classList.add(inClass);

            // Force reflow before settling into resting state
            void singleTraitCard.offsetWidth;

            singleTraitCard.classList.remove(inClass);
            swapTimeoutId = null;
        }, 120);
    }

    function updateTraitThemeBlend() {
        if (!traitBanner) return;

        const rect = traitBanner.getBoundingClientRect();
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        const scrollableDistance = Math.max(1, rect.height - viewportHeight);

        // Progress from 0 as top of #traitBanner reaches top of viewport to 1 at bottom of sticky range
        const progress = clamp01(-rect.top / scrollableDistance);

        // Blend from light (#EBEAE8) across first 25% of scroll into lavender-tint (#D7D6E6)
        const blendT = clamp01(progress / 0.25);
        const blendedRgb = lerpRgb(THEME_RGB.light, THEME_RGB.lavender, blendT);
        const bgCss = `rgb(${blendedRgb[0]}, ${blendedRgb[1]}, ${blendedRgb[2]})`;
        const fadeMidCss = `rgba(${blendedRgb[0]}, ${blendedRgb[1]}, ${blendedRgb[2]}, 0.72)`;

        if (traitThemeBg) {
            traitThemeBg.style.background = bgCss;
        }
        if (traitFadeMask) {
            traitFadeMask.style.setProperty("--banner-bg", bgCss);
            traitFadeMask.style.setProperty("--fade-mid", fadeMidCss);
        }

        // Map scroll progress into 4 trait slides
        const traitIndex = Math.min(
            TRAITS.length - 1,
            Math.floor(progress * TRAITS.length)
        );
        const direction = traitIndex < activeTraitIndex ? "up" : "down";
        setTraitIndex(traitIndex, direction);
    }

    function lockVisibleScrollElements() {
        const elements = document.querySelectorAll(".scroll-reveal, .scroll-left, .scroll-right");
        if (!elements.length) return;

        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

        elements.forEach((el) => {
            if (el.classList.contains("animation-locked")) return;
            const rect = el.getBoundingClientRect();
            if (rect.top < viewportHeight * 0.92 && rect.bottom > 0) {
                el.classList.add("animation-locked");
            }
        });
    }

    function onScrollOrResize() {
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
            updateTraitThemeBlend();
            lockVisibleScrollElements();
            rafId = null;
        });
    }

    function init() {
        renderTraitContent(0);
        activeTraitIndex = 0;
        updateTraitThemeBlend();
        lockVisibleScrollElements();

        window.addEventListener("scroll", onScrollOrResize, { passive: true });
        window.addEventListener("resize", onScrollOrResize, { passive: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }
})();