import { StatType } from './character.model';
import { MissionDifficulty, MissionStatus } from './mission.model';

export const STAT_LABELS: Record<StatType, string> = {
  Health: 'Health',
  Finance: 'Finance',
  Knowledge: 'Knowledge',
  Social: 'Social',
  Home: 'Home'
};

export const DIFFICULTY_LABELS: Record<MissionDifficulty, string> = {
  Easy: 'Easy',
  Medium: 'Medium',
  Hard: 'Hard',
  Epic: 'Epic'
};

// Mismos valores que GameRules.XpForDifficulty en la API (solo para mostrar en el formulario)
export const DIFFICULTY_XP: Record<MissionDifficulty, number> = {
  Easy: 10,
  Medium: 30,
  Hard: 75,
  Epic: 200
};

export const STATUS_LABELS: Record<MissionStatus, string> = {
  Active: 'Active',
  Completed: 'Completed',
  Failed: 'Failed',
  Archived: 'Archived'
};

export const CATEGORIES = Object.keys(STAT_LABELS) as StatType[];
export const DIFFICULTIES = Object.keys(DIFFICULTY_LABELS) as MissionDifficulty[];