export interface Course {
    name: string;
    description: string;
    concepts: string[];
}

export interface CourseCategory {
    name: string;
    img: string;
    courseList: Course[];
}

export interface CodecademyTrack {
    name: string;
    img: string;
    concepts: string[];
}

export const pennSoftwareDevelopment: Course[] = [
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

export const pennSystemsArchitecture: Course[] = [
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

export const pennDataSecurity: Course[] = [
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

export const pennDesign: Course[] = [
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

export const pennCourseWork: CourseCategory[] = [
    {
        name: "Software Development",
        img: "/icons/ui/code-symbol.png",
        courseList: pennSoftwareDevelopment,
    },
    {
        name: "Systems & Architecture",
        img: "/icons/ui/architecture-symbol.png",
        courseList: pennSystemsArchitecture,
    },
    {
        name: "Data & Security",
        img: "/icons/ui/data-symbol.png",
        courseList: pennDataSecurity,
    },
    {
        name: "UI & Design",
        img: "/icons/ui/design-symbol.png",
        courseList: pennDesign,
    },
];

export const codecademyFullStackCoursework: CodecademyTrack[] = [
    {
        name: "Web Foundations",
        concepts: [
            "HTML & CSS",
            "Responsive Web Design",
            "Website Deployment",
            "Accessibility Fundamentals"
        ],
        img: "/icons/ui/web-symbol.png"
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
        img: "/icons/ui/responsive-symbol.png"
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
        img: "/icons/ui/frontend-symbol.png"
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
        img: "/icons/ui/backend-symbol.png"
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
        img: "/icons/ui/fullstack-symbol.png"
    }
];