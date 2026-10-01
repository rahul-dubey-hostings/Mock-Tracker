import type { Exam, ExamSection, ExamStage } from "@/types";
type Section=[string,number,number,number,number,number?,boolean?,string?];
const stage=(id:string,name:string,duration:number, rows:Section[],notes?:string):ExamStage=>({id,name,duration,notes,sections:rows.map(([name,questions,marks,positiveMark,negativeMark,duration,qualifying,notes],i):ExamSection=>({id:`${id}-${i}`,name,questions,marks,positiveMark,negativeMark,duration,qualifying,notes}))});
const exam=(id:string,name:string,shortName:string,stages:ExamStage[]):Exam=>({id,name,shortName,stages});
const p=(q:number,m:number,pos:number,neg:number,t?:number):Section=>["",q,m,pos,neg,t];
export const SYSTEM_EXAMS:Exam[]=[
 exam("ibps-po-2026","IBPS PO","IBPS PO",[
  stage("prelims","Prelims",60,[["English",30,30,1,.25,20],["Quant",35,30,.857,.214,20],["Reasoning",35,40,1.143,.286,20]]),
  stage("mains-objective","Mains Objective",160,[["Reasoning",40,60,1.5,.375,45],["General/Banking Awareness",50,60,1.2,.3,35],["English",40,20,.5,.125,35],["Data Analysis & Interpretation",40,60,1.5,.375,45]]),
  stage("legacy-mains","Legacy Mains",0,[["Reasoning",45,60,60/45,60/180],["GA",40,40,1,.25],["English",35,40,40/35,40/140],["DA&I",35,60,60/35,60/140]])]),
 exam("sbi-po-2026","SBI PO","SBI PO",[stage("prelims","Prelims",60,[["English",40,40,1,.25,20],["Quant",30,30,1,.25,20],["Reasoning",30,30,1,.25,20]]),stage("mains-objective","Mains Objective",180,[["Reasoning & Computer",40,60,1.5,.375,50],["Data Analysis & Interpretation",30,60,2,.5,45],["General/Banking Awareness",60,60,1,.25,45],["English",40,20,.5,.125,40]])]),
 exam("ibps-clerk-2026","IBPS Clerk","IBPS Clerk",[stage("prelims","Prelims",60,[["English",30,30,1,.25,20],["Numerical Ability",35,35,1,.25,20],["Reasoning",35,35,1,.25,20]]),stage("mains","Mains",125,[["GA",40,50,1.25,.3125,20],["English",40,40,1,.25,35],["Reasoning & Computer",40,60,1.5,.375,35],["Quant",40,50,1.25,.3125,35]])]),
 exam("sbi-clerk-2026","SBI Clerk","SBI Clerk",[stage("prelims","Prelims",60,[["English",30,30,1,.25,20],["Numerical Ability",35,35,1,.25,20],["Reasoning",35,35,1,.25,20]]),stage("mains","Mains",160,[["GA",50,50,1,.25,35],["English",40,40,1,.25,35],["Quant",50,50,1,.25,45],["Reasoning & Computer",50,60,1.2,.3,45]])]),
 exam("rrb-po","IBPS RRB PO","RRB PO",[stage("prelims","Prelims",45,[["Reasoning",40,40,1,.25,25],["Quantitative Aptitude",40,40,1,.25,20]]),stage("mains","Mains",120,[["Reasoning",40,50,1.25,.3125,30],["Computer",40,20,.5,.125,15],["GA",40,40,1,.25,15],["English/Hindi",40,40,1,.25,30],["Quant",40,50,1.25,.3125,30]])]),
 exam("rrb-clerk","IBPS RRB Office Assistant","RRB Clerk",[stage("prelims","Prelims",45,[["Reasoning",40,40,1,.25,25],["Quantitative Aptitude",40,40,1,.25,20]]),stage("mains","Mains",120,[["Reasoning",40,50,1.25,.3125,30],["Computer",40,20,.5,.125,15],["GA",40,40,1,.25,15],["English/Hindi",40,40,1,.25,30],["Quant",40,50,1.25,.3125,30]])]),
 exam("rbi-grade-b","RBI Grade B - DR General","RBI Grade B",[stage("phase-1","Phase 1",120,[["General Awareness",80,80,1,.25,25],["Reasoning",60,60,1,.25,45],["English",30,30,1,.25,25],["Quant",30,30,1,.25,25]]),stage("esi","Phase 2 - Paper 1 ESI",30,[["ESI",30,50,1,.25,30,false,"Mixed +1/+2 and -0.25/-0.50 questions supported by future distribution data."]],"Mixed-value questions: record score with base values until detailed distribution is supplied."),stage("fm","Phase 2 - Paper 3 FM",30,[["FM",30,50,1,.25,30,false,"Mixed +1/+2 and -0.25/-0.50 questions supported by future distribution data."]])]),
 exam("lic-aao","LIC AAO - Generalist","LIC AAO",[stage("prelims","Prelims",60,[["Reasoning",35,35,1,0,20],["Quant",35,35,1,0,20],["English",30,30,1,0,20,true,"Qualifying section"]]),stage("mains","Mains",120,[["Reasoning",30,90,3,0,40],["GK/CA",30,60,2,0,20],["Data Analysis & Interpretation",30,90,3,0,40],["Insurance & Financial Awareness",30,60,2,0,20]])]),
 exam("ecgc-po","ECGC PO","ECGC PO",[stage("objective","Single Objective Exam",140,[["Reasoning",50,50,1,.25,40],["English",40,40,1,.25,30],["Computer",20,20,1,.25,10],["GA",40,40,1,.25,20],["Quant",50,50,1,.25,40]])]),
 exam("irdai-am","IRDAI Assistant Manager","IRDAI AM",[stage("phase-1","Phase 1",90,[["Reasoning",40,40,1,.25],["English",40,40,1,.25],["Quant",40,40,1,.25],["GA",40,40,1,.25]],"Composite timing")])
];
export const getExam=(id:string, custom:Exam[])=>[...SYSTEM_EXAMS,...custom].find(e=>e.id===id);
export const platforms=["Guidely","Testbook","Oliveboard","Adda247","PracticeMock","Smartkeeda"];
export const getStage=(exam:Exam|undefined,id:string)=>exam?.stages.find(s=>s.id===id);
