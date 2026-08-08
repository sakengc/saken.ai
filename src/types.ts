export type SubjectCategory = 'algebra' | 'calculus';

export type ProblemDifficulty = 'Easy' | 'Medium' | 'Hard' | 'AP Level';

export interface MathProblem {
  id: string;
  category: SubjectCategory;
  topic: string;
  title: string;
  statement: string;
  latexFormula: string;
  difficulty: ProblemDifficulty;
  keyConcepts: string[];
  suggestedSteps?: string[];
}

export type UnderstandingLevel = 'confused' | 'developing' | 'solid' | 'mastered';

export interface ChatMessage {
  id: string;
  sessionId: string;
  sender: 'student' | 'tutor' | 'system';
  text: string;
  timestamp: string;
  isHint?: boolean;
  evaluation?: {
    understandingLevel: UnderstandingLevel;
    misconceptionDetected?: string;
  };
}

export interface ChatSession {
  id: string;
  studentId: string;
  studentName: string;
  studentAvatar: string;
  problemId: string;
  problemTitle: string;
  category: SubjectCategory;
  topic: string;
  latexFormula: string;
  status: 'active' | 'solved' | 'stuck';
  messages: ChatMessage[];
  startTime: string;
  lastActiveTime: string;
  teacherNotes?: string;
  aiTeacherSummary?: {
    keyTakeaways: string;
    misconceptions: string[];
    masteryScore: number; // 0-100
    recommendedNextTopic: string;
    thinkingQuality: 'Superficial' | 'Developing' | 'Analytical' | 'Rigorous';
  };
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  gradeLevel: string;
  activeTopic: string;
  completedProblemsCount: number;
  totalSessionsCount: number;
  hintsRequestedCount: number;
  masteryScore: number; // 0-100
  strengths: string[];
  struggles: string[];
  lastActive: string;
}

export interface TeacherClassStats {
  totalStudents: number;
  activeSessions: number;
  avgMastery: number;
  studentsNeedingHelp: number;
}
