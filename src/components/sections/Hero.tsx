"use client";
import { TypeAnimation } from "react-type-animation";
import Image from "next/image";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faSquareLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faDownload } from "@fortawesome/free-solid-svg-icons";

export default function Hero() {
    return (

        // Hero Section
        <section id="hero" className="flex flex-col items-center justify-center min-h-screen safe-top safe-bottom">
            
            {/* Outer Container */}
            <div className="px-4 w-full max-w-6xl">

                {/* Rows Container */}
                <div className="flex flex-col items-center gap-10 w-full">

                    {/* Row 1 - Introduction Container */}
                    <div className="flex flex-col items-start w-full">
                        <span className="text-2xl uppercase tracking-wide text-accent font-heading2 font-semibold">
                            Hi, I'm Allison
                        </span>

                        <div className="flex flex-row items-start gap-2">
                            <h1 className="text-3xl xl:text-5xl font-bold text-primaryText font-heading1">I'm</h1>

                            <h1 className="text-3xl xl:text-5xl font-bold text-primaryText font-heading1">
                            <TypeAnimation
                                sequence={[
                                "a Web Developer.", 2000,
                                "an Android Developer.", 2000,
                                ]}
                                speed={50}
                                repeat={Infinity}
                            />
                            </h1>
                        </div>
                    </div>

                    {/* Row 2 Container - 2 Columns */}
                    <div className="flex flex-col items-center gap-4 md:flex-row w-full">


                        {/* Column 1 - Image Card */}
                        <div className="relative flex flex-col items-center md:items-start gap-4 group">

                            {/* Perspective wrapper */}
                            <div className="group perspective flex justify-center md:justify-start ">

                                <div className="relative w-48 h-64 sm:w-64 sm:h-80 md:w-72 md:h-96 lg:w-80 lg:h-[26rem]">

                                    {/* 🔥 THICKNESS LAYER (KEY PART) */}
                                    <div className="thickness-layer" />

                                    {/* MAIN CARD */}
                                    <div className="card absolute inset-0 rounded-2xl overflow-hidden bg-surface border-2 border-neutral-100 transition-all duration-500 hover:border-none ease-in-out shadow-2xl shadow-primaryText/60 hover:shadow-accent hover:shadow-2xl/30 hover:ring-2 hover:ring-hover/50">

                                        <Image
                                            src="/headshot.png"
                                            alt="Allison" 
                                            fill
                                            className="object-cover grayscale img "
                                            priority
                                        />

                                        {/* overlays */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/5" />

                                        {/* shine */}
                                        <div className="shine" />

                                    </div>
                                </div>
                            </div>

                            {/* Links */}
                            <div className="flex gap-4 items-center justify-center w-full">
                                <FontAwesomeIcon icon={faGithub} className="px-4 py-2 text-3xl text-highlight hover:text-hover hover:scale-125 transition-transform duration-300"/>
                                <FontAwesomeIcon icon={faSquareLinkedin} className="px-4 py-2 text-3xl text-highlight hover:text-hover hover:scale-125 transition-transform duration-300"/>
                                <FontAwesomeIcon icon={faDownload} className="px-4 py-2 text-3xl text-highlight hover:text-hover hover:scale-125 transition-transform duration-300"/>
                            </div>

                        </div>

                    </div>

                    {/* ROW 3 → CENTER (1 item) */}
                    <div className="flex justify-center w-full">
                        <div className="w-40 h-20 bg-gray-400">Bottom Item</div>
                    </div>

                </div>

            </div>
        </section>
    );
}