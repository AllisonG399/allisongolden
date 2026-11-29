export interface Course {
    name: string;
    description: string;
    concepts: string[];
}

export interface CourseCategory {
    name: string;
    img: string;
    courseList: Course[];
}

export interface CodecademyTrack {
    name: string;
    img: string;
    concepts: string[];
}
