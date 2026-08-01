declare type Lesson = {
  id: number;
  title: string;
  locked?: boolean;
  questions?: number;
  duration?: string;
};

declare type Week = {
  id: number;
  title: string;
  description: string;
  lessons: Lesson[];
};