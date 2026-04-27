"use client";
import { TypeAnimation } from "react-type-animation";
import Image from "next/image";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faSquareLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faDownload } from "@fortawesome/free-solid-svg-icons";

export default function Hero() {

    const skills = [
        { name: "Next.js", img: "/next-js.svg"},
        { name: "Kotlin", img: "/kotlin-2.svg"},
        { name: "Java", img: "/java-14.svg"},
        { name: "Git", img: "/git-icon.svg"},
        { name: "JavaScript", img: "/javascript-2.svg"},
        { name: "mySQL", img: "/mysql-logo-pure.svg"},
        { name: "Tailwind", img: "/tailwindcss.svg"},
        { name: "React", img: "/react-native-1.svg"},
        { name: "HTML", img: "/html5-2.svg"},
        { name: "Android Studio", img: "/android-studio-1.svg"},
        { name: "TypeScript", img: "/typescript.svg"},
        { name: "Node", img: "nodejs-icon.svg"}
    ]

    const loopSkills = [...skills, ...skills];


    return (

        // Hero Section
        <section id="hero" className="flex flex-col md:items-center md:justify-center min-h-screen md:mt-16 mt-24">
            
            {/* Outer Container */}
            <div className="px-2 md:px-4 w-full max-w-6xl">

                {/* Rows Container */}
                <div className="flex flex-col items-center gap-10 w-full">

                    {/* Row 1 - Introduction Container */}
                    <div className="flex flex-col items-start w-full">
                        <span className="text-xl sm:text-2xl lg:text-3xl uppercase tracking-wide text-accent font-heading2 font-semibold">
                            Hi, I'm Allison
                        </span>

                        <div className="flex flex-row items-start gap-2">
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-primaryText font-heading1">I'm</h1>

                            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-primaryText font-heading1">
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

                    {/* Row 2 Container - 2 Columns --> GOOD*/}
                    <div className="flex flex-col items-center lg:items-start gap-4 lg:flex-row pr-0 pl-0 sm:pr-6 sm:pl-3 w-full">


                        {/* Column 1 - Image Card --> GOOD */}
                        <div className="relative flex lg:flex-col flex-row items-center lg:items-start gap-4 group">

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
                            <div className="flex gap-4 items-center lg:justify-center flex-col lg:flex-row w-full">
                                <FontAwesomeIcon icon={faGithub} className="px-4 py-2 text-3xl text-highlight hover:text-hover hover:scale-125 transition-transform duration-300"/>
                                <FontAwesomeIcon icon={faSquareLinkedin} className="px-4 py-2 text-3xl text-highlight hover:text-hover hover:scale-125 transition-transform duration-300"/>
                                <FontAwesomeIcon icon={faDownload} className="px-4 py-2 text-3xl text-highlight hover:text-hover hover:scale-125 transition-transform duration-300"/>
                            </div>
                        </div>

                        {/* Column 2 - About Me Information --> GOOD */}
                        <div className="relative flex flex-col w-full lg:w-3/4 rounded-2xl bg-surface mt-10 lg:ml-10 lg:mt-0 overflow-hidden">

                            {/* Column 2 - Row 1 - Main 3 Card Container */}
                            <div className=" flex flex-col group overflow-hidden">

                                {/* Hover to Read More */}
                                <div className="w-full justify-center items-center hidden lg:flex py-4 group-hover:opacity-0 transition-opacity duration-300 ease-in-out">

                                    <div className="bg-hover/40 relative inline-flex items-center px-4 py-2 rounded-full shadow-highlightGlow">
                                        <span className="text-center font-semibold text-sm font-heading1 text-primaryText">
                                            Hover to read more
                                        </span>
                                    </div>
                                </div>

                                {/* Cards Container */}
                                <div className="flex justify-center pt-4 pl-2 pr-2 lg:pt-0 overflow-visible">

                                    {/* Card 1 */}
                                    <div className="card-container items-start z-10 pl-2 pr-4 transform -rotate-3 translate-y-2 lg:translate-y-1/2 lg:hover:translate-y-2 lg:transition-transfrom lg:duration-500 lg:ease-in-out">

                                        {/* Title */}
                                        <span className="text-left text-sm md:text-md font-heading2 font-semibold">
                                            Tech Stack 
                                        </span>

                                        {/* Description */}
                                        <span className="text-left text-xs/3 md:text-sm font-body pt-2 text-textMuted pb-[5px]">
                                            Android (Kotlin), React / Next.js
                                        </span>
                                    </div>

                                    {/* Card 2 */}
                                    <div className="card-container items-center z-20 -mx-2 md:-mx-6 pl-1 pr-1 transform translate-y-1 lg:translate-y-1/4 lg:hover:translate-y-1 lg:transition-transfrom lg:duration-500 lg:ease-in-out">

                                        {/* Title */}
                                        <span className="text-center text-sm md:text-md font-heading2 font-semibold">
                                            University
                                        </span>

                                        {/* Description */}
                                        <span className="text-center text-xs/3 md:text-sm font-body pt-2 text-textMuted pb-[5px]">
                                            Pennsylvania State University | A.S. Information Sciences and Technology
                                        </span>
                                    </div>

                                    {/* Card 3 */}
                                    <div className="card-container items-end z-10 pl-4 pr-2 transform rotate-3 translate-y-2 lg:translate-y-1/2 lg:hover:translate-y-2 lg:transition-transfrom lg:duration-500 lg:ease-in-out">

                                        {/* Title */}
                                        <span className="text-right text-sm md:text-md font-heading2 font-semibold">
                                            Projects
                                        </span>

                                        {/* Description */}
                                        <span className="text-right text-xs/3 md:text-sm font-body pt-2 text-textMuted pb-[5px]">
                                            10+ projects, including a mobile app with 1000+ downloads on the Play Store and a web app with 500+ users.
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Column 2 - Row 2 - Skills Container */}
                            <div className="relative w-full py-2 bg-surface border-y border-border/30 overflow-hidden">
                                {/* fade edges */}
                                <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-(--card) to-transparent z-10" />
                                <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-(--card) to-transparent z-10" />
                                <div className="absolute right-0 top-0 bottom-0 w-3/4 bg-gradient-to-l from-accent/30 to-transparent z-10"/>


                                <div className="marquee flex whitespace-nowrap items-center">
                                    <div className="flex gap-6 items-center pr-6">
                                    {loopSkills.map((skill, i) => (
                                        <div
                                        key={`${skill.name}-${i}`}
                                        className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity"
                                        >
                                        <img
                                            src={skill.img}
                                            alt={skill.name}
                                            className="object-contain h-[14px] w-[14px]"
                                        />
                                        <span className="text-[9px] font-body font-medium text-primaryText uppercase tracking-wide">
                                            {skill.name}
                                        </span>
                                        </div>
                                    ))}
                                    </div>
                                </div>

                                {/* marquee animation */}
                                <style jsx>{`
                                    .marquee {
                                    display: flex;
                                    width: max-content;
                                    animation: scroll 25s linear infinite reverse;
                                    }

                                    @keyframes scroll {
                                    0% {
                                        transform: translateX(0%);
                                    }
                                    100% {
                                        transform: translateX(-50%);
                                    }
                                    }
                                `}</style>
                            </div>

                            {/* Column 2 - Row 3 - Description Container */}
                            <div>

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