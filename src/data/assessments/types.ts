export type QuestionType = 'mcq' | 'technical' | 'scenario' | 'practical';
export type DifficultyLevel = 'foundational' | 'intermediate' | 'advanced';

export interface AssessmentQuestion {
  id: string;
  type: QuestionType;
  difficulty: DifficultyLevel;
  topic: string;
  marks: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface StageAssessmentModule {
  stageNumber: 1 | 2 | 3;
  stageCode: string;
  title: string;
  duration: string;
  subtitle: string;
  overview: string;
  activities: string[];
  deliverable: string;
  aiTutorRole: string;
  aiTutorPrompt: string;
  passScore: number;
  questions: AssessmentQuestion[];
}

export interface RoleLearningProgram {
  roleId: string;
  roleTitle: string;
  stages: [StageAssessmentModule, StageAssessmentModule, StageAssessmentModule];
}
