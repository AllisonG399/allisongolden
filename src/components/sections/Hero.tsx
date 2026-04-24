"use client";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
    return (

        // Hero Section
        <section id="hero" className="flex flex-col items-center justify-center min-h-screen safe-top safe-bottom">
            
            {/* Outer Container */}
            <div className="px-2 w-full max-w-6xl">

                {/* Row Container */}
                <div className="grid grid-rows-3 gap-4 w-full">

                    {/* Introduction Container */}
                    <div className="flex flex-col items-start justify-start">
                        <span className="text-sm uppercase tracking-wide text-highlight">Hi, I'm Allison</span>
                        <div className="flex flex-row items-start gap-2">
                            <h1 className="text-xl lg:text-3xl xl:text-5xl font-bold">I'm</h1>
                            <h1 className="text-xl lg:text-3xl xl:text-5xl font-bold">
                                <TypeAnimation
                                    sequence={[
                                        "a Web Developer.", 2000,
                                        "an Android Developer.", 2000,
                                    ]}
                                    speed={50}
                                    repeat={Infinity}
                                    className="text-black dark:text-white"
                                />
                            </h1>
                        </div>
                    </div>

                    {/* ROW 2 → CENTER (2 columns) */}
                    <div className="flex w-full gap-6">
                        <div className="flex-1 bg-gray-200 h-40">Left Box</div>
                        <div className="flex-1 bg-gray-300 h-40">Right Box</div>
                    </div>

                    {/* ROW 3 → CENTER (1 item) */}
                    <div className="flex justify-center items-center">
                        <div className="w-40 h-20 bg-gray-400">Bottom Item</div>
                    </div>

                </div>

            </div>
        </section>
    );
}