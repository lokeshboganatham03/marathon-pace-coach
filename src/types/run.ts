export interface Run {

  id?: number;

  date: string;

  distance: number;

  duration: number; // seconds

  pace: string;

  heartRate?: number;

  shoes?: string;

  notes?: string;

}