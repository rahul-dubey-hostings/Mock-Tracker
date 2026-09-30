export type Theme = "dark" | "amoled" | "light" | "emerald" | "violet" | "amber";
export type AttemptMode = "full" | "sectional";
export interface ExamSection { id: string; name: string; questions: number; marks: number; positiveMark: number; negativeMark: number; duration?: number; qualifying?: boolean; notes?: string; mixedMarks?: boolean; }
export interface ExamStage { id: string; name: string; duration: number; sections: ExamSection[]; notes?: string; }
export interface Exam { id: string; name: string; shortName: string; stages: ExamStage[]; isCustom?: boolean; notes?: string; }
export interface MockSectionResult { sectionId: string; sectionName: string; questions: number; correct: number; incorrect: number; unattempted: number; positiveMark: number; negativeMark: number; score: number; accuracy: number; attemptRate: number; }
export interface BaseRecord { id: string; recordVersion: 1; examId: string; examName: string; stageId: string; stageName: string; mode: AttemptMode; sectionResults: MockSectionResult[]; score: number; accuracy: number; attemptRate: number; percentile: number; rank?: number; totalCandidates?: number; createdAt: string; }
export interface Mock extends BaseRecord { kind: "mock"; date: string; platform: string; mockNumber?: string; title?: string; durationMinutes: number; }
export interface PYPRecord extends BaseRecord { kind: "pyp"; year: string; examDate: string; shift: "Shift 1" | "Shift 2" | "Shift 3" | "Shift 4" | "Consolidated"; }
export interface Countdown { id: string; name: string; targetAt: string; color: string; }
export interface AppSettings { theme: Theme; }
export interface AppData { mocks: Mock[]; pypRecords: PYPRecord[]; countdowns: Countdown[]; customExams: Exam[]; customPlatforms: string[]; settings: AppSettings; }
export interface BackupEnvelope { version: 1; exportedAt: string; appName: string; data: AppData; }
