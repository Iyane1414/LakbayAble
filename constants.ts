
import { Place, AccessibilityLevel } from './types';

export const PLACES: Place[] = [
  {
    id: 'sm-bicutan',
    name: 'SM City Bicutan',
    address: 'Doña Soledad Ave, Parañaque, Metro Manila',
    category: 'Mall',
    accessibilityLevel: AccessibilityLevel.Full,
    score: 89,
    images: [
      'https://picsum.photos/seed/sm-bicutan-1/800/600',
      'https://picsum.photos/seed/sm-bicutan-2/800/600',
      'https://picsum.photos/seed/sm-bicutan-3/800/600',
    ],
    aiAnalysis: {
      ramp: true,
      elevator: true,
      steps: false,
      wideDoor: true,
    },
    reviews: [
      {
        id: 1,
        author: '@AnaCruz',
        avatar: 'https://i.pravatar.cc/150?u=anacruz',
        rating: 4.7,
        comment: 'Easy to enter with wheelchair, wide doors near Gate 3. Elevators are spacious.',
        isVerified: true,
      },
      {
        id: 2,
        author: '@JuanD',
        avatar: 'https://i.pravatar.cc/150?u=juand',
        rating: 4.5,
        comment: 'Most areas are accessible but some smaller shops have narrow entrances. Overall a good experience.',
        isVerified: false,
      },
    ],
  },
  {
    id: 'jollibee-sucat',
    name: 'Jollibee Sucat',
    address: 'Dr Arcadio Santos Ave, Parañaque, Metro Manila',
    category: 'Restaurant',
    accessibilityLevel: AccessibilityLevel.Partial,
    score: 72,
    images: [
      'https://picsum.photos/seed/jollibee-sucat/800/600',
    ],
    aiAnalysis: {
      ramp: true,
      elevator: false,
      steps: false,
      wideDoor: true,
    },
    reviews: [
      {
        id: 3,
        author: '@MariaR',
        avatar: 'https://i.pravatar.cc/150?u=mariar',
        rating: 4.0,
        comment: 'Has a good ramp at the entrance but the restroom is a bit tight to navigate.',
        isVerified: true,
      },
    ],
  },
  {
    id: 'paranaque-hospital',
    name: 'The Premier Medical Center',
    address: 'Amvel Business Park, Parañaque, Metro Manila',
    category: 'Hospital',
    accessibilityLevel: AccessibilityLevel.Full,
    score: 95,
    images: [
      'https://picsum.photos/seed/paranaque-hospital/800/600',
    ],
    aiAnalysis: {
      ramp: true,
      elevator: true,
      steps: false,
      wideDoor: true,
    },
    reviews: [
       {
        id: 4,
        author: '@CarlosP',
        avatar: 'https://i.pravatar.cc/150?u=carlosp',
        rating: 5.0,
        comment: 'Very accessible facilities. All departments are reachable via ramps or large elevators.',
        isVerified: true,
      },
    ],
  },
  {
    id: 'local-cafe',
    name: 'Local Grounds Cafe',
    address: ' Aguirre Ave, BF Homes, Parañaque',
    category: 'Restaurant',
    accessibilityLevel: AccessibilityLevel.Unknown,
    score: 55,
     images: [
      'https://picsum.photos/seed/local-cafe/800/600',
    ],
    aiAnalysis: {
      ramp: false,
      elevator: false,
      steps: true,
      wideDoor: false,
    },
    reviews: [],
  },
];
