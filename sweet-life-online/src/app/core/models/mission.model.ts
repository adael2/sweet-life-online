import { StatType } from './character.model';

export type MissionDifficulty = 'Easy' | 'Medium' | 'Hard' | 'Epic';
export type MissionStatus = 'Active' | 'Completed' | 'Failed' | 'Archived';

export interface Mission {
  id: number;
  title: string;
  description: string | null;
  category: StatType;
  difficulty: MissionDifficulty;
  status: MissionStatus;
  xpReward: number;
  dueDate: string | null;
  createdAt: string;
  completedAt: string | null;
  parentMissionId: number | null;
  subMissionsTotal: number;
  subMissionsCompleted: number;
}

export interface CreateMissionRequest {
  title: string;
  description?: string | null;
  category: StatType;
  difficulty: MissionDifficulty;
  dueDate?: string | null;
  parentMissionId?: number | null;
}

export interface MissionFilters {
  status?: MissionStatus | '';
  category?: StatType | '';
  parentId?: number;
}