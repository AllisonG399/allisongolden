"use client";

import { m, useScroll, useTransform } from "framer-motion";

export default function Gradient() {
    const { scrollY } = useScroll();

    /*
     * Move the hero atmosphere completely above the viewport.
     *
     * 0px scroll:
     *      Hero gradient frames the top of the page.
     *
     * 700px scroll:
     *      Hero gradient has moved completely out of view.
     *
     * The residual gradients remain fixed underneath.
     */
    const heroY = useTransform(
        scrollY,
        [0, 700],
        ["0vh", "-120vh"]
    );

    return (
        <div
            aria-hidden="true"
            className="
                fixed
                inset-x-0
                top-0
                h-lvh
                z-[1]
                pointer-events-none
                overflow-hidden
            "
        >

            {/* =========================================================
                BASE ATMOSPHERE

                Very subtle green tint that remains throughout the site.
            ========================================================= */}

            <div
                className="
                    absolute
                    inset-0
                    bg-gradient-to-b
                    from-[#50665a]/10
                    via-[#66776d]/0
                    to-transparent
                "
            />

            {/* =========================================================
                RESIDUAL COLOR

                These stay after the hero gradient moves away.
            ========================================================= */}

            <div
                className="
                    absolute
                    inset-0
                    bg-[radial-gradient(ellipse_at_8%_35%,rgba(181,105,82,0.10),transparent_40%),radial-gradient(ellipse_at_92%_40%,rgba(105,139,115,0.12),transparent_43%)]
                "
            />

            {/* =========================================================
                HERO ATMOSPHERE

                Extremely soft and transparent.
                This is what frames the hero.
            ========================================================= */}

            <m.div
                style={{ y: heroY }}
                className="
                    absolute
                    -top-[10vh]
                    left-[-15%]
                    h-[85vh]
                    w-[130%]
                    rounded-b-[50%]
                    bg-gradient-to-b
                    from-[#83472e]/20
                    via-[#52665a]/10
                    via-[55%]
                    to-transparent
                    blur-[15px]
                "
            />

            {/* =========================================================
                LEFT TERRACOTTA ATMOSPHERE

                Very subtle warm contrast.
            ========================================================= */}

            <m.div
                style={{ y: heroY }}
                className="
                    absolute
                    -left-[20vw]
                    top-[5vh]
                    h-[35vw]
                    w-[35vw]
                    max-h-[520px]
                    max-w-[520px]
                    min-h-[280px]
                    min-w-[280px]
                    rounded-full
                    bg-[#b56952]/10
                    blur-[100px]
                "
            />

            {/* =========================================================
                RIGHT SAGE ATMOSPHERE
            ========================================================= */}

            <m.div
                style={{ y: heroY }}
                className="
                    absolute
                    -right-[18vw]
                    top-[15vh]
                    h-[32vw]
                    w-[32vw]
                    max-h-[520px]
                    max-w-[520px]
                    min-h-[280px]
                    min-w-[280px]
                    rounded-full
                    bg-[#769680]/10
                    blur-[100px]
                "
            />

            {/* =========================================================
                SMALL WARM EDGE GLOW
            ========================================================= */}

            <m.div
                style={{ y: heroY }}
                className="
                    absolute
                    -right-[10vw]
                    top-[0vh]
                    h-[20vw]
                    w-[20vw]
                    max-h-[320px]
                    max-w-[320px]
                    min-h-[180px]
                    min-w-[180px]
                    rounded-full
                    bg-[#c27b63]/8
                    blur-[90px]
                "
            />

            {/* =========================================================
                BOTTOM BLENDING

                Keeps everything gradually fading into the page.
            ========================================================= */}

            <div
                className="
                    absolute
                    inset-x-0
                    bottom-0
                    h-[40vh]
                    bg-gradient-to-t
                    from-background/75
                    via-background/20
                    to-transparent
                "
            />

        </div>
    );
}


