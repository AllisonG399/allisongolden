import type { SkillGroup, Stat } from "@/types/skills";

/* "At a Glance" headline numbers */
export const atAGlance: Stat[] = [
    { value: "3+", label: "Years learning and building apps" },
    { value: "1 yr", label: "BoothBuddy in daily use by a real business" },
    { value: "600+", label: "Commits since 2023" },
    { value: "613+", label: "Automated tests in Sonorune" },
];

/* "Core stack" cards, rendered in this order */
export const coreStack: SkillGroup[] = [
    {
        title: "Languages",
        skills: [
            { name: "Java" },
            { name: "Kotlin" },
            { name: "JavaScript" },
            { name: "TypeScript" },
            { name: "SQL" },
            { name: "HTML5" },
            { name: "CSS3" },
            { name: "XML" },
        ],
    },
    {
        title: "Web",
        skills: [
            { name: "React" },
            { name: "Next.js" },
            { name: "Vite" },
            { name: "Tailwind CSS" },
            { name: "Bootstrap" },
            { name: "Framer Motion" },
        ],
    },
    {
        title: "Android & Desktop",
        skills: [
            { name: "Android XML Views" },
            { name: "Material Components" },
            { name: "Room (SQLite ORM)" },
            { name: "Kotlin Coroutines" },
            { name: "StateFlow" },
            { name: "JavaFX" },
        ],
    },
    {
        title: "Backend & Data",
        skills: [
            { name: "Spring Boot" },
            { name: "Spring Security" },
            { name: "Node.js" },
            { name: "RESTful APIs" },
            { name: "JPA / Hibernate" },
            { name: "Flyway" },
            { name: "JSON" },
            { name: "MySQL" },
            { name: "SQLite" },
        ],
    },
    {
        title: "Architecture & Testing",
        skills: [
            { name: "MVVM" },
            { name: "Clean Architecture" },
            { name: "OOP Principles" },
            { name: "MVC" },
            { name: "Agile Development" },
            { name: "JUnit" },
            { name: "Unit Testing" },
            { name: "Integration Testing" },
        ],
    },
    {
        title: "Tools",
        skills: [
            { name: "Git" },
            { name: "GitHub" },
            { name: "GitHub Actions" },
            { name: "Gradle" },
            { name: "Maven" },
            { name: "npm" },
            { name: "Android Studio" },
            { name: "IntelliJ IDEA" },
            { name: "VS Code" },
            { name: "Vercel" },
        ],
    },
];
