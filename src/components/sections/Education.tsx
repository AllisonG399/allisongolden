"use client";

import { use, useMemo } from "react";
import { useEffect, useState } from "react";

export default function Education() {

    const [openIndex, setOpenIndex] = useState<number | null>(null);
        const handleToggle = (index: number) => {
            setOpenIndex(prev => (prev === index ? null : index));
        };
        
    // College - Penn State - Software Development Coursework
    const pennSoftwareDevelopment = [
        {
            name: "Application Development",
            description: `Introduced foundational software engineering and programming concepts through hands-on application development using Java and IntelliJ IDEA. 
            Focused on problem-solving, procedural programming, debugging, data structures, and understanding how applications interact with computer systems and operating environments.`,
            concepts: [
                "Java Programming Fundamentals",
                "Procedural Programming",
                "Data Types and Data Structures",
                "Problem Solving and Application Logic",
                "Testing & Debugging",
                "Computer Architecture Fundamentals",
                "Operating Systems Basics",
                "Command-Line & IDE Development"
            ]
        },
        {
            name: "Programming for the Web",
            description: `Focused on modern web application development through hands-on projects using frontend and backend technologies including JavaScript, Angular, Node.js, and MongoDB. 
            Emphasized building interactive, data-driven web applications while exploring client/server architecture, APIs, scalability, and modern web development workflows.`,
            concepts: [
                "HTML5 & Advanced CSS3",
                "JavaScript & AJAX",
                "Angular Framework",
                "Node.js Development",
                "MongoDB Databases",
                "Client/Server Architecture",
                "Interactive UI Development",
                "RESTful & Data-Driven Applications",
                "Web Development Workflows",
                "Scalability & E-Commerce Concepts"
            ]
        },
        {
            name: "Object-Oriented Design and Software",
            description: `Focused on designing and developing scalable software applications using object-oriented programming principles, UML modeling, and Java. 
            Emphasized translating real-world requirements into functional applications through software design, event-driven programming, testing, debugging, and API integration. `,
            concepts: [
                "Object-Oriented Programming (OOP)",
                "UML & Software Modeling",
                "Software Design Principles",
                "Intermediate Data Structures",
                "Event-Driven Programming",
                "GUI Application Development",
                "APIs & Code Libraries",
                "Defensive Programming",
                "Software Testing & Debugging",
                "Requirements-to-Implementation Workflow",
            ]
        },
        {
            name: "Application Development Design Studio",
            description: `Applied software engineering principles through a project-based studio environment focused on designing and building real-world Java applications. 
            Emphasized object-oriented programming, MVC architecture, testing, data persistence, and iterative software development through hands-on implementation, critique, and problem-based learning.`,
            concepts: [
                "Object-Oriented Programming (OOP)",
                "MVC Architecture",
                "Algorithms & Data Structures",
                "JUnit Testing",
                "GUI Development",
                "Java Collections Framework",
                "Persistent Data Management",
                "Class Hierarchies & Interfaces",
                "Software Design Patterns",
                "Iterative & Project-Based Development",
            ]
        }
    ];

    // College - Penn State - Systems & Architecture Coursework
    const pennSystemsArchitecture = [
        {
            name: "Networking and Telecommunications",
            description: `Developed foundational knowledge of computer networking, telecommunications, and data communication systems through hands-on labs and network design exercises. 
            Focused on network architectures, routing, transmission methods, security principles, and the implementation of LAN/WAN communication systems in modern digital environments.`,
            concepts: [
                "Network Architecture & Topologies",
                "LAN & WAN Systems",
                "Packet Switching & Routing",
                "Data Transmission Principles",
                "Network Protocols",
                "Telecommunications Infrastructure",
                "Network Security Fundamentals",
                "Error Detection & Recovery",
                "Systems Integration",
                "Network Management & Monitoring",

            ]
        },
        {
            name: "Systems Analysis and Design",
            description: `Focused on the systems development lifecycle and the process of transforming business and user requirements into structured technical solutions. 
            Emphasized systems thinking, project planning, object-oriented design, teamwork, and the design of scalable systems through analysis, documentation, and implementation planning.`,
            concepts: [
                "Systems Development Lifecycle (SDLC)",
                "Requirements Analysis & Specification",
                "Object-Oriented Design Principles",
                "Systems Architecture & Design",
                "Project Planning & Management",
                "Team-Based Development",
                "Technical Documentation",
                "E-Commerce System Design",
                "Communication & Presentation Skills",
                "Design Paradigms & Workflow Analysis",
            ]
        },
    ];

    // College - Penn State - Data & Security Coursework
    const pennDataSecurity = [
        {
            name: "Organization of Data",
            description: `Developed foundational database engineering and data modeling skills through the design, implementation, and management of relational database systems using MySQL and SQL. 
            Focused on database architecture, normalization, entity relationships, and writing efficient queries to store, retrieve, and manipulate structured data in business-oriented applications.`,
            concepts: [
                "Relational Database Design",
                "SQL Query Development",
                "Data Modeling & E/R Diagrams",
                "Primary & Foreign Keys",
                "Database Normalization (1NF–3NF)",
                "Referential Integrity",
                "JOIN Operations & Subqueries",
                "Data Manipulation & Aggregation",
                "Logical & Physical Database Design",
                "Transaction & View Management",
            ]
        },
        {
            name: "Security Risk and Analysis",
            description: `Explored the foundations of security, threat analysis, and risk management across individual, organizational, and global environments. 
            Focused on critical thinking, analytic writing, risk assessment methodologies, and applying data-driven analysis to real-world security and threat scenarios.`,
            concepts: [
                "Threat & Risk Analysis",
                "Cybersecurity Fundamentals",
                "Risk Identification & Mitigation",
                "Critical Thinking & Decision Making",
                "Analytic Writing (BLUF Communication)",
                "Security Strategy & Policy",
                "Threat Modeling",
                "Data & Analytics in Security",
                "Problem-Based Risk Analysis",
                "Team-Based Research & Communication",
            ]
        },
    ];

    // College - Penn State - UI & Design Coursework
    const pennDesign = [
        {
            name: "Design Thinking and Creativity",
            description: `Explored the principles of design thinking, creativity, and problem-solving across disciplines including technology, engineering, architecture, and product design. 
            Focused on understanding the design process, translating ideas into purposeful solutions, and applying structured creative thinking to real-world challenges.`,
            concepts: [
                "Design Thinking Methodologies",
                "Creative Problem Solving",
                "Human-Centered Design",
                "Design Process & Workflow",
                "Ideation & Concept Development",
                "Visual & Functional Design Principles",
                "User Experience & Interaction Concepts",
                "Design Analysis & Critique",
                "Iterative Thinking & Prototyping",
                "Cross-Disciplinary Design Applications",
            ]
        },
        {
            name: "Web Design and Development",
            description: `Introduced the principles of modern web design and development through the creation and evaluation of responsive, user-focused websites using HTML, CSS, and JavaScript. 
            Focused on visual design, information architecture, accessibility, and delivering effective web experiences across multiple devices and platforms.`,
            concepts: [
                "Responsive Web Design",
                "HTML, CSS & JavaScript Fundamentals",
                "Information Architecture",
                "UI / UX Design Principles",
                "Accessibility & Cross-Device Design",
                "Website Evaluation & Redesign",
                "Web Hosting & Delivery Concepts",
                "Visual Communication for the Web",
                "Frontend Web Development",
                "Web Content Management",
            ]
        },
    ];

    const PennCourseWork = useMemo(() => [
        {
            name: "Software Development",
            img: "/Icons/code_symbol.png",
            numOfCourses: "4",
            courseList: pennSoftwareDevelopment
        },
        {
            name: "Systems & Architecture",
            img: "/Icons/architecture_symbol.png",
            numOfCourses: "2",
            courseList: pennSystemsArchitecture
        },
        {
            name: "Data & Security",
            img: "/Icons/data_symbol.png",
            numOfCourses: "2",
            courseList: pennDataSecurity
        },
        {
            name: "UI / Design",
            img: "/Icons/design_symbol.png",
            numOfCourses: "2",
            courseList: pennDesign
        }
    ], []);


    return (

        // Education Section
        <section id="education" className="flex flex-col md:items-center md:justify-center min-h-screen md:mt-16 mt-24 cursor-default">

            {/* Outer Container */}
            <div className="px-2 md:px-4 w-full max-w-6xl">

                {/* Rows Container */}
                <div className="relative flex flex-col items-center gap-10 w-full">

                    {/* Row 1 - Header */}
                    <div className="flex flex-col items-start w-full">

                        {/* Header Divider */}
                        <div className="flex flex-row items-center">
                            <div className="h-0.5 w-10 bg-accent/50 rounded-full"/>
                            <span className="text-textMuted font-heading1 text-base md:text-lg lg:text-xl uppercase pl-4">Foundation</span>
                        </div>

                        {/* Header */}
                        <span className="text-primaryText font-heading2 text-4xl md:text-5xl lg:text-6xl  font-bold mt-2">
                            Education
                        </span>
                    </div>

                    {/* Vertical Timeline Line */}
                    <div className="absolute left-[5px] top-[110px] h-full w-[2px] bg-accent/40 rounded-full"/>

                    {/* Row 2 - Item 1 - College */}
                    <div className="relative flex w-full">

                        {/* Timeline Dot */}
                        <div className="relative z-10 mt-2">
                            <div className="h-[12px] w-[12px] rounded-full bg-accent animate-[pulseGlow_3s_ease-in-out_infinite] z-10"/>
                        </div>

                        {/* Item 1 - Card */}
                        <div className="w-full bg-surface px-2 py-2 ms-3 rounded-2xl shadow-lg shadow-accent/10 border border-border/20">

                            {/* Column 1 - Image - Medium to Large Screen Only */}
                            <div>
                                <img 
                                    src="/pennstate.png"
                                    alt="Penn State University Logo"
                                    className="hidden md:block h-20 w-auto object-contain"/>
                            </div>

                            {/* Card Content - Small Screen --> Full Width - Medium to Large Screen --> Column 2 */}
                            <div className="w-full">

                                {/* Status --> Small Screen ONLY */}
                                <div className="flex justify-end mb-2">
                                    <div className="flex flex-row py-1 px-2 rounded-lg border border-border/20 items-center bg-accent/80">
                                        <img 
                                            src="/Icons/In-Progress.png"
                                            alt="In Progress"
                                            className="h-4 w-4 mr-2"
                                        />

                                        <span className="text-xs font-body text-surface">
                                            In Progress
                                        </span>
                                    </div>
                                </div>

                                {/* Row 1 - Image + Location / Title + Status */}
                                <div className="flex flex-row">

                                    {/* Column 1 - Image --> Small Screen ONLY */}
                                    <div className="w-[90px]">
                                        <img 
                                            src="/pennstate.png"
                                            alt="Penn State University Logo"
                                            className="block md:hidden object-cover"/>
                                    </div>

                                    {/* Column 2 - Location + Title */}
                                    <div className="ms-3">

                                        {/* Location */}
                                        <div>
                                            <span className="font-heading1 text-primaryText font-bold text-base">
                                                Pennsylvania State University
                                            </span>
                                        </div>


                                        {/* Title */}
                                        <div>
                                            <span className="font-body text-highlight text-xs leading-none">
                                                Associate of Science in Information Sciences and Technology (Application Development)
                                            </span>
                                        </div>

                                        {/* Expected Date and GPA*/}
                                        <div>
                                            <span className="font-body text-primaryText text-xs">
                                                Expected Dec 2026 | GPA: 3.84
                                            </span>
                                        </div>

                                    </div>

                                    {/* Column 3 - Status --> Medium to Large Screen ONLY */}
                                    <div>

                                    </div>

                                </div>

                                {/* Row 2 - Description --> Small Screens ONLY*/}
                                <div className="mt-3">
                                    <p className="font-body text-primaryText text-xs">
                                        Focused on building a strong foundation in software development, system design, and modern application development.
                                    </p>
                                </div>

                                {/* Row 3 - Relevant Coursework Container */}
                                <div className="mt-4 flex flex-col gap-2">
                                    <span className="font-heading1 text-primaryText font-bold text-sm">
                                        Relevant Coursework
                                    </span>

                                    {/* Penn State Coursework Items */}
                                    {PennCourseWork.map((coursework, index) => {
                                        const isOpen = openIndex === index;

                                        return (
                                            <div
                                                key={index}
                                                className={`bg-surface border border-border/40 rounded-lg flex flex-col w-full py-2 px-3
                                                    transition-all duration-300 ease-in-out
                                                    ${isOpen ? "h-auto" : "h-[40px]" }
                                                `}
                                            >
                                                <button 
                                                    onClick={() => handleToggle(index)}
                                                    className=""
                                                >

                                                    <div className="flex flex-row items-center gap-2 w-full">
                                                        {/* Coursework Image */}
                                                        <div>
                                                            <img 
                                                                src={coursework.img}
                                                                alt={coursework.name}
                                                                className="h-6 w-6"/>
                                                        </div>

                                                        {/* Coursework Category */}
                                                        <div>
                                                            <span className="font-heading1 text-primaryText font-bold text-xs">
                                                                {coursework.name}
                                                            </span>
                                                        </div>

                                                        {/* Right Side - Courses + Arrow */}
                                                        <div className="ml-auto flex items-center gap-2">

                                                            {/* Number of Courses */}
                                                            <span className="font-body text-textMuted text-xs">
                                                                {coursework.numOfCourses} Courses
                                                            </span>

                                                            {/* Down Arrow Icon */}
                                                            <svg
                                                                className={`w-4 h-4 text-highlight transition-transform duration-300 ${
                                                                    isOpen ? "rotate-180" : ""
                                                                }`}
                                                                fill="none"
                                                                viewBox="0 0 24 24"
                                                                stroke="currentColor"
                                                            >
                                                                <path
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                    strokeWidth={2}
                                                                    d="M19 9l-7 7-7-7"
                                                                />
                                                            </svg>

                                                        </div>
                                                    </div>

                                                </button>

                                                {/* Hidden Content - Coursework List */}
                                                <div 
                                                    className={`transition-all duration-300 ease-in-out
                                                        ${isOpen ? "visible" : "invisible"}
                                                    `}
                                                >
                                                    {PennCourseWork[index].courseList.map((course, courseIndex) => (
                                                        <button key={courseIndex} className="mt-4 ms-6 ">
                                                            <span className="course-pill">
                                                                {course.name}
                                                            </span>
                                                        </button>
                                                    ))}


                                                </div>

                                            </div>
                                        )
                                    })}



                                </div>


                            </div>

                        </div>

                    </div>

                </div>


            </div>
        </section>
    );
}