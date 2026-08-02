"use client";

import { useEffect, useRef } from "react";

export default function Video() {
    const mobileVideoRef = useRef<HTMLVideoElement>(null);
    const desktopVideoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(min-width: 768px)");

        const setupDesktopControls = () => {
            // Don't add desktop controls on mobile
            if (!mediaQuery.matches) {
                return;
            }

            const desktopVideo = desktopVideoRef.current;

            if (!desktopVideo) {
                return;
            }

            const pauseVideo = () => {
                desktopVideo.pause();
            };

            const playVideo = () => {
                desktopVideo.play().catch(() => {});
            };

            const handleMouseOut = (event: MouseEvent) => {
                // Mouse has left the browser viewport
                if (!event.relatedTarget) {
                    pauseVideo();
                }
            };

            const handleMouseOver = (event: MouseEvent) => {
                // Mouse has returned to the browser viewport
                if (!event.relatedTarget) {
                    playVideo();
                }
            };

            const handleBlur = () => {
                pauseVideo();
            };

            const handleFocus = () => {
                playVideo();
            };

            document.addEventListener("mouseout", handleMouseOut);
            document.addEventListener("mouseover", handleMouseOver);

            window.addEventListener("blur", handleBlur);
            window.addEventListener("focus", handleFocus);

            return () => {
                document.removeEventListener("mouseout", handleMouseOut);
                document.removeEventListener("mouseover", handleMouseOver);

                window.removeEventListener("blur", handleBlur);
                window.removeEventListener("focus", handleFocus);
            };
        };

        let cleanup = setupDesktopControls();

        const handleBreakpointChange = () => {
            cleanup?.();
            cleanup = setupDesktopControls();
        };

        mediaQuery.addEventListener("change", handleBreakpointChange);

        return () => {
            cleanup?.();
            mediaQuery.removeEventListener("change", handleBreakpointChange);
        };
    }, []);

    return (
        <div className="fixed inset-0 overflow-hidden bg-background">

            <div className="h-full w-full">

                {/* Mobile — always plays */}
                <video
                    ref={mobileVideoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="
                        h-full
                        w-full
                        shrink-0
                        object-cover
                        object-center
                        md:hidden
                        scale-[1.2]
                    "
                >
                    <source
                        src="/videos/background_video_mobile.mp4"
                        type="video/mp4"
                    />
                </video>

                {/* Desktop — pauses when mouse leaves */}
                <video
                    ref={desktopVideoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="
                        hidden
                        h-full
                        w-full
                        shrink-0
                        object-cover
                        object-center
                        md:block
                        scale-[1.2]
                    "
                >
                    <source
                        src="/videos/background_video_desktop.mp4"
                        type="video/mp4"
                    />
                </video>

            </div>

            

            {/* Overlay */}
            <div className="absolute inset-0 bg-background/[88%] blur-2px" />

            


        </div>
    );
}
