"use client";

import { useEffect, useRef } from "react";

const SECTION_COLORS = {
    hero: "#743014",
    expertise: "#b5b18f",
    projects: "#4c4c34",
    education: "#dcc9b0",
    resume: "#442d1c",
    contact: "#743014",
};

const DEFAULT_COLOR = "#743014";

/*
|--------------------------------------------------------------------------
| DOT FIELD
|--------------------------------------------------------------------------
*/

const DOT_SPACING = 8;
const DOT_RADIUS = 2.2;

const ACTIVE_DENSITY = 0.018;

const FLUTTER_INTERVAL = 180;
const FADE_SPEED = 0.020;

// How many clusters exist at once.
const CLUSTER_DENSITY = 0.018;

// Approximate radius of each cluster in dots.
const CLUSTER_RADIUS = 5;

// How strongly neighboring dots are activated.
const CLUSTER_STRENGTH = 0.18;

/*
|--------------------------------------------------------------------------
| MOUSE TRAIL
|--------------------------------------------------------------------------
*/

/*
 * How wide the mouse's influence is.
 *
 * This is measured in dots.
 *
 * 5 × 7px = ~35px radius
 */
const TRAIL_RADIUS = 3;


/*
 * How much activation is deposited
 * into dots when the mouse passes.
 */
const TRAIL_STRENGTH = 1;


/*
 * How quickly mouse activation disappears.
 *
 * Larger = longer trail.
 */
const TRAIL_FADE_SPEED = 0.01;


/*
 * How large activated dots become.
 */
const TRAIL_SCALE = 0.9;


/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function DotField() {

    const canvasRef = useRef(null);

    const dotsRef = useRef([]);

    const dimensionsRef = useRef({
        width: 0,
        height: 0,
        columns: 0,
        rows: 0,
    });


    /*
     * The mouse itself is only used to
     * deposit energy into the field.
     */
    const mouseRef = useRef({
        x: 0,
        y: 0,
        active: false,
    });


    const currentSectionRef =
        useRef("hero");


    const animationFrameRef =
        useRef(null);


    const flutterTimerRef =
        useRef(null);


    const reducedMotionRef =
        useRef(false);


    const desktopRef =
        useRef(false);


    /*
    |--------------------------------------------------------------------------
    | EFFECT
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        const canvas =
            canvasRef.current;

        if (!canvas) return;


        const ctx =
            canvas.getContext("2d");

        if (!ctx) return;


        /*
        |--------------------------------------------------------------------------
        | MEDIA QUERIES
        |--------------------------------------------------------------------------
        */

        const reducedMotionQuery =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            );


        const desktopQuery =
            window.matchMedia(
                "(min-width: 768px)"
            );


        reducedMotionRef.current =
            reducedMotionQuery.matches;


        desktopRef.current =
            desktopQuery.matches;


        const handleReducedMotionChange =
            (event) => {

                reducedMotionRef.current =
                    event.matches;
            };


        const handleDesktopChange =
            (event) => {

                desktopRef.current =
                    event.matches;


                if (!event.matches) {

                    mouseRef.current.active =
                        false;
                }
            };


        reducedMotionQuery.addEventListener(
            "change",
            handleReducedMotionChange
        );


        desktopQuery.addEventListener(
            "change",
            handleDesktopChange
        );


        /*
        |--------------------------------------------------------------------------
        | CREATE DOTS
        |--------------------------------------------------------------------------
        */

        const createDots = () => {

            const {
                columns,
                rows,
            } = dimensionsRef.current;


            const dots = [];


            for (
                let row = 0;
                row < rows;
                row++
            ) {

                for (
                    let column = 0;
                    column < columns;
                    column++
                ) {

                    dots.push({

                        /*
                         * Fixed location.
                         */
                        x:
                            column *
                            DOT_SPACING,

                        y:
                            row *
                            DOT_SPACING,


                        /*
                         * Normal animation.
                         */

                        opacity: 0,

                        targetOpacity: 0,


                        /*
                         * Mouse trail.
                         *
                         * This is independent of
                         * the normal opacity.
                         */

                        trail: 0,


                        /*
                         * Randomness.
                         */

                        random:
                            Math.random(),

                    });
                }
            }


            dotsRef.current =
                dots;


            initializePattern();
        };


        /*
        |--------------------------------------------------------------------------
        | INITIAL AMBIENT PATTERN
        |--------------------------------------------------------------------------
        */

        const initializePattern = () => {

            const dots =
                dotsRef.current;


            for (const dot of dots) {

                if (
                    Math.random() <
                    ACTIVE_DENSITY
                ) {

                    dot.targetOpacity =
                        0.07 +
                        Math.random() *
                            0.13;

                } else {

                    dot.targetOpacity =
                        0;
                }
            }
        };


        /*
        |--------------------------------------------------------------------------
        | NORMAL DOT FLUTTER
        |--------------------------------------------------------------------------
        */

        const flutterDots = () => {

            const dots =
                dotsRef.current;


            for (const dot of dots) {

                /*
                 * Only a small percentage of
                 * dots make a decision each cycle.
                 */

                if (
                    Math.random() >
                    0.035
                ) {

                    continue;
                }


                const shouldAppear =
                    Math.random() <
                    ACTIVE_DENSITY;


                if (shouldAppear) {

                    dot.targetOpacity =
                        0.07 +
                        Math.random() *
                            0.13;

                } else {

                    dot.targetOpacity =
                        0;
                }
            }
        };


        /*
        |--------------------------------------------------------------------------
        | DEPOSIT TRAIL
        |--------------------------------------------------------------------------
        */

        const depositTrail = () => {

            if (
                !desktopRef.current ||
                !mouseRef.current.active
            ) {

                return;
            }


            const {
                columns,
                rows,
            } = dimensionsRef.current;


            /*
             * Convert mouse location
             * into grid coordinates.
             */

            const centerColumn =
                Math.round(
                    mouseRef.current.x /
                        DOT_SPACING
                );


            const centerRow =
                Math.round(
                    mouseRef.current.y /
                        DOT_SPACING
                );


            const dots =
                dotsRef.current;


            /*
             * Affect a small circular
             * area around the cursor.
             */

            for (
                let rowOffset =
                    -TRAIL_RADIUS;

                rowOffset <=
                    TRAIL_RADIUS;

                rowOffset++
            ) {

                for (
                    let columnOffset =
                        -TRAIL_RADIUS;

                    columnOffset <=
                        TRAIL_RADIUS;

                    columnOffset++
                ) {

                    const distance =
                        Math.sqrt(

                            columnOffset *
                                columnOffset +

                            rowOffset *
                                rowOffset

                        );


                    if (
                        distance >
                        TRAIL_RADIUS
                    ) {

                        continue;
                    }


                    const column =
                        centerColumn +
                        columnOffset;


                    const row =
                        centerRow +
                        rowOffset;


                    if (
                        column < 0 ||
                        column >= columns ||
                        row < 0 ||
                        row >= rows
                    ) {

                        continue;
                    }


                    const index =
                        row * columns +
                        column;


                    const dot =
                        dots[index];


                    if (!dot) continue;


                    /*
                     * Strongest near the cursor.
                     */

                    const strength =
                        1 -
                        distance /
                            TRAIL_RADIUS;


                    /*
                     * IMPORTANT:
                     *
                     * We're ADDING energy.
                     *
                     * We're not setting
                     * the dot's state.
                     */

                    dot.trail =
                        Math.min(

                            1,

                            dot.trail +
                                TRAIL_STRENGTH *
                                strength *
                                0.12

                        );
                }
            }
        };


        /*
        |--------------------------------------------------------------------------
        | MOUSE
        |--------------------------------------------------------------------------
        */

        const handlePointerMove =
            (event) => {

                if (
                    !desktopRef.current
                ) {

                    return;
                }


                /*
                 * Only update where the mouse is.
                 *
                 * The animation loop handles
                 * the actual trail.
                 */

                mouseRef.current.x =
                    event.clientX;


                mouseRef.current.y =
                    event.clientY;


                mouseRef.current.active =
                    true;
            };


        const handlePointerLeave =
            () => {

                mouseRef.current.active =
                    false;
            };


        /*
        |--------------------------------------------------------------------------
        | SECTION OBSERVER
        |--------------------------------------------------------------------------
        */

        const sectionIds = [

            "hero",
            "expertise",
            "projects",
            "education",
            "resume",
            "contact",

        ];


        const sections =
            sectionIds
                .map(
                    (id) =>
                        document.getElementById(
                            id
                        )
                )
                .filter(Boolean);


        const sectionObserver =
            new IntersectionObserver(

                (entries) => {

                    const visible =
                        entries
                            .filter(
                                (entry) =>
                                    entry.isIntersecting
                            )
                            .sort(

                                (a, b) =>
                                    b.intersectionRatio -
                                    a.intersectionRatio

                            );


                    if (
                        visible.length
                    ) {

                        currentSectionRef.current =
                            visible[0]
                                .target
                                .id;
                    }
                },

                {
                    threshold: [
                        0.1,
                        0.25,
                        0.5,
                        0.75,
                    ],
                }
            );


        sections.forEach(
            (section) => {

                sectionObserver.observe(
                    section
                );
            }
        );


        /*
        |--------------------------------------------------------------------------
        | RESIZE
        |--------------------------------------------------------------------------
        */

        const resize = () => {

            const dpr =
                Math.min(
                    window.devicePixelRatio ||
                        1,
                    2
                );


            const width =
                window.innerWidth;


            const height =
                window.innerHeight;


            canvas.width =
                Math.floor(
                    width * dpr
                );


            canvas.height =
                Math.floor(
                    height * dpr
                );


            canvas.style.width =
                `${width}px`;


            canvas.style.height =
                `${height}px`;


            ctx.setTransform(

                dpr,
                0,
                0,
                dpr,
                0,
                0

            );


            const columns =
                Math.ceil(
                    width /
                        DOT_SPACING
                ) + 1;


            const rows =
                Math.ceil(
                    height /
                        DOT_SPACING
                ) + 1;


            dimensionsRef.current = {

                width,
                height,
                columns,
                rows,

            };


            createDots();
        };


        /*
        |--------------------------------------------------------------------------
        | DRAW
        |--------------------------------------------------------------------------
        */

        const drawDot = (
            dot,
            sectionColor
        ) => {

            /*
             * Ambient dot.
             */

            if (
                dot.opacity >
                0.001
            ) {

                ctx.save();


                ctx.globalAlpha =
                    dot.opacity;


                ctx.fillStyle =
                    "#756F6C";


                ctx.beginPath();


                ctx.arc(

                    dot.x,
                    dot.y,

                    DOT_RADIUS,

                    0,
                    Math.PI * 2

                );


                ctx.fill();


                ctx.restore();
            }


            /*
             * Mouse trail.
             */

            if (
                dot.trail >
                0.001
            ) {

                const strength =
                    dot.trail;


                /*
                 * Smoothstep.
                 */

                const smooth =
                    strength *
                    strength *
                    (
                        3 -
                        2 * strength
                    );


                const radius =
                    DOT_RADIUS *
                    (
                        1 +
                        (
                            TRAIL_SCALE -
                            1
                        ) *
                        smooth
                    );


                /*
                 * -----------------------------------------
                 * SHADOW
                 * -----------------------------------------
                 */

                ctx.save();


                ctx.globalAlpha =
                    0.15 *
                    smooth;


                ctx.fillStyle =
                    "#442d1c";


                ctx.beginPath();


                ctx.arc(

                    dot.x + 1.5,
                    dot.y + 2,

                    radius *
                        1.15,

                    0,
                    Math.PI * 2

                );


                ctx.fill();


                /*
                 * -----------------------------------------
                 * COLORED TRAIL DOT
                 * -----------------------------------------
                 */

                ctx.globalAlpha =
                    smooth;


                ctx.fillStyle =
                    sectionColor;


                ctx.beginPath();


                ctx.arc(

                    dot.x,
                    dot.y,

                    radius,

                    0,
                    Math.PI * 2

                );


                ctx.fill();


                /*
                 * -----------------------------------------
                 * HIGHLIGHT
                 * -----------------------------------------
                 */

                if (
                    smooth >
                    0.2
                ) {

                    ctx.globalAlpha =
                        0.25 *
                        smooth;


                    ctx.fillStyle =
                        "#fdfbf9";


                    ctx.beginPath();


                    ctx.arc(

                        dot.x -
                            radius *
                                0.3,

                        dot.y -
                            radius *
                                0.3,

                        radius *
                            0.23,

                        0,
                        Math.PI * 2

                    );


                    ctx.fill();
                }


                ctx.restore();
            }
        };


        /*
        |--------------------------------------------------------------------------
        | ANIMATION
        |--------------------------------------------------------------------------
        */

        let lastTime =
            performance.now();


        const animate = (
            currentTime
        ) => {

            const delta =
                Math.min(

                    currentTime -
                        lastTime,

                    50

                );


            lastTime =
                currentTime;


            const {
                width,
                height,
            } =
                dimensionsRef.current;


            ctx.clearRect(

                0,
                0,

                width,
                height

            );


            const dots =
                dotsRef.current;


            const sectionColor =
                SECTION_COLORS[
                    currentSectionRef.current
                ] ??
                DEFAULT_COLOR;


            /*
             * -----------------------------------------
             * DEPOSIT NEW TRAIL
             * -----------------------------------------
             */

            depositTrail();


            /*
             * -----------------------------------------
             * UPDATE EVERY DOT
             * -----------------------------------------
             */

            for (
                const dot of dots
            ) {

                /*
                 * NORMAL PATTERN FADE
                 */

                if (
                    dot.opacity <
                    dot.targetOpacity
                ) {

                    dot.opacity =
                        Math.min(

                            dot.targetOpacity,

                            dot.opacity +
                                FADE_SPEED *
                                    (
                                        delta /
                                        16.67
                                    )

                        );

                } else if (
                    dot.opacity >
                    dot.targetOpacity
                ) {

                    dot.opacity =
                        Math.max(

                            dot.targetOpacity,

                            dot.opacity -
                                FADE_SPEED *
                                    (
                                        delta /
                                        16.67
                                    )

                        );
                }


                /*
                 * -----------------------------------------
                 * TRAIL FADE
                 * -----------------------------------------
                 *
                 * This is the important part:
                 *
                 * The mouse has already passed.
                 *
                 * The dot is now fading independently.
                 */

                dot.trail =
                    Math.max(

                        0,

                        dot.trail -
                            TRAIL_FADE_SPEED *
                                (
                                    delta /
                                    16.67
                                )

                    );


                /*
                 * -----------------------------------------
                 * DRAW
                 * -----------------------------------------
                 */

                drawDot(

                    dot,

                    sectionColor

                );
            }


            animationFrameRef.current =
                requestAnimationFrame(
                    animate
                );
        };


        /*
        |--------------------------------------------------------------------------
        | EVENTS
        |--------------------------------------------------------------------------
        */

        window.addEventListener(
            "resize",
            resize
        );


        window.addEventListener(
            "mousemove",
            handlePointerMove,
            {
                passive: true,
            }
        );


        window.addEventListener(
            "mouseleave",
            handlePointerLeave
        );


        /*
        |--------------------------------------------------------------------------
        | START
        |--------------------------------------------------------------------------
        */

        resize();


        flutterTimerRef.current =
            window.setInterval(

                () => {

                    if (
                        !reducedMotionRef.current
                    ) {

                        flutterDots();
                    }

                },

                FLUTTER_INTERVAL

            );


        animationFrameRef.current =
            requestAnimationFrame(
                animate
            );


        /*
        |--------------------------------------------------------------------------
        | CLEANUP
        |--------------------------------------------------------------------------
        */

        return () => {

            window.removeEventListener(
                "resize",
                resize
            );


            window.removeEventListener(
                "mousemove",
                handlePointerMove
            );


            window.removeEventListener(
                "mouseleave",
                handlePointerLeave
            );


            reducedMotionQuery.removeEventListener(
                "change",
                handleReducedMotionChange
            );


            desktopQuery.removeEventListener(
                "change",
                handleDesktopChange
            );


            sectionObserver.disconnect();


            if (
                animationFrameRef.current
            ) {

                cancelAnimationFrame(
                    animationFrameRef.current
                );
            }


            if (
                flutterTimerRef.current
            ) {

                clearInterval(
                    flutterTimerRef.current
                );
            }
        };

    }, []);


    return (

        <canvas

            ref={canvasRef}

            aria-hidden="true"

            className="
                fixed
                inset-0
                z-0
                h-screen
                w-screen
                pointer-events-none
            "

        />

    );
}