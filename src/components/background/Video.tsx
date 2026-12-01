"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type Variant = "mobile" | "desktop";

const DESKTOP_QUERY = "(min-width: 768px)";

{/* With reduced motion on, the video plays this long, then stays paused */}
const REDUCED_MOTION_STOP_MS = 5000;

const sources: Record<Variant, { src: string; poster: string }> = {
    mobile: {
        src: "/videos/background_video_mobile.mp4",
        poster: "/videos/background_video_mobile-poster.webp",
    },
    desktop: {
        src: "/videos/background_video_desktop.mp4",
        poster: "/videos/background_video_desktop-poster.webp",
    },
};

export default function Video() {
    const videoRef = useRef<HTMLVideoElement>(null);

    {/* Which video to load. Starts as null on the server, then is set once the
        screen size is known, so only ONE video is ever downloaded. */}
    const [variant, setVariant] = useState<Variant | null>(null);

    useEffect(() => {
        const mediaQuery = window.matchMedia(DESKTOP_QUERY);
        const update = () => setVariant(mediaQuery.matches ? "desktop" : "mobile");

        update();
        mediaQuery.addEventListener("change", update);

        return () => mediaQuery.removeEventListener("change", update);
    }, []);

    {/* Reduced motion: pause the video after about 5 seconds and keep it paused */}
    const prefersReducedMotion = useReducedMotion();
    const [motionStopped, setMotionStopped] = useState(false);
    useEffect(() => {
        if (!prefersReducedMotion || !variant) {
            return;
        }

        const timer = setTimeout(() => {
            videoRef.current?.pause();
            setMotionStopped(true);
        }, REDUCED_MOTION_STOP_MS);

        return () => clearTimeout(timer);
    }, [prefersReducedMotion, variant]);

    {/* Desktop only: pause when the mouse leaves the window or the tab loses focus.
        Turned off once reduced motion has stopped the video, so it doesn't restart. */}
    useEffect(() => {
        const video = videoRef.current;

        if (variant !== "desktop" || !video || (prefersReducedMotion && motionStopped)) {
            return;
        }

        const pauseVideo = () => video.pause();
        const playVideo = () => {
            video.play().catch(() => {});
        };

        const handleMouseOut = (event: MouseEvent) => {
            // Mouse has left the browser viewport
            if (!event.relatedTarget) pauseVideo();
        };

        const handleMouseOver = (event: MouseEvent) => {
            // Mouse has returned to the browser viewport
            if (!event.relatedTarget) playVideo();
        };

        document.addEventListener("mouseout", handleMouseOut);
        document.addEventListener("mouseover", handleMouseOver);
        window.addEventListener("blur", pauseVideo);
        window.addEventListener("focus", playVideo);

        return () => {
            document.removeEventListener("mouseout", handleMouseOut);
            document.removeEventListener("mouseover", handleMouseOver);
            window.removeEventListener("blur", pauseVideo);
            window.removeEventListener("focus", playVideo);
        };
    }, [variant, prefersReducedMotion, motionStopped]);

    return (
        <div className="fixed inset-x-0 top-0 h-lvh overflow-hidden bg-background">

            <div className="h-full w-full">
                {variant && (
                    <video
                        // key forces a fresh element if the breakpoint changes
                        key={variant}
                        ref={videoRef}
                        src={sources[variant].src}
                        poster={sources[variant].poster}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        className="
                            h-full
                            w-full
                            shrink-0
                            object-cover
                            object-center
                            scale-[1.2]
                        "
                    />
                )}
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-background/[88%] blur-2px" />

        </div>
    );
}
