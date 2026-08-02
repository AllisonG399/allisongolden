"use client";

import { useLayoutEffect } from "react";

export default function ScrollToTop() {
    useLayoutEffect(() => {
        // Prevent the browser from restoring the previous scroll position
        if ("scrollRestoration" in window.history) {
            window.history.scrollRestoration = "manual";
        }

        // Only do this when the page is actually being refreshed/reloaded
        const navigation = performance.getEntriesByType("navigation")[0] as
            | PerformanceNavigationTiming
            | undefined;

        const isReload = navigation?.type === "reload";

        if (isReload && window.location.hash) {
            // Remove the hash without triggering navigation
            window.history.replaceState(
                null,
                "",
                window.location.pathname + window.location.search
            );

            // Reset before the browser paints
            window.scrollTo(0, 0);
        }
    }, []);

    return null;
}