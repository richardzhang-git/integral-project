(() => {
    "use strict";

    const THEME_RGB = {
        light: [235, 234, 232],       // #EBEAE8
        lavender: [215, 214, 230],    // #D7D6E6
        plum: [84, 39, 66]            // #542742
    };

    const traitBanner = document.getElementById("traitBanner");
    const traitThemeBg = document.getElementById("traitThemeBg");
    const featureMedia = document.querySelector(".sticky-feature-media");
    const traitFadeMask = document.getElementById("traitFadeMask");
    const traitGlowLayer = document.getElementById("traitGlowLayer");
    const glowOrbs = Array.from(document.querySelectorAll(".trait-glow-orb"));
    const traitStack = document.getElementById("traitStack");
    const traitCards = Array.from(document.querySelectorAll(".trait-stack-card"));

    let activeTraitIndex = -1;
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

    function setActiveTrait(index) {
        const boundedIndex = Math.max(0, Math.min(traitCards.length - 1, index));
        if (boundedIndex === activeTraitIndex) return;
        activeTraitIndex = boundedIndex;

        traitCards.forEach((card, i) => {
            const distance = Math.abs(i - boundedIndex);
            card.classList.toggle("is-active", distance === 0);
            card.classList.toggle("is-neighbor", distance === 1);
        });
    }

    function updateIndividualOrbs(viewportHeight) {
        if (!glowOrbs.length) return;

        // Starts fading in when orb top enters bottom 15% of viewport,
        // reaches 1.0 by the time orb top rises to 55% down the viewport
        const enterStart = viewportHeight * 1.15;
        const enterEnd = viewportHeight * 0.55;
        const span = Math.max(1, enterStart - enterEnd);

        glowOrbs.forEach((orb) => {
            const rect = orb.getBoundingClientRect();
            const orbProgress = clamp01((enterStart - rect.top) / span);
            orb.style.setProperty("--orb-progress", orbProgress.toFixed(3));
        });
    }

    function updateTraitThemeBlend() {
        if (!traitBanner) return;

        const rect = traitBanner.getBoundingClientRect();
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
        const scrollableDistance = Math.max(1, rect.height - viewportHeight);

        // Progress from 0 at top of #traitBanner to 1 at bottom of sticky range
        const progress = clamp01(-rect.top / scrollableDistance);

        // Blend from light (#EBEAE8) across first 25% of scroll into lavender-tint (#D7D6E6)
        const blendT = clamp01(progress / 0.25);
        const blendedRgb = lerpRgb(THEME_RGB.light, THEME_RGB.lavender, blendT);
        const bgCss = `rgb(${blendedRgb[0]}, ${blendedRgb[1]}, ${blendedRgb[2]})`;
        const fadeMidCss = `rgba(${blendedRgb[0]}, ${blendedRgb[1]}, ${blendedRgb[2]}, 0.72)`;
        const tintRgbCss = `${blendedRgb[0]}, ${blendedRgb[1]}, ${blendedRgb[2]}`;

        if (traitThemeBg) {
            traitThemeBg.style.background = bgCss;
        }
        if (featureMedia) {
            featureMedia.style.setProperty("--feature-tint", tintRgbCss);
        }
        if (traitFadeMask) {
            traitFadeMask.style.setProperty("--banner-bg", bgCss);
            traitFadeMask.style.setProperty("--fade-mid", fadeMidCss);
        }
        if (traitGlowLayer) {
            const glowProgress = clamp01(progress / 0.85);
            traitGlowLayer.style.setProperty("--glow-progress", glowProgress.toFixed(3));
        }

        updateIndividualOrbs(viewportHeight);

        if (traitStack) {
            // Gently drift the 4-card stack slightly upward as user scrolls (from +28px to -44px)
            const shiftY = lerp(28, -44, progress);
            traitStack.style.setProperty("--stack-shift", `${shiftY.toFixed(1)}px`);
        }

        if (traitCards.length) {
            const traitIndex = Math.min(
                traitCards.length - 1,
                Math.floor(progress * traitCards.length)
            );
            setActiveTrait(traitIndex);
        }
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
        setActiveTrait(0);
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