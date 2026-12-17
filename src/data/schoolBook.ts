export interface SchoolLesson {
  number: string;
  title: string;
  page: number | null;
  endPage?: number;
  slugs: string[];
  sheets?: string[];
  source?: string;
  textbookId?: string;
  task?: string;
}

export interface SchoolBook {
  id: string;
  grade: number;
  title: string;
  source: string;
  note?: string;
  chapters: {title: string; lessons: SchoolLesson[]}[];
}
