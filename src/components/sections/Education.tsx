"use client";

import { useEffect, useMemo, useState } from "react";

export default function Education() {

    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const handleToggle = (index: number) => {
        setOpenIndex(prev => (prev === index ? null : index));
    };
    const [selectedCourse, setSelectedCourse] = useState<any | null>(null);

    const [openCodecademyIndex, setOpenCodecademyIndex] = useState<number | null>(null);
    const handleCodecademyToggle = (index: number) => {
        setOpenCodecademyIndex(prev => (prev === index ? null : index));
    };

        
    // Lock background scroll when modal is open
    useEffect(() => {
        if (selectedCourse) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [selectedCourse]);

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
            img: "/Icons/code_sym.png",
            numOfCourses: "4",
            courseList: pennSoftwareDevelopment
        },
        {
            name: "Systems & Architecture",
            img: "/Icons/arch_symb.png",
            numOfCourses: "2",
            courseList: pennSystemsArchitecture
        },
        {
            name: "Data & Security",
            img: "/Icons/data_symb.png",
            numOfCourses: "2",
            courseList: pennDataSecurity
        },
        {
            name: "UI & Design",
            img: "/Icons/design_symb.png",
            numOfCourses: "2",
            courseList: pennDesign
        }
    ], []);

    const codecademyFullStackCoursework = useMemo(() => [
        {
            name: "Web Foundations",
            concepts: [
                "HTML & CSS",
                "Responsive Web Design",
                "Website Deployment",
                "Accessibility Fundamentals"
            ],
            img: "/Icons/web_sym.png"
        },
        {
            name: "Building Interactive Websites",
            concepts: [
                "JavaScript Fundamentals",
                "Functions, Scope, & Data Structures",
                "DOM Manipulation & Events",
                "Forms & Interactive UI",
                "Error Handling & Debugging",
                "Git & GitHub Workflows",
                "Web Accessibility",
            ],
            img: "/Icons/responsive_sym.png"
        },
        {
            name: "Front-End Development",
            concepts: [
                "Object-Oriented JavaScript",
                "Async JavaScript & APIs",
                "React & Component Architecture",
                "Hooks & State Management",
                "React Router & SPA Development",
                "Redux & Global State",
                "Testing with Jest & Mocha",
                "Frontend Deployment",
                "Coollaborative Git Workflows",
            ],
            img: "/Icons/frontend_sym.png"
        },
        {
            name: "Back-End Development",
            concepts: [
                "Node.js & Express.js",
                "REST API Development",
                "Middleware & Routing",
                "Authentication & Authorization",
                "PostgreSQL & SQL",
                "Relational Database Design",
                "Database Optimization & Normalization",
                "ORMs & Query Builders",
                "Backend Testing",
                "API Documentation with Swagger / OpenAPI",
            ],
            img: "/Icons/backend_sym.png"
        },
        {
            name: "Full-Stack Development",
            concepts: [
                "Frontend-to-Backend Integration",
                "MVC Architecture",
                "PERN Stack Development",
                "Web Security Fundamentals",
                "TLS & RBAC Security",
                "XSS, CSRF & SQL Injection Prevention",
                "Environment Variables & API Security",
                "Operating System Fundamentals",
                "DevOps & Deployment Workflows",
            ],
            img: "/Icons/fullstack_sym.png"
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
                    <div className="absolute left-[5px] top-[110px] h-[calc(100%-110px)] w-[2px] bg-accent/40 rounded-full"/>

                    {/* Row 2 - Item 1 - College */}
                    <div className="relative flex w-full">

                        {/* Timeline Dot */}
                        <div className="relative z-10 mt-2">
                            <div className="h-[12px] w-[12px] rounded-full bg-accent animate-[pulseGlow_3s_ease-in-out_infinite] z-10"/>
                        </div>

                        {/* Item 1 - Card */}
                        <div className="w-full bg-surface px-2 py-2 ms-3 md:py-4 md:px-4 rounded-2xl shadow-lg shadow-accent/10 border border-border/20 md:flex md:flex-row">

                            {/* Column 1 - Image - Medium to Large Screen Only */}
                            <div className="shrink-0">
                                <img 
                                    src="/pennState.png"
                                    alt="Penn State University Logo"
                                    className="
                                        hidden md:block
                                        h-[80px] w-[80px]
                                        object-contain
                                        border border-border/20
                                        rounded-lg
                                        p-1
                                        bg-surface
                                        me-4
                                    "
                                />
                            </div>

                            {/* Card Content - Small Screen --> Full Width - Medium to Large Screen --> Column 2 */}
                            <div className="w-full">

                                {/* Status --> Small Screen ONLY */}
                                <div className="flex justify-end mb-2 block md:hidden">
                                    <div className="flex flex-row py-1 px-2 rounded-lg border border-border/20 items-center bg-accent/10">

                                        {/* Animated Loader */}
                                        <div
                                            className="
                                                h-4 w-4
                                                rounded-full
                                                border-2 border-accent/30
                                                border-t-accent
                                                animate-[spin_2s_linear_infinite]
                                            "
                                        />

                                        <span className="text-xs font-body text-accent font-bold ps-2">
                                            In Progress
                                        </span>
                                    </div>
                                </div>

                                {/* Row 1 - Image + Location / Title + Status */}
                                <div className="flex items-start w-full">

                                    {/* Column 1 - Image --> Small Screen Only*/}
                                    <div className="shrink-0">
                                        <img 
                                            src="/pennState.png"
                                            alt="Penn State University Logo"
                                            className="
                                                block md:hidden
                                                h-[60px] w-[60px]
                                                object-contain
                                                border border-border/20
                                                rounded-lg
                                                p-1
                                                bg-surface
                                                me-2
                                            "
                                        />
                                    </div>

                                    {/* Column 2 - Content */}
                                    <div className="flex-1 min-w-0 ">

                                        {/* Location */}
                                        <div>
                                            <span className="font-heading2 text-primaryText font-black text-base 
                                                            md:text-2xl lg:text-3xl">
                                                Pennsylvania State University
                                            </span>
                                        </div>

                                        {/* Title */}
                                        <div>
                                            <span className="font-body font-semibold text-highlight text-xs leading-none
                                                            md:text-base lg:text-lg">
                                                Associate of Science in Information Sciences and Technology (Application Development)
                                            </span>
                                        </div>

                                        {/* Expected Date and GPA*/}
                                        <div>
                                            <span className="font-body text-primaryText text-xs
                                                            md:text-sm lg:text-base">
                                                Expected: Dec 2026 | GPA: 3.84
                                            </span>
                                        </div>

                                        {/* Description --> Medium to Large Screen ONLY */}
                                        <div className="mt-3 hidden md:block">
                                            <p className="font-body text-primaryText text-xs
                                                        md:text-sm lg:text-base">
                                                Focused on building a strong foundation in software development, system design, and modern application development.
                                            </p>
                                        </div>

                                    </div>

                                    {/* Column 3 - Status --> Medium to Large Screen ONLY */}
                                    <div className="hidden md:flex ml-auto shrink-0 items-start ps-8 lg:ps-12">

                                        <div className="flex items-center py-1 px-2 rounded-lg border border-border/20 bg-accent/10">

                                            {/* Animated Loader */}
                                            <div
                                                className="
                                                    h-5 w-5
                                                    rounded-full
                                                    border-2 border-accent/30
                                                    border-t-accent
                                                    animate-[spin_2s_linear_infinite]
                                                "
                                            />

                                            <span className="text-sm font-body text-accent font-bold ps-2">
                                                In Progress
                                            </span>

                                        </div>

                                    </div>

                                </div>

                                {/* Row 2 - Description --> Small Screens ONLY*/}
                                <div className="mt-3 block md:hidden">
                                    <p className="font-body text-primaryText text-xs">
                                        Focused on building a strong foundation in software development, system design, and modern application development.
                                    </p>
                                </div>

                                {/* Row 3 - Relevant Coursework Container */}
                                <div className="mt-4 flex flex-col gap-2">
                                    <span className="font-heading1 text-primaryText font-bold text-sm
                                                    md:text-base lg:text-lg">
                                        Relevant Coursework
                                    </span>

                                    {/* Penn State Coursework Items */}
                                    {PennCourseWork.map((coursework, index) => {
                                        const isOpen = openIndex === index;

                                        return (
                                            <div
                                                key={index}
                                                className={`bg-surface border border-border/40 rounded-lg flex flex-col w-full py-2 px-2 justify-center
                                                    md:px-3
                                                    overflow-hidden 
                                                    transition-all duration-500 ease-in-out
                                                    ${isOpen ? "max-h-[500px] shadow-2xl shadow-hover/60" : "h-[40px] md:h-[50px] hover:bg-hover/10 hover:border-hover/60" }
                                                `}
                                            >
                                                <button 
                                                    onClick={() => handleToggle(index)}
                                                    className="
                                                        transition-transform duration-300 ease-in-out
                                                    "
                                                >

                                                    <div className="flex flex-row items-center gap-2 w-full">
                                                        {/* Coursework Image */}
                                                        <div>
                                                            <img 
                                                                src={coursework.img}
                                                                alt={coursework.name}
                                                                className="h-5 w-5
                                                                        md:h-7 md:w-7"/>
                                                        </div>

                                                        {/* Coursework Category */}
                                                        <div>
                                                            <span className="font-heading1 text-primaryText font-semibold text-xs
                                                                            md:text-sm lg:text-base md:ps-3">
                                                                {coursework.name}
                                                            </span>
                                                        </div>

                                                        {/* Right Side - Courses + Arrow */}
                                                        <div className="ml-auto flex items-center gap-1 md:gap-2">

                                                            {/* Number of Courses */}
                                                            <span className="font-body text-textMuted text-xs
                                                                            md:text-sm lg:text-base">
                                                                {coursework.numOfCourses} Courses
                                                            </span>

                                                            {/* Down Arrow Icon */}
                                                            <svg
                                                                className={`w-4 h-4 md:w-6 md:h-6 text-highlight transition-transform duration-300 ${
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
                                                    className={`transition-all duration-500 ease-in-out
                                                        overflow-hidden
                                                        ${isOpen ? "opacity-100 translate-y-0 mt-2 pb-2" : "opacity-0 -translate-y-3 max-h-0"}
                                                    `}
                                                >

                                                    {/* Animated Divider */}
                                                    <div
                                                        className={`
                                                            relative w-full h-[1.5px] md:h-[2.5px] overflow-hidden
                                                            transition-opacity duration-100
                                                            ${isOpen ? "opacity-100" : "opacity-0"}
                                                        `}
                                                    >

                                                        {/* Base Line */}
                                                        <div className="absolute inset-0 bg-border/20" />

                                                        {/* Moving Shine */}
                                                        <div
                                                            className="
                                                                absolute top-0 left-[-30%]
                                                                h-full w-1/2
                                                                bg-gradient-to-r
                                                                from-transparent
                                                                via-accent/40
                                                                to-transparent
                                                                blur-[1px]
                                                                animate-[dividerSlide_2.5s_ease-in-out_infinite_alternate]
                                                                md:animate-[dividerSlide_4s_ease-in-out_infinite_alternate]
                                                            "
                                                        />

                                                    </div>

                                                    {PennCourseWork[index].courseList.map((course, courseIndex) => (
                                                        <button key={courseIndex} 
                                                                onClick={() => setSelectedCourse(course)}
                                                                className="mt-4 ms-5"
                                                        >
                                                            <span className="course-pill">
                                                                {course.name}
                                                            </span>
                                                        </button>
                                                    ))}

                                                    {/* Information Hint */}
                                                    <div className="flex flex-row mt-5 items-center md:items-end ">
                                                        <img
                                                            src="/Icons/information_symb.png"
                                                            alt="Information Icon"
                                                            className="h-3 w-3 inline-block ms-2
                                                                    md:h-4 md:w-4"
                                                        />
                                                        <span className="text-xs text-textMuted font-body ms-2 w-2/3
                                                                        lg:text-sm ">
                                                            Tap on a course to view key concepts and description.
                                                        </span>
                                                    </div>


                                                </div>

                                            </div>
                                        )
                                    })}

                                    {selectedCourse && (
                                        <div
                                            className="
                                                fixed inset-0 z-50
                                                flex items-center justify-center
                                                px-4
                                            "
                                        >

                                            {/* Overlay */}
                                            <div
                                                className="
                                                    absolute inset-0
                                                    bg-cardDark/20
                                                    backdrop-blur-sm
                                                    animate-in fade-in duration-300
                                                "
                                                onClick={() => setSelectedCourse(null)}
                                            />

                                            {/* Modal */}
                                            <div
                                                className="
                                                    relative z-10
                                                    bg-surface border border-border/20
                                                    rounded-2xl w-full max-w-2xl min-h-[50vh] max-h-[75vh]
                                                    shadow-2xl
                                                    flex flex-col
                                                    animate-in fade-in zoom-in-95 duration-300
                                                    overflow-hidden
                                                "
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                {/* Scrollable Content */}
                                                <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">

                                                    {/* Header */}
                                                    <div className="flex items-start justify-between gap-4">
                                                        <div>
                                                            <h2 className="font-heading2 text-primaryText text-lg font-bold
                                                                            md:text-xl lg:text-2xl">
                                                                {selectedCourse.name}
                                                            </h2>
                                                        </div>

                                                        <button
                                                            onClick={() => setSelectedCourse(null)}
                                                            className="text-highlight text-xl
                                                                    transition-colors transition-all ease-in-out duration-300
                                                                    hover:text-hover hover:text-bold
                                                                    md:text-2xl lg:text-3xl"
                                                        >
                                                            ✕
                                                        </button>
                                                    </div>

                                                    {/* Animated Divider */}
                                                    <div
                                                        className={`
                                                            relative w-full h-[2.5px] md:h-[3.5px] overflow-hidden
                                                            transition-opacity duration-100 mt-2
                                                        `}
                                                    >

                                                        {/* Base Line */}
                                                        <div className="absolute inset-0 bg-border/20" />

                                                        {/* Moving Shine */}
                                                        <div
                                                            className="
                                                                absolute top-0 left-[-30%]
                                                                h-full w-1/2
                                                                bg-gradient-to-r
                                                                from-transparent
                                                                via-accent/40
                                                                to-transparent
                                                                blur-[1px]
                                                                animate-[dividerSlide_2.5s_ease-in-out_infinite_alternate]
                                                                md:animate-[dividerSlide_4s_ease-in-out_infinite_alternate]
                                                            "
                                                        />

                                                    </div>

                                                    {/* Description */}
                                                    <div className="mt-4">
                                                        <p className="font-body text-textMuted leading-relaxed text-sm
                                                                    md:text-base">
                                                            {selectedCourse.description}
                                                        </p>
                                                    </div>

                                                    {/* Concepts */}
                                                    <div className="mt-6 flex flex-wrap gap-2 md:gap-4">
                                                        {selectedCourse.concepts.map(
                                                            (concept: string, idx: number) => (
                                                                <span
                                                                    key={idx}
                                                                    className="
                                                                        py-1 px-3 rounded-full
                                                                        bg-hover/10 border border-border/20
                                                                        text-xs text-primaryText
                                                                        md:text-sm 
                                                                    "
                                                                >
                                                                    {concept}
                                                                </span>
                                                            )
                                                        )}
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                    )}


                                </div>


                            </div>

                        </div>

                    </div>

                    {/* Row 3 - Item 2 - CodeCademy Full Stack */}
                    <div className="relative flex w-full">

                        {/* Timeline Dot */}
                        <div className="relative z-10 mt-2">
                            <div className="h-[12px] w-[12px] rounded-full bg-accent animate-[pulseGlow_3s_ease-in-out_infinite] z-10"/>
                        </div>

                        {/* Item 1 - Card */}
                        <div className="w-full bg-surface px-2 py-2 ms-3 md:py-4 md:px-4 rounded-2xl shadow-lg shadow-accent/10 border border-border/20 md:flex md:flex-row">

                            {/* Column 1 - Image - Medium to Large Screen Only */}
                            <div className="shrink-0">
                                <img 
                                    src="/codecademy.png"
                                    alt="CodeCademy Logo"
                                    className="
                                        hidden md:block
                                        h-[80px] w-[80px]
                                        object-contain
                                        border border-border/20
                                        rounded-lg
                                        p-1
                                        bg-surface
                                        me-4
                                    "
                                />
                            </div>

                            {/* Card Content - Small Screen --> Full Width - Medium to Large Screen --> Column 2 */}
                            <div className="w-full">

                                {/* Status --> Small Screen ONLY */}
                                <div className="flex justify-end mb-2 block md:hidden">
                                    <div className="flex flex-row py-1 px-2 rounded-lg border border-border/20 items-center bg-accent/10">

                                        {/* Animated Loader */}
                                        <div
                                            className="
                                                h-4 w-4
                                                rounded-full
                                                border-2 border-accent/30
                                                border-t-accent
                                                animate-[spin_2s_linear_infinite]
                                            "
                                        />

                                        <span className="text-xs font-body text-accent font-bold ps-2">
                                            In Progress
                                        </span>
                                    </div>
                                </div>

                                {/* Row 1 - Image + Location / Title + Status */}
                                <div className="flex items-start w-full">

                                    {/* Column 1 - Image --> Small Screen Only*/}
                                    <div className="shrink-0">
                                        <img 
                                            src="/codecademy.png"
                                            alt="CodeCademy Logo"
                                            className="
                                                block md:hidden
                                                h-[60px] w-[60px]
                                                object-contain
                                                border border-border/20
                                                rounded-lg
                                                p-1
                                                bg-surface
                                                me-2
                                            "
                                        />
                                    </div>

                                    {/* Column 2 - Content */}
                                    <div className="flex-1 min-w-0 ">

                                        {/* Location */}
                                        <div>
                                            <span className="font-heading2 text-primaryText font-black text-base 
                                                            md:text-2xl lg:text-3xl">
                                                Codecademy
                                            </span>
                                        </div>

                                        {/* Title */}
                                        <div>
                                            <span className="font-body font-semibold text-highlight text-xs leading-none
                                                            md:text-base lg:text-lg">
                                                Full-Stack Engineer Career Path Certificate
                                            </span>
                                        </div>

                                        {/* Expected Date and GPA*/}
                                        <div>
                                            <span className="font-body text-primaryText text-xs
                                                            md:text-sm lg:text-base">
                                                Completed: 
                                            </span>
                                        </div>

                                        {/* Description --> Medium to Large Screen ONLY */}
                                        <div className="mt-3 hidden md:block">
                                            <p className="font-body text-primaryText text-xs
                                                        md:text-sm lg:text-base">
                                                Comprehensive training in full-stack web development, including modern JavaScript, front-end frameworks, back-end development, and databases.
                                            </p>
                                        </div>

                                    </div>

                                    {/* Column 3 - Status --> Medium to Large Screen ONLY */}
                                    <div className="hidden md:flex ml-auto shrink-0 items-start ps-8 lg:ps-12">

                                        <div className="flex items-center py-1 px-2 rounded-lg border border-border/20 bg-accent/10">

                                            {/* Animated Loader */}
                                            <div
                                                className="
                                                    h-5 w-5
                                                    rounded-full
                                                    border-2 border-accent/30
                                                    border-t-accent
                                                    animate-[spin_2s_linear_infinite]
                                                "
                                            />

                                            <span className="text-sm font-body text-accent font-bold ps-2">
                                                In Progress
                                            </span>

                                        </div>

                                    </div>

                                </div>

                                {/* Row 2 - Description --> Small Screens ONLY*/}
                                <div className="mt-3 block md:hidden">
                                    <p className="font-body text-primaryText text-xs">
                                        Comprehensive training in full-stack web development, including modern JavaScript, front-end frameworks, back-end development, and databases.
                                    </p>
                                </div>

                                {/* Row 3 - Curriculum Highlights Container */}
                                <div className="mt-4 flex flex-col gap-2">
                                    <span className="font-heading1 text-primaryText font-bold text-sm
                                                    md:text-base lg:text-lg">
                                        Curriculum Highlights
                                    </span>

                                    {/* CodeCademy - Full Stack Engineer - Coursework Items */}
                                    {codecademyFullStackCoursework.map((coursework, index) => {
                                        const isCodecademyOpen = openCodecademyIndex === index;

                                        return (
                                            <div
                                                key={index}
                                                className={`bg-surface border border-border/40 rounded-lg flex flex-col w-full py-2 px-2 justify-center
                                                    md:px-3
                                                    overflow-hidden transition-all duration-500 ease-in-out
                                                    ${isCodecademyOpen ? "max-h-[500px] shadow-2xl shadow-hover/60" : "h-[40px] md:h-[50px] hover:bg-hover/10 hover:border-hover/60" }
                                                `}
                                            >
                                                <button 
                                                    onClick={() => handleCodecademyToggle(index)}
                                                    className="transition-transform duration-300 ease-in-out"
                                                >

                                                    <div className="flex flex-row items-center gap-2 w-full">
                                                        {/* Coursework Image */}
                                                        <div>
                                                            <img 
                                                                src={coursework.img}
                                                                alt={coursework.name}
                                                                className="h-5 w-5
                                                                        md:h-7 md:w-7"/>
                                                        </div>

                                                        {/* Coursework Category */}
                                                        <div>
                                                            <span className="font-heading1 text-primaryText font-semibold text-xs
                                                                            md:text-sm lg:text-base md:ps-3">
                                                                {coursework.name}
                                                            </span>
                                                        </div>

                                                        {/* Right Side - Courses + Arrow */}
                                                        <div className="ml-auto flex items-center gap-1 md:gap-2">

                                                            {/* Number of Courses */}
                                                            <span className="font-body text-textMuted text-xs
                                                                            md:text-sm lg:text-base">
                                                                {coursework.concepts.length} Topics
                                                            </span>

                                                            {/* Down Arrow Icon */}
                                                            <svg
                                                                className={`w-4 h-4 md:w-6 md:h-6 text-highlight transition-transform duration-300 ${
                                                                    isCodecademyOpen ? "rotate-180" : ""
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
                                                    className={`transition-all duration-500 ease-in-out
                                                        overflow-hidden
                                                        ${isCodecademyOpen ? "opacity-100 translate-y-0 mt-2 pb-2" : "opacity-0 -translate-y-3 max-h-0"}
                                                    `}
                                                >

                                                    {/* Animated Divider */}
                                                    <div
                                                        className={`
                                                            relative w-full h-[1.5px] md:h-[2.5px] overflow-hidden
                                                            transition-opacity duration-100
                                                            ${isCodecademyOpen ? "opacity-100" : "opacity-0"}
                                                        `}
                                                    >

                                                        {/* Base Line */}
                                                        <div className="absolute inset-0 bg-border/20" />

                                                        {/* Moving Shine */}
                                                        <div
                                                            className="
                                                                absolute top-0 left-[-30%]
                                                                h-full w-1/2
                                                                bg-gradient-to-r
                                                                from-transparent
                                                                via-accent/40
                                                                to-transparent
                                                                blur-[1px]
                                                                animate-[dividerSlide_2.5s_ease-in-out_infinite_alternate]
                                                                md:animate-[dividerSlide_4s_ease-in-out_infinite_alternate]
                                                            "
                                                        />

                                                    </div>

                                                    {/* Curriculum Key Concepts */}
                                                    <div className="flex flex-wrap gap-3 mt-4">
                                                        {codecademyFullStackCoursework[index].concepts.map((concept, courseIndex) => (
                                                            
                                                            <span 
                                                                className="course-pill-noClick"
                                                                key={courseIndex}>
                                                                {concept}
                                                            </span>
                                                        ))}
                                                    </div>

            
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