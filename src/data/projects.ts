import type { Project } from "../types/project";

const boothBuddyTech = [
    { name: "Kotlin" },
    { name: "XML" },
    { name: "Room DB" },
    { name: "test" },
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
            `A booth management system that helps vendors track inventory, optimize pricing, and increase sales through data-driven insights.`,
        detail:
            `BoothBuddy is a mobile-first booth management system designed to help vendors run their business more efficiently through centralized inventory control, pricing optimization, and sales tracking. 
            Originally built to replace fragmented manual workflows, it evolved into a full operational tool that supports real-time decision-making through data-driven insights, reporting, and financial visibility.`,
        skills: boothBuddyTech,
        achievements: [
            {
                id: "1",
                desc: `Improved vendor decision-making with a pricing system that suggests optimal prices based on cost, profit, and operational factors`
            },
            {
                id: "2",
                desc: `Implemented offline-first data persistence using Room (SQLite ORM) with a structured Entity-DAO architecture for scalable and efficient local data management`
            },
            {
                id: "3",
                desc: `Optimized app performance and responsiveness using Kotlin Coroutines for asynchronous data operations`
            },
            {
                id: "4",
                desc: `Built reporting and analytics features including graph-based insights, filtering, and PDF report generation for business tracking`
            }
        ],
        video: "/test_video.mp4",
        photo: "/test_img.png",
        link: "https://github.com/AllisonG399/BoothBuddy",
        liveLink: "",
        caseStudy: "",
    },

    {
        id: "lovestory",
        name: "Love Letter",
        type: "Interactive Web Application",
        detailShort:
            `An interactive web application that allows users to create personalized, shareable love letters with custom styling, animations, and interactive story experiences.
            Each letter is encoded into a unique, time-limited URL, allowing it to be shared without requiring backend storage.`,
        detail:
            `Love Letter is a dynamic web application designed to transform a simple message into a personalized, interactive experience. 
            Users can create either a concise static card or a fully interactive story-style letter, customizing content, visual themes, animations, and personal memories. 
            The story experience guides recipients through a sequence of interactive scenes, progressively revealing each part of the letter rather than presenting everyhting on a single page. 
            All letter data - including content, styling, expiration settings, and passcode protection - is compressed and encoded directly into a shareable URL, eliminating the need for server-side storage. 
            A custom hash-based routing system handles navigation and decodes the letter data when the shared link is opened. 
            The application also supports user-added images, responsive layouts, and animated transitions across desktop and mobile devices. 
            Throughout development, I focused on creating an experience that balances personalization and visual storytelling with intuitive navigation and accessibility. 
            The result is a lightweight, client-side application that combines frontend development, interaction design, and creative problem-solving. `,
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
        video: "/love-letter-video.mp4",
        photo: "/love-letter-cover.png",
        link: "https://github.com/AllisonG399/love-letter",
        liveLink: "https://allisong399.github.io/love-letter/",
        caseStudy: "/caseStudy-LoveLetter.pdf",
    },
];