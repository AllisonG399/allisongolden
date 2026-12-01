"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

{/* Gives the lightweight `m.*` components their animation features
    (animations, variants, hover/tap, whileInView). Bundling them with the page,
    instead of loading them later, lets animations start as soon as the page
    hydrates rather than all at once when a late file arrives.
    `strict` throws in development if a `motion.*` component sneaks back in.
    `reducedMotion="user"` turns off movement (slides, scaling) for anyone whose
    device asks for reduced motion; fades still play. */}
export default function MotionProvider({ children }: { children: React.ReactNode }) {
    return (
        <MotionConfig reducedMotion="user">
            <LazyMotion features={domAnimation} strict>
                {children}
            </LazyMotion>
        </MotionConfig>
    );
}
