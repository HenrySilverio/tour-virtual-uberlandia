export interface TouristSpot {
  id: string;
  name: string;
  description: string;
  historicalInfo: string;
  image: string;
  videoUrl?: string;
  location: string;
  yearBuilt?: number;
}

export interface TimelineEvent {
  id: string;
  year: number;
  title: string;
  description: string;
  category: 'foundation' | 'culture' | 'architecture' | 'development';
  icon?: string;
}

export interface NavigationItem {
  name: string;
  href: string;
  icon?: string;
}

