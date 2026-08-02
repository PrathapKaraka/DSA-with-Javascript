export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct option
  explanation: string;
}

export interface ContentSection {
  heading?: string;
  content: string;
  codeExample?: string;
  visualizerType?: 'sorting' | 'two-pointers' | 'stack-queue' | 'binary-search';
}

export interface SubModule {
  id: string;
  title: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  tags?: string[];
  timeComplexity?: string;
  spaceComplexity?: string;
  sections: ContentSection[];
  quiz?: QuizQuestion[];
}

export interface Module {
  id: string;
  title: string;
  icon: string;
  subModules: SubModule[];
}
