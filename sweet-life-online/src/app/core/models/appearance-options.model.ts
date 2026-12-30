export interface Option {
  value: string;
  label: string;
}

export const BODY_OPTIONS: Option[] = [
  { value: 'body_01', label: 'Design 1' },
  { value: 'body_02', label: 'Design 2' },
  { value: 'body_03', label: 'Design 3' }
];

export const HAIR_OPTIONS: Option[] = [
  { value: 'hair_01', label: 'Short' },
  { value: 'hair_02', label: 'Medium' },
  { value: 'hair_03', label: 'Long' },
  { value: 'hair_04', label: 'Curly' },
  { value: 'hair_05', label: 'Bald' }
];

export const OUTFIT_OPTIONS: Option[] = [
  { value: 'outfit_01', label: 'Casual' },
  { value: 'outfit_02', label: 'Sporty' },
  { value: 'outfit_03', label: 'Formal' },
  { value: 'outfit_04', label: 'Adventurous' }
];

export const ACCESSORY_OPTIONS: Option[] = [
  { value: 'none', label: 'None' },
  { value: 'glasses', label: 'Glasses' },
  { value: 'hat', label: 'Hat' },
  { value: 'scarf', label: 'Scarf' }
];

export const SKIN_COLORS = ['#f9d7b5', '#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#5c3a21'];
export const HAIR_COLORS = ['#1c1c1c', '#3b2f2f', '#6b4423', '#b5651d', '#e6c36a', '#b0b0b0', '#a83232'];