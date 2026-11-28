import type { Tech } from "@/types/project";

/* A technology shown with its logo (Hero marquee) */
export type TechLogo = {
    name: string;
    img: string;
};

/* A titled group of skills (Expertise "Core stack" cards) */
export type SkillGroup = {
    title: string;
    skills: Tech[];
};

/* A headline number with a caption (Expertise "At a Glance" cards) */
export type Stat = {
    value: string;
    label: string;
};
