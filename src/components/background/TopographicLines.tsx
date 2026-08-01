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
                opacity-[0.08]
            "
            animate={
                reduceMotion
                    ? {}
                    : {
                        backgroundPosition: [
                            "0px 0px",
                            "40px 20px",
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
                        transparent 45px,
                        rgba(70, 95, 70, 0.35) 46px,
                        transparent 47px
                    )
                `,
                backgroundSize: "700px 550px",
            }}
        />
    );
}