import type { ExamSection, MockSectionResult } from "@/types";
const n=(value:number)=>Number.isFinite(value)?value:0;
export const round=(value:number)=>Math.round((n(value)+Number.EPSILON)*100)/100;
export function calculateSection(section: ExamSection, correct: number, incorrect: number): MockSectionResult {
 const c=Math.max(0,n(correct)), i=Math.max(0,n(incorrect)), attempted=c+i;
 return { sectionId:section.id, sectionName:section.name, questions:section.questions, correct:c, incorrect:i, unattempted:Math.max(0,section.questions-attempted), positiveMark:section.positiveMark, negativeMark:section.negativeMark, score:round(c*section.positiveMark-i*section.negativeMark), accuracy:attempted?round(c/attempted*100):0, attemptRate:section.questions?round(attempted/section.questions*100):0 };
}
export function calculateSummary(results: MockSectionResult[], rank?: number, totalCandidates?: number) {
 const questions=results.reduce((s,r)=>s+r.questions,0), attempted=results.reduce((s,r)=>s+r.correct+r.incorrect,0), correct=results.reduce((s,r)=>s+r.correct,0);
 const validRank=rank!==undefined&&totalCandidates!==undefined&&rank>=1&&rank<=totalCandidates;
 return { score:round(results.reduce((s,r)=>s+r.score,0)), accuracy:attempted?round(correct/attempted*100):0, attemptRate:questions?round(attempted/questions*100):0, percentile:validRank&&totalCandidates?round(Math.max(0,Math.min(100,(totalCandidates-rank!)/totalCandidates*100))):0 };
}
export const formatNumber=(value:number)=>Number.isFinite(value)?value.toLocaleString("en-IN",{maximumFractionDigits:2}):"0";
export const formatPct=(value:number)=>`${formatNumber(value)}%`;
