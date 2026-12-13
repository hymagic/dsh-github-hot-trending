export type Period = 'daily' | 'weekly' | 'monthly';
export type ListMode = 'trending' | 'hot' | 'both';

export interface Insight {
  value: string;
  scenarios: string;
  source: 'readme' | 'description';
  readmeUrl?: string;
}

export interface TrendItem {
  rank: number;
  owner: string;
  repo: string;
  fullName: string;
  url: string;
  description: string;
  language: string;
  stars: number;
  starsText: string;
  delta: number;
  deltaLabel: string;
  deltaUnit: 'today' | 'week' | 'month' | 'unknown';
  builtBy: string[];
  insight?: Insight;
}

export interface TrendList {
  period: Period;
  label: string;
  url: string;
  fetchedAt: string;
  fromCache: boolean;
  count: number;
  items: TrendItem[];
}

export interface HotList {
  fetchedAt: string;
  fromCache: boolean;
  url: string;
  count: number;
  items: TrendItem[];
}

export interface TrendResult {
  fetchedAt: string;
  language: string;
  mode: ListMode;
  trending?: TrendList;
  hot?: HotList;
  warnings: string[];
}

