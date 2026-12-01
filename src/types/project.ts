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
    /* One entry per paragraph */
    detail: string[];
    skills: Tech[];
    achievements: Achievement[];
    video: string;
    /* Text alternative for the demo video (the videos have no narration, only background music) */
    videoDescription: string;
    photo: string;
    /* Intrinsic pixel size of the photo file, used by next/image */
    photoWidth: number;
    photoHeight: number;
    link: string;
    liveLink: string;
    caseStudy: string;
    /* Shows the "In Progress" badge in the card header */
    inProgress?: boolean;
};