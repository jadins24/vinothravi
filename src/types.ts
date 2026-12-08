export type Language = 'en' | 'ta';

export type PageId =
  | 'home'
  | 'about'
  | 'department'
  | 'budget'
  | 'welfare'
  | 'kumbakonam'
  | 'news'
  | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
  shortLabel: string;
}

export interface TimelineEntry {
  date: string;
  title: string;
  detail: string;
}

export interface HighlightCard {
  id: PageId;
  title: string;
  description: string;
  icon: 'budget' | 'waiver' | 'kumbakonam';
  imageAlt: string;
}

export interface BudgetPriority {
  title: string;
  description: string;
  icon: 'soil' | 'ai' | 'millet' | 'pulses' | 'seed';
}

export interface BudgetDepartmentRow {
  no: number;
  department: string;
  amount: number;
  formattedAmount: string;
}

export interface BudgetHighlightItem {
  label: string;
  amount: string;
}

export interface NewsArticle {
  id: string;
  date: string;
  headline: string;
  summary: string;
  sourceLabel: string;
  sourceNote: string;
  sourceUrl?: string;
}
