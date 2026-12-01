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
        // TODO: check this matches what the video actually shows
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
        // TODO: check this matches what the video actually shows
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