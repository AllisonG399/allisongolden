"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function AuroraBlobs() {
    const reduceMotion = useReducedMotion();

    const blobs = [
        {
            id: 1,
            className: `
                absolute
                -top-[12vh]
                -left-[10vw]

                h-[35vw]
                w-[35vw]
                max-h-[650px]
                max-w-[650px]
                min-h-[250px]
                min-w-[250px]

                blur-[55px] 
                sm:blur-[75px] 
                md:blur-[100px] 
                lg:blur-[130px]
            `,
            color: "#7FA37B",
            opacity: 0.3,
            duration: 25,
            animate: {
                x: ["0vw", "22vw", "-15vw", "0vw"],
                y: ["0vh", "-15vh", "15vh", "0vh"],
                scale: [1, 1.1, 0.94, 1],
            },
        },
        {
            id: 2,
            className: `
                absolute
                -top-[5vh]
                -right-[12vw]

                h-[28vw]
                w-[28vw]
                max-h-[550px]
                max-w-[550px]
                min-h-[220px]
                min-w-[220px]

                blur-[50px] 
                sm:blur-[70px] 
                md:blur-[95px] 
                lg:blur-[120px]
            `,
            color: "#6C8B6B",
            opacity: 0.2,
            duration: 32,
            animate: {
                x: ["0vw", "-24vw", "12vw", "0vw"],
                y: ["0vh", "18vh", "-14vh", "0vh"],
                scale: [1, 0.93, 1.08, 1],
            },
        },
        {
            id: 3,
            className: `
                absolute
                -bottom-[15vh]
                left-[25vw]

                h-[40vw]
                w-[40vw]
                max-h-[700px]
                max-w-[700px]
                min-h-[275px]
                min-w-[275px]

                blur-[60px] 
                sm:blur-[80px] 
                md:blur-[105px] 
                lg:blur-[130px]
            `,
            color: "#9AB89A",
            opacity: 0.4,
            duration: 38,
            animate: {
                x: ["0vw", "18vw", "-22vw", "0vw"],
                y: ["0vh", "-20vh", "20vh", "0vh"],
                scale: [1, 1.08, 0.95, 1],
            },
        },
    ];

    return (
        <>
            {blobs.map((blob) => (
                <motion.div
                    key={blob.id}
                    aria-hidden="true"
                    className={`${blob.className} rounded-full`}
                    style={{
                        opacity: blob.opacity,
                        background: `
                            radial-gradient(circle, ${blob.color} 0%, transparent 70%)`,
                    }}
                    animate={reduceMotion ? {} : blob.animate}
                    transition={{
                        duration: blob.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </>
    );
}