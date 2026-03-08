export type BranchName = "AI" | "Cyber Security" | "Development";

export interface GradesInput {
  gender: "Female" | "Male";
  age: number;
  note_20: number;
  moy_langues1: number;
  moy_compnum: number;
  moy_poo: number;
  moy_si_bd1: number;
  moy_progsys1: number;
  moy_reseaux1: number;
  moy_outilsdev1: number;
  java: number;
  python: number;
  moy_langues2: number;
  moy_compcult: number;
  moy_mathsappliq: number;
  moy_outilsdev2: number;
  moy_si_bd2: number;
  moy_approchesci: number;
  moy_reseaux2: number;
}

export interface EngagementProfile {
  engagement_level: number;
  interests: string[];
  preferred_branch?: BranchName | null;
  skills: string[];
  environment?: string | null;
}

export interface EduPathRequest {
  student_id?: string | null;
  grades: GradesInput;
  engagement: EngagementProfile;
}

export interface BranchProbability {
  name: BranchName;
  probability: number;
}

export interface PredictionResult {
  branches: BranchProbability[];
}

export interface CareerDNADimension {
  id: string;
  label: string;
  score: number;
  description: string;
}

export interface TimelinePoint {
  year_offset: number;
  label: string;
  description: string;
  graduation_chance: number;
  job_probability: number;
  expected_salary: number;
  difficulty: number;
}

export interface DigitalTwinPath {
  branch: BranchName;
  title: string;
  summary: string;
  difficulty_level: "low" | "medium" | "high";
  estimated_graduation_success: number;
  job_probability: number;
  salary_range: { min: number; max: number };
  timeline: TimelinePoint[];
}

export interface CareerMapNode {
  id: string;
  label: string;
  type: "branch" | "role";
  branch?: BranchName;
  emphasis: number;
}

export interface CareerMapEdge {
  source: string;
  target: string;
  strength: number;
}

export interface CareerMap {
  nodes: CareerMapNode[];
  edges: CareerMapEdge[];
}

export interface RecommendationItem {
  id: string;
  label: string;
  type: "skill" | "course" | "certification" | "experience";
  branch?: BranchName;
  description: string;
  priority: number;
}

export interface RecommendationBundle {
  skills: RecommendationItem[];
  courses: RecommendationItem[];
  certifications: RecommendationItem[];
  experiences: RecommendationItem[];
}

export interface Explanation {
  title: string;
  details: string;
  factors: Record<string, number>;
}

export interface ExplanationBundle {
  summary: Explanation;
  fairness_and_ethics: Explanation;
  limitations: Explanation;
}

export interface EduPathResponse {
  primary_branch: BranchName;
  predictions: PredictionResult;
  career_dna: CareerDNADimension[];
  digital_twins: DigitalTwinPath[];
  career_map: CareerMap;
  recommendations: RecommendationBundle;
  explanations: ExplanationBundle;
  raw_input: EduPathRequest;
}

