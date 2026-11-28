"use client";

import Video from "@/components/background/Video";
import Gradient from "@/components/background/Gradient";

export default function Background() {
    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
        >

           

            {/* Deepest layer */} 
            <div className="absolute inset-0 z-0"> 
                <Video /> 
            </div> 
            
            {/* Gradient atmosphere */} 
            <div className="absolute inset-0 z-[1]"> 
                <Gradient /> 
            </div>
           
            

        </div>
    );
}