import type { Project } from "@/types/project";

const boothBuddyTech = [
    { name: "Kotlin" },
    { name: "XML" },
    { name: "SQLite" },
    { name: "Android Studio" },
    { name: "MVVM" },
    { name: "Room" },
    { name: "Kotlin Coroutines" },
];

const sonoruneTech = [
    { name: "Java 21" },
    { name: "JavaFX" },
    { name: "SQLite" },
    { name: "JDBC" },
    { name: "Flyway" },
    { name: "Gradle" },
    { name: "MVVM" },
    { name: "JUnit" },
    { name: "GitHub Actions" },
];

const loveLetterTech = [
    { name: "React" },
    { name: "Vite" },
    { name: "JavaScript" },
    { name: "CSS3" },
    { name: "Framer Motion" },
    { name: "Pako" },
    { name: "Client-side data encoding/decoding" },
    { name: "Custom hash routing" },
];

export const projects: Project[] = [
    {
        id: "boothbuddy",
        name: "BoothBuddy",
        type: "Android App",
        detailShort:
            `An offline-first Android application that helps independent booth vendors manage inventory, optimize pricing, track sales, and understand business performance through centralized data and reporting.`,
        detail: [
            `BoothBuddy is an Android application designed for independent booth vendors who need a practical way to manage inventory, pricing, sales, and booth performance from a single mobile application. The project began as an effort to replace fragmented manual workflows and spreadsheets with a centralized, easy-to-use tool built around the way booth vendors actually operate. As the application evolved, the focus expanded beyond basic inventory management into pricing calculations, sales analysis, inventory aging, top-seller tracking, profitability insights, and business reporting.`,
            `The application is built in Kotlin using Android Studio and XML-based layouts, with an MVVM architecture separating the user interface, business logic, and data layer. Room provides the local persistence layer over SQLite, with entities and DAO interfaces used to organize database operations and keep data access structured and maintainable. The application follows an offline-first approach so core inventory and business-management functionality remains available without requiring a constant network connection.`,
            `Kotlin Coroutines are used for asynchronous database operations and other background work to keep the user interface responsive while data is being loaded, updated, or processed. The application also uses structured navigation and reusable Android components to keep the interface consistent across its different management screens.`,
            `A major feature is the Quick Pricing Calculator, which combines product cost, desired profit margin, labor time, labor rate, commission, and booth expenses to help vendors determine a practical selling price rather than relying on manual calculations. This business logic was designed around real operational inputs so the application can provide more useful pricing guidance than a basic markup calculator.`,
            `Inventory features support product tracking, pricing information, inventory status, aging inventory, and top-selling products. Reporting and analytics features provide vendors with a clearer view of sales and profitability through filtered data, visual insights, and generated PDF reports.`,
            `Throughout development, I have focused on building the application as a complete Android system rather than only a collection of screens. This includes designing the database structure, separating application responsibilities through MVVM, handling asynchronous operations, validating business logic, considering offline behavior, and designing the interface around practical user workflows.`,
            `The project has given me hands-on experience connecting Android UI development with persistent local data, application architecture, business rules, and reporting functionality in a single application.`,
            `BoothBuddy is an ongoing project that I continue to improve as I learn more about application development and software architecture. Future development includes refining the UI and user experience, evolving the data layer from local storage toward cloud-based persistence, and expanding the application beyond Android toward cross-platform use.`,
        ],
        skills: boothBuddyTech,
        achievements: [
            {
                id: "1",
                desc: `Built a Kotlin-based Android application in Android Studio using XML layouts and MVVM architecture to separate UI, business logic, and data responsibilities`
            },
            {
                id: "2",
                desc: `Implemented an offline-first local data layer using Room and SQLite, with structured entities and DAO interfaces for maintainable database operations`
            },
            {
                id: "3",
                desc: `Optimized app performance and responsiveness using Kotlin Coroutines for asynchronous data operations`
            },
            {
                id: "4",
                desc: `Designed a Quick Pricing Calculator that combines product cost, desired profit margin, labor time, labor rate, commission, and booth expenses to support practical pricing decisions`
            },
            {
                id: "5",
                desc: `Developed inventory management workflows for tracking products, pricing, inventory status, aging inventory, and top-selling items`
            },
            {
                id: "6",
                desc: `Built reporting and analytics functionality with filtering, visual business insights, and PDF report generation for vendor performance tracking`
            },
            {
                id: "7",
                desc: `Designed application workflows around real-world booth vendor operations, translating business requirements into mobile features and data-driven functionality`
            }
        ],
        video: "/projects/boothbuddy/boothbuddy-video.mp4",
        videoDescription:
            `A screen recording of BoothBuddy running on an Android phone. It walks through the main screens: managing inventory, working out a selling price with the Quick Pricing Calculator, and viewing sales reports and business insights. There is no narration, only background music.`,
        photo: "/projects/boothbuddy/boothbuddy-cover.png",
        photoWidth: 1211,
        photoHeight: 2474,
        link: "https://github.com/AllisonG399/BoothBuddy",
        liveLink: "",
        caseStudy: "/projects/boothbuddy/case-study-boothbuddy.pdf",
        inProgress: true,
    },

    {
        id: "sonorune",
        name: "Sonorune",
        type: "Desktop App",
        detailShort:
            `A local-first Windows desktop application that automatically records YouTube Music listening history, shows the five most recent songs, and publishes a self-updating music card to a GitHub profile.`,
        detail: [
            `Sonorune is an open-source desktop application that keeps a private record of the music I listen to. I had been using Last.fm to power the "currently listening" card on my GitHub profile, but its API began requiring a paid subscription. Rather than give up the card, I built my own replacement that needs no account or subscription and stores the listening history on my own computer.`,
            `The Web Scrobbler browser extension detects what is playing on YouTube Music and sends each event to a small HTTP server inside Sonorune. The application validates the event, filters out duplicates, saves the completed play to a SQLite database, and updates the window with the current song and the five most recent plays, including album artwork.`,
            `The application is built in Java 21 and JavaFX as a multi-module Gradle project. A core module holds the business rules, an infrastructure module handles the database, network, and file system, and an app module contains the interface, which follows MVVM. Gradle enforces these boundaries, so code that crosses them does not compile. Data access uses plain JDBC, with Flyway managing database migrations.`,
            `Reliability was one of the main challenges, because Web Scrobbler never resends an event. Sonorune saves each play before replying to the extension. If the database is unavailable, the play is kept in a separate file and retried later. The application also checks the database for damage at startup and backs it up before any upgrade.`,
            `Privacy and security shaped the design as well. The server accepts connections only from the same computer and requires a secret token, artwork is downloaded only from approved sources, and the GitHub token is kept in the operating system's secure storage. There is no telemetry, and nothing is published unless the user turns it on.`,
            `The GitHub music card brings the project back to its original purpose. Sonorune draws the card as an SVG in the same visual style as the application and publishes it through the GitHub API, at most every ten minutes and only when something has changed.`,
            `I released version 0.1.0 with a Windows installer that includes everything needed to run the application. Building Sonorune took me through the full life of a desktop product, from architecture and interface design to testing, packaging, and release.`,
        ],
        skills: sonoruneTech,
        achievements: [
            {
                id: "1",
                desc: `Designed and released an open-source Java 21 and JavaFX desktop application, replacing a paid third-party API with a free, local-first alternative`
            },
            {
                id: "2",
                desc: `Structured the application into three Gradle modules with compiler-enforced boundaries, using MVVM to keep the interface separate from business logic`
            },
            {
                id: "3",
                desc: `Built a local webhook server that authenticates, validates, and deduplicates listening events from a browser extension`
            },
            {
                id: "4",
                desc: `Protected against lost data by saving each play before replying, with a fallback file and automatic retries when the database is unavailable`
            },
            {
                id: "5",
                desc: `Designed a SQLite database with Flyway migrations, startup integrity checks, and automatic backups before upgrades`
            },
            {
                id: "6",
                desc: `Created a self-updating GitHub profile card, rendered as an SVG and published through the GitHub API with securely stored credentials`
            },
            {
                id: "7",
                desc: `Automated testing, code-quality checks, and Windows installer builds using GitHub Actions`
            }
        ],
        video: "/projects/sonorune/sonorune-video.mp4",
        videoDescription:
            `A 52-second demo of Sonorune. It explains why the app was built and how it works, then shows the three-step setup, the background recording settings, the app updating as a song plays and is saved, its reliability features, and the GitHub profile card. There is no narration, only background music.`,
        photo: "/projects/sonorune/sonorune-cover.png",
        photoWidth: 2560,
        photoHeight: 1440,
        link: "https://github.com/AllisonG399/Sonorune",
        liveLink: "",
        caseStudy: "/projects/sonorune/case-study-sonorune.pdf",
    },

    {
        id: "lovestory",
        name: "Love Letter",
        type: "Interactive Web Application",
        detailShort:
            `An interactive web application that allows users to create personalized, shareable love letters with custom styling, animations, and interactive story experiences.
            Each letter is encoded into a unique, time-limited URL, allowing it to be shared without requiring backend storage.`,
        detail: [
            `Love Letter is a dynamic web application designed to transform a simple message into a personalized, interactive experience. Users can create either a concise static card or a fully interactive story-style letter, customizing content, visual themes, animations, and personal memories. The story experience guides recipients through a sequence of interactive scenes, progressively revealing each part of the letter rather than presenting everything on a single page.`,
            `All letter data - including content, styling, expiration settings, and passcode protection - is compressed and encoded directly into a shareable URL, eliminating the need for server-side storage. A custom hash-based routing system handles navigation and decodes the letter data when the shared link is opened. The application also supports user-added images, responsive layouts, and animated transitions across desktop and mobile devices.`,
            `Throughout development, I focused on creating an experience that balances personalization and visual storytelling with intuitive navigation and accessibility. The result is a lightweight, client-side application that combines frontend development, interaction design, and creative problem-solving.`,
        ],
        skills: loveLetterTech,
        achievements: [
            {
                id: "1",
                desc: `Built a fully client-side application that compresses, encodes, and decodes user-generated content into shareable URLs without requiring backend storage`
            },
            {
                id: "2",
                desc: `Designed two distinct user experiences—a concise static card and an interactive story format—with customizable content, themes, animations, and memories`
            },
            {
                id: "3",
                desc: `Implemented passcode protection and expiration logic to provide controlled, time-limited access to shared letters`
            },
            {
                id: "4",
                desc: `Developed custom hash-based routing to manage navigation and encoded card data without relying on a traditional routing library`
            },
            {
                id: "5",
                desc: `Created animated scene transitions and interactive elements using Framer Motion to support the storytelling experience`
            },
            {
                id: "6",
                desc: `Implemented responsive layouts and interactions optimized for desktop and mobile screen sizes`
            },
            {
                id: "7",
                desc: `Implemented client-side image processing and compression for user-added memory images`
            }
        ],
        video: "/projects/love-letter/loveletter-video.mp4",
        videoDescription:
            `A screen recording of the Love Letter web app. It shows a letter being created and customized with a theme, animations, and memories, then opened from its shareable link and played through as an interactive story, one scene at a time. There is no narration, only background music.`,
        photo: "/projects/love-letter/loveletter-cover.png",
        photoWidth: 1639,
        photoHeight: 985,
        link: "https://github.com/AllisonG399/love-letter",
        liveLink: "https://allisong399.github.io/love-letter/",
        caseStudy: "/projects/love-letter/case-study-loveletter.pdf",
    },
];