import type { SkillGroup, Stat } from "@/types/skills";

/* "At a Glance" headline numbers */
export const atAGlance: Stat[] = [
    { value: "3+", label: "Years building web and mobile applications" },
    { value: "1+", label: "Real world systems developed" },
    { value: "10+", label: "Key features shipped" },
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
        title: "Android",
        skills: [
            { name: "Android Studio" },
            { name: "Jetpack Compose" },
            { name: "Room (SQLite ORM)" },
            { name: "Kotlin Coroutines" },
        ],
    },
    {
        title: "Backend & Data",
        skills: [
            { name: "Spring Boot" },
            { name: "Spring Security" },
            { name: "Node.js" },
            { name: "RESTful APIs" },
            { name: "JPA" },
            { name: "Hibernate" },
            { name: "Flyway" },
            { name: "JSON" },
            { name: "MySQL" },
            { name: "MongoDB" },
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
            { name: "IntelliJ IDEA" },
            { name: "VS Code" },
            { name: "Vercel" },
            { name: "npm" },
            { name: "Maven" },
        ],
    },
];
