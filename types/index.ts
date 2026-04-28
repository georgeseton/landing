export interface Route {
  id: string;
  name: string;
  description: string | null;
  shape_category: string;
  activity_type: 'run' | 'cycle' | 'both';
  distance_km: number;
  elevation_gain_m: number | null;
  gpx_url: string;
  area: string;
  difficulty: 'easy' | 'moderate' | 'hard';
  tags: string[];
  created_at: string;
}

export type ActivityType = 'run' | 'cycle' | 'both' | 'all';
export type Difficulty = 'easy' | 'moderate' | 'hard' | 'all';
export type DistanceRange = 'all' | 'under5' | '5to10' | '10to20' | 'over20';

export interface RouteFilters {
  search: string;
  activityType: ActivityType;
  difficulty: Difficulty;
  distanceRange: DistanceRange;
}
