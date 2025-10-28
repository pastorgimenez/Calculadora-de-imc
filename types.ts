
export type Gender = 'male' | 'female' | '';

export interface BMIResult {
  value: number;
  category: string;
  description: string;
  color: string;
  recommendations: string[];
}

export interface BMICategory {
  range: string;
  label: string;
}