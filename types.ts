
export enum View {
  Home,
  Map,
  Details,
  Add,
  Profile,
}

export enum AccessibilityLevel {
  Full = "Fully Accessible",
  Partial = "Partially Accessible",
  None = "Not Accessible",
  Unknown = "Needs Verification",
}

export interface AIFeatures {
  ramp: boolean;
  elevator: boolean;
  steps: boolean;
  wideDoor: boolean;
}

export interface Review {
  id: number;
  author: string;
  avatar: string;
  rating: number;
  comment: string;
  isVerified: boolean;
}

export interface Place {
  id: string;
  name: string;
  address: string;
  category: string;
  accessibilityLevel: AccessibilityLevel;
  score: number;
  images: string[];
  aiAnalysis: AIFeatures;
  reviews: Review[];
}

export interface AIAnalysisResult {
    ramp: { present: boolean; confidence: number };
    stairs: { present: boolean; confidence: number };
    doorWidthCm: { value: number | null; confidence: number };
}
