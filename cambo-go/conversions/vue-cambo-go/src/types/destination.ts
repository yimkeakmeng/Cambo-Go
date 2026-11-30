export type DestinationCategory =
  | 'Historical'
  | 'Cultural'
  | 'Natural'
  | 'Beach'
  | 'Adventure';

export type DiscoveryTier = 'All' | 'Popular' | 'Hidden Gem';

export type PageRoute = 'home' | 'destinations' | 'detail' | 'about' | 'contact';

export type SvgPlateType =
  | 'plate-temple'
  | 'plate-river'
  | 'plate-heritage'
  | 'plate-highlands'
  | 'plate-coast';

export interface Destination {
  id: string;
  slug: string;
  name: string;
  khmerTitle: string;
  province: string;
  region: string;
  category: DestinationCategory;
  isFeatured: boolean;
  isHiddenGem: boolean;
  imageUrl?: string;
  svgPlateType: SvgPlateType;
  coordinates: string;
  bestSeason: string;
  suggestedDuration: string;
  gettingThere: string;
  summary: string;
  description: string[];
  activities: string[];
  highlights: string[];
}

export interface ContactInquiry {
  fullName: string;
  email: string;
  destination: string;
  message: string;
}
