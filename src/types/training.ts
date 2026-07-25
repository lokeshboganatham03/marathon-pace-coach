export interface TrainingPlan {

  id?: number;

  week: number;

  dateRange: string;

  day: string;

  workout: string;

  distance: number;

  pace: string;

  type: string;

  completed: boolean;

  completedDate?: string;

}