"use client";

import AuroraBlobs from "./AuroraBlobs";
import TopographicLines from "./TopographicLines";

export default function Background() {
    return (
        <div
            aria-hidden="true"
            className="bg-background fixed inset-0 z-0 pointer-events-none overflow-hidden"
        >

            {/* Atmospheric color */}
            <AuroraBlobs />

            {/* Topographic depth */}
            <TopographicLines />

           
            

        </div>
    );
}