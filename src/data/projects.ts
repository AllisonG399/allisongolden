import type { Project } from "@/types/project";

const boothBuddyTech = [
    { name: "Kotlin" },
    { name: "XML" },
    { name: "Room" },
    { name: "MVVM" },
    { name: "SQLite" },
    { name: "Kotlin Coroutines" },
    { name: "PdfDocument" },
    { name: "MPAndroidChart" },
    { name: "JUnit" },
    { name: "Android Studio" },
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

const abodeBaseTech = [
    { name: "Java 21" },
    { name: "Spring Boot" },
    { name: "Next.js" },
    { name: "Spring Security" },
    { name: "Spring Data JPA" },
    { name: "Bean Validation" },
    { name: "MySQL" },
    { name: "Flyway" },
    { name: "Maven" },
    { name: "OpenAPI" },
    { name: "React" },
    { name: "TypeScript" },
    { name: "Tailwind CSS" },
    { name: "ESLint" },
    { name: "JUnit" },
    { name: "Mockito" },
    { name: "MockMvc" },
    { name: "Testcontainers" },
    { name: "ArchUnit" },
    { name: "JaCoCo" },
    { name: "Playwright" },
    { name: "axe" },
    { name: "Docker" },
    { name: "GitHub Actions" },
    { name: "Dependabot" },
    { name: "TiDB Cloud" },
    { name: "Render" },
    { name: "Vercel" },
];

const loveLetterTech = [
    { name: "React" },
    { name: "JavaScript" },
    { name: "Vite" },
    { name: "CSS3" },
    { name: "Framer Motion" },
    { name: "Pako" },
    { name: "Canvas API" },
    { name: "Vitest" },
    { name: "GitHub Actions" },
];

export const projects: Project[] = [
    {
        id: "boothbuddy",
        name: "BoothBuddy",
        type: "Android App",
        detailShort:
            `An Android application that stores all its data on the device and helps independent booth vendors manage inventory, optimize pricing, track sales, and understand business performance through centralized data and reporting.`,
        detail: [
            `BoothBuddy started with a real problem: a booth vendor was pricing and tracking more than 800 items in a 50-page spreadsheet. Every new item meant working out a price by hand, and finding what had sold, or what had been sitting on the shelf too long, meant scrolling through pages of rows. I built BoothBuddy to replace that spreadsheet, and the vendor has used it every day for about a year.`,
            `The core of the app is the pricing calculator. Instead of applying a flat markup, it applies the vendor's profit margin to the item's cost, adds labor (time spent multiplied by the hourly rate), and then raises the total so the booth's commission comes out of the sale price instead of the vendor's profit. Booth rent is handled separately: the dashboard and monthly reports subtract it, so profit figures reflect what the vendor really keeps.`,
            `Day to day, the vendor adds items, logs sales, and checks stock both in the booth and in backstock. The app flags aging stock, items that have gone unsold for too long, so the vendor can decide what to mark down or rotate out. Monthly reports show sales, profit, and how fast each category sells, with charts built using MPAndroidChart, and both reports can be exported as PDFs using Android's PdfDocument.`,
            `The app is written in Kotlin with XML layouts and follows MVVM: activities and fragments handle only the display, ViewModels hold screen state and business logic, and a repository layer sits between them and the database. Everything is stored on the device using Room over SQLite, so the app works without a connection. With more than 800 items and a year of sales history, I tuned the queries so that filtering and totals are done in the database rather than in memory, and database work runs in coroutines to keep the interface responsive. Because the vendor depends on that data, the database has gone through seven schema versions using Room migrations, and the app includes backup and restore, with each backup recording the app and schema version so it can be restored safely.`,
            `Pricing and profit are the calculations the vendor relies on most, so they are covered by unit tests, along with tests for the ViewModels, the database queries, and each schema migration. BoothBuddy is at version 1.0 and in daily use. Next, I plan to build screens for features the database already supports: mileage, receipts, time logs, inventory audits, and transfers between booth and backstock. Longer term, I'd like to add cloud sync and take the app beyond Android.`,
        ],
        skills: boothBuddyTech,
        achievements: [
            {
                id: "1",
                desc: `Replaced a vendor's 50-page pricing spreadsheet with an Android app that has been in daily use for about a year, managing more than 800 items`
            },
            {
                id: "2",
                desc: `Designed a pricing calculator that sets selling prices from item cost, profit margin, and labor time and rate, then adjusts for the booth's commission so it doesn't eat into profit`
            },
            {
                id: "3",
                desc: `Structured the app with MVVM, using ViewModels and a repository layer to keep business logic out of activities and fragments`
            },
            {
                id: "4",
                desc: `Kept the app responsive with 800+ items and a year of sales history by moving filtering and totals into Room queries and running database work in coroutines`
            },
            {
                id: "5",
                desc: `Moved the database through seven schema versions with Room migrations, and added backup and restore that records the app and schema version, so no real data was lost`
            },
            {
                id: "6",
                desc: `Built monthly sales and category reports with MPAndroidChart charts and PDF export, plus aging-stock alerts for both booth and backstock inventory`
            },
            {
                id: "7",
                desc: `Covered the pricing and profit calculations, ViewModels, database queries, and schema migrations with automated tests`
            }
        ],
        video: "/projects/boothbuddy/boothbuddy-video.mp4",
        videoDescription:
            `A screen recording of BoothBuddy running on an Android phone. It walks through the main screens: managing inventory, working out a selling price with the Quick Pricing Calculator, and viewing sales reports and business insights. There is no narration, only background music.`,
        photo: "/projects/boothbuddy/boothbuddy-cover.png",
        photoWidth: 2560,
        photoHeight: 1440,
        link: "",
        liveLink: "",
        caseStudy: "/projects/boothbuddy/case-study-boothbuddy.pdf"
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
                desc: `Wrote 613 JUnit tests and GitHub Actions workflows that run tests and code-quality checks and build the Windows installer, and recorded design choices in 18 architecture decision records`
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
        id: "abodebase",
        name: "AbodeBase",
        type: "Full-Stack Web Application",
        inProgress: true,
        detailShort:
            `A technology learning platform, currently in development, that will bring structured courses, short lessons, and study tools together in one place. The accounts API is built and running on a trial deployment, and the website's design system is in progress.`,
        detail: [
            `AbodeBase is a learning platform for college students and anyone learning technology. The idea came from my own experience: while learning software development, I often wished I had known one topic before starting another. Explanations, courses, and study tools usually live on separate sites, so AbodeBase is designed to bring them together and show learners where to start and what comes next.`,
            `The project is in active development. So far I have built and deployed the accounts API, planned the content model, and designed the home, course, lesson, and admin editor screens. The website can already reach the API, and I am now building its colors, fonts, and shared components, so the cover image and video show interactive design mockups rather than the finished product.`,
            `The API is written in Java 21 and Spring Boot and organized as a modular monolith, with MySQL for storage and Flyway managing database migrations. It supports registration, login with a username or email, and account deletion with a 30-day window to change your mind. The admin can view, disable, and re-enable accounts, and disabling one also ends that person's active sessions. The website sends its requests through its own address to the API, and its TypeScript types are generated from the API's OpenAPI description, so the two cannot quietly drift apart.`,
            `Security decisions came first because the same login will protect the publishing tools. Login uses server-side sessions with a secure, HTTP-only cookie instead of tokens in browser storage, every change is protected against cross-site request forgery, passwords are hashed with BCrypt, and repeated login and registration attempts are limited. Nobody, including the admin, can change another person's username, email, or password, and sign-ups stay switched off on the live site until learner accounts are ready.`,
            `I set up checks so the project stays reliable as it grows. Every pull request runs 109 automated tests, with the integration tests using a fresh MySQL database in Docker, plus a code coverage minimum, architecture rules that keep each part of the code in its own area, and linting and formatting checks. A trial version runs on Render, TiDB Cloud, and Vercel, and I record each major technical decision in an architecture decision record.`,
            `Lessons will be built from blocks, such as text, code, images, key words, and quizzes, in a drag-and-drop editor, so publishing never requires a code change. A lesson can be reused in several courses, and edits to a published lesson will stay private until they are published. Learners will be able to read without an account, and the planned signature feature lets signed-in learners highlight a sentence and turn it into a flashcard.`,
            `Next, I am finishing the design system and building the admin login screen, then courses, lessons, and the block editor for the first public release. Flashcards, learner accounts, progress tracking, search, and learning paths will follow.`,
        ],
        skills: abodeBaseTech,
        achievements: [
            {
                id: "1",
                desc: `Built a Spring Boot REST API for registration, login, account deletion, and admin user management, backed by MySQL and versioned Flyway migrations`
            },
            {
                id: "2",
                desc: `Implemented session-based authentication with Spring Security, BCrypt password hashing, role-based access, and CSRF protection`
            },
            {
                id: "3",
                desc: `Limited repeated login and registration attempts, and ended a user's active sessions when the admin disables their account`
            },
            {
                id: "4",
                desc: `Wrote 109 unit and integration tests with JUnit, Mockito, and MockMvc, running the integration tests against a fresh MySQL database in Docker with Testcontainers`
            },
            {
                id: "5",
                desc: `Designed a content model in which one lesson can be reused across several courses and draft edits stay separate from what readers see`
            },
            {
                id: "6",
                desc: `Designed the logo, visual style, and interactive mockups for the public site and the drag-and-drop lesson editor`
            },
            {
                id: "7",
                desc: `Recorded the main technical choices, including content structure, hosting, module boundaries, and the API contract, in 12 architecture decision records`
            },
            {
                id: "8",
                desc: `Set up GitHub Actions to check every pull request: tests, a code coverage minimum, architecture rules with ArchUnit, linting, formatting, the website build, and Playwright end-to-end tests, including sign-in and accessibility checks with axe`
            },
            {
                id: "9",
                desc: `Generated the website's TypeScript types from the API's OpenAPI description, so a mismatch between the API and the website fails the build`
            },
            {
                id: "10",
                desc: `Deployed a trial version with the API in Docker on Render, the database on TiDB Cloud over a verified TLS connection, and the website on Vercel`
            },
        ],
        video: "/projects/abodebase/abodebase-video.mp4",
        videoDescription:
            `A 69-second design preview of AbodeBase, using interactive mockups rather than the finished site. It shows the home page, a course outline, a lesson with a vocabulary definition and a quiz, a highlighted sentence becoming a flashcard, and a block being dragged in the lesson editor before publishing. It ends with what is built so far and what comes next. There is no sound.`,
        photo: "/projects/abodebase/abodebase-cover.png",
        photoWidth: 2560,
        photoHeight: 1440,
        link: "https://github.com/AllisonG399/AbodeBase",
        liveLink: "",
        caseStudy: "",
    },
    {
        id: "lovestory",
        name: "Love Letter",
        type: "Interactive Web Application",
        detailShort:
            `An interactive web app for creating personalized, shareable love letters with custom styling, animations, and story-style scenes. Each letter is compressed into its own time-limited link, so it can be shared without a server.`,
        detail: [
            `Love Letter turns a simple message into something the recipient experiences rather than just reads. The sender chooses between a short static card and a story-style letter, then customizes the content, theme, animations, and personal memories with photos. The story version guides the recipient through a series of animated scenes, revealing the letter one part at a time instead of all on one page.`,
            `There is no back end. All of a letter's data, including its content, styling, passcode, and expiration date, is compressed with Pako and encoded into the shareable link. A custom hash-based router handles navigation and decodes the letter when the link is opened. Every letter requires a passcode of at least four characters and expires after 1, 3, or 7 days. Photos are resized and compressed in the browser so they fit inside the link.`,
            `I focused on making the experience feel personal while keeping it easy to follow on both desktop and mobile. Building it without a server taught me how much data a URL can realistically carry, and how to design around that limit.`,
        ],
        skills: loveLetterTech,
        achievements: [
            {
                id: "1",
                desc: `Built a fully client-side application that compresses, encodes, and decodes user-generated content into shareable URLs without requiring backend storage`
            },
            {
                id: "2",
                desc: `Designed two experiences, a short static card and an interactive story, each with customizable content, themes, animations, and memories`
            },
            {
                id: "3",
                desc: `Wrote 24 unit tests with Vitest and set up GitHub Actions to run linting, tests and the build on every pull request`
            },
            {
                id: "4",
                desc: `Required a passcode (at least 4 characters) and an expiration of 1, 3, or 7 days for every letter, checked in the browser when the link is opened`
            },
            {
                id: "5",
                desc: `Developed custom hash-based routing to manage navigation and encoded card data without relying on a traditional routing library`
            },
            {
                id: "6",
                desc: `Created animated scene transitions and interactive elements using Framer Motion to support the storytelling experience`
            },
            {
                id: "7",
                desc: `Built responsive layouts with reduced-motion support, screen-reader announcements, and dialogs that manage keyboard focus`
            },
            {
                id: "8",
                desc: `Resized and compressed user-added photos in the browser with the Canvas API so they fit inside the shareable link`
            },
        ],
        video: "/projects/love-letter/loveletter-video.mp4",
        videoDescription:
            `A screen recording of the Love Letter web app. It shows a letter being created and customized with a theme, animations, and memories, then opened from its shareable link and played through as an interactive story, one scene at a time. There is no narration, only background music.`,
        photo: "/projects/love-letter/loveletter-cover.png",
        photoWidth: 2560,
        photoHeight: 1440,
        link: "https://github.com/AllisonG399/love-letter",
        liveLink: "https://allisong399.github.io/love-letter/",
        caseStudy: "/projects/love-letter/case-study-loveletter.pdf",
    },
];
