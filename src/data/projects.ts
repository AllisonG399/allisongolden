import type { Project } from "../types/project";

const boothBuddyTech = [
    { name: "Kotlin" },
    { name: "XML" },
    { name: "Room DB" },
    { name: "test" },
];

const loveLetterTech = [
    { name: "JavaScript" },
    { name: "HTML" },
    { name: "CSS" },
    { name: "React" },
    { name: "Vite" },
    { name: "Client-side data encoding/decoding" },
    { name: "Custom hash routing" },
    { name: "Responsive design" },
    { name: "Animation systems" },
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
        liveLink: ""
    },

    {
        id: "lovestory",
        name: "Love Letter",
        type: "Interactive Web Application",
        detailShort:
            `An intereactive web application that allows users to create personalized, shareable love letters with custom styling, animations, and security features.
            Each letter is encoded into a unique URL, enabling secure, time-limited access without requiring a backend.`,
        detail:
            `This project is a dynamic web application designed to transform simple messages into personalized, interactive experiences.
                Users can create either static cards or fully interactive story-style letters, customizing content, visual themes, animations, and emotional tone.
                The application encodes all letter data—including content, styling, expiration settings, and password protection—directly into a shareable URL, eliminating the need for server-side storage.
                A custom hash-based routing system enables seamless navigation and decoding of encoded data on load.
                The interface is fully responsive, supporting both desktop and mobile interactions with smooth animations and transitions.
                The result is a lightweight yet feature-rich platform that combines personalization, privacy, and creative expression.`,
        skills: loveLetterTech,
        achievements: [
            {
                id: "1",
                desc: `Build a fully client-side application that encodes and decodes user-generated content into secure, shareable URLs without backend infrastructure`
            },
            {
                id: "2",
                desc: `Designed a dynamic UI supporting both static and interactive 'story' modes with customizable animations, themes, and user inputs`
            },
            {
                id: "3",
                desc: `Implemented password protection and expiration logic within encoded data for secure, time-limited access`
            },
            {
                id: "4",
                desc: `Developed custom hash-based routing to manage navigation and state without traditional routing libraries`
            },
            {
                id: "5",
                desc: `Created a responsive, animation-rich experience optimized for both desktop and mobile devices`
            }
        ],
        video: "/test_video_2.mp4",
        photo: "/love-letter-cover.png",
        link: "https://github.com/AllisonG399/valentines-story",
        liveLink: "https://allisong399.github.io/love-letter/?skipIntro=true"
    },
];