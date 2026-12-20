export type StatType = 'Health' | 'Finance' | 'Knowledge' | 'Social' | 'Home';

export interface Appearance {
  body: string;
  hair: string;
  outfit: string;
  accessory: string;
  skinColor: string;
  hairColor: string;
}

export interface Stat {
  type: StatType;
  value: number;
  xp: number;
}

export interface Character {
  id: number;
  name: string;
  level: number;
  totalXp: number;
  xpForCurrentLevel: number;
  xpForNextLevel: number;
  appearance: Appearance;
  stats: Stat[];
}

export interface CreateCharacterRequest {
  name: string;
  appearance: Appearance;
}