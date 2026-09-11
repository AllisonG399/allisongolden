export type Tech = {
    name: string;
};

export type Achievement = {
    id: string;
    desc: string;
};

export type Project = {
    id: string;
    name: string;
    type: string;
    detailShort: string;
    detail: string;
    skills: Tech[];
    achievements: Achievement[];
    video: string;
    photo: string;
    link: string;
    liveLink: string;
    caseStudy: string;
};