"use client";

import { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { useReducedMotion } from "framer-motion";

const HOLD_MS = 2000;
const REDUCED_MOTION_STOP_MS = 5000;

type TypingTextProps = {
    phrases: string[];
};

{/* Types each phrase, holds it, then moves to the next, forever.
    For anyone whose device asks for reduced motion, it stops after about
    5 seconds and keeps showing the last phrase it finished typing. */}
export default function TypingText({ phrases }: TypingTextProps) {
    const prefersReducedMotion = useReducedMotion();

    {/* Index of the last fully typed phrase, shown once the animation stops */}
    const [lastTyped, setLastTyped] = useState(0);
    const [stopped, setStopped] = useState(false);

    {/* Built once: TypeAnimation ignores sequence changes after it mounts */}
    const [sequence] = useState(() =>
        phrases.flatMap((phrase, index) => [
            phrase,
            () => setLastTyped(index),
            HOLD_MS,
        ])
    );

    useEffect(() => {
        if (!prefersReducedMotion) return;

        const timer = setTimeout(() => setStopped(true), REDUCED_MOTION_STOP_MS);
        return () => clearTimeout(timer);
    }, [prefersReducedMotion]);

    if (prefersReducedMotion && stopped) {
        return <span>{phrases[lastTyped]}</span>;
    }

    return (
        <TypeAnimation
            sequence={sequence}
            speed={50}
            repeat={Infinity}
        />
    );
}
