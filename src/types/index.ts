export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Skill {
  name: string;
  level: 'beginner' | 'intermediate' | 'expert';
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: 'beginner' | 'intermediate' | 'expert';
  skill: string;
}

export interface Assessment {
  questions: Question[];
  answers: number[];
  score: number;
  completed: boolean;
}

export interface InternshipApplication {
  educationLevel: string;
  collegeName: string;
  course: string;
  skills: string[];
  interestedSector: string;
  location: string;
}

export interface Internship {
  id: string;
  companyName: string;
  title: string;
  location: string;
  locationType: string;
  careerPath: string;
  duration: string;
  extraSkills: string[];
  description: string;
}