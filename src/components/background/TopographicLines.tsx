"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function TopographicLines() {
    const reduceMotion = useReducedMotion();

    return (
        <motion.div
            aria-hidden="true"
            className="
                absolute inset-0
                pointer-events-none

                /* Mobile */
                bg-[size:280px_220px]
                opacity-[0.04]

                /* Small screens */
                sm:bg-[size:380px_300px]

                /* Medium screens */
                md:bg-[size:520px_400px]
                md:opacity-[0.06]

                /* Large screens */
                lg:bg-[size:700px_550px]
            "
            animate={
                reduceMotion
                    ? {}
                    : {
                        backgroundPosition: [
                            "0px 0px",
                            "25px 15px",
                            "0px 0px",
                        ],
                    }
            }
            transition={{
                duration: 60,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            style={{
                backgroundImage: `
                    repeating-radial-gradient(
                        ellipse at 20% 30%,
                        transparent 0px,
                        transparent 25px,
                        rgba(70, 95, 70, 0.30) 26px,
                        transparent 27px
                    )
                `,
            }}
        />
    );
}

