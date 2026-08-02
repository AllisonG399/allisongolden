"use client";

import DotField from "./DotField";

export default function Background() {
    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
        >

           

            <DotField />

           
            

        </div>
    );
}