
import { LandParcel } from './types';

export const MOCK_PARCELS: LandParcel[] = [
  {
    id: '1',
    name: 'Greenwood Heights Extension',
    location: 'Cambridge, UK',
    size: '4.2 Acres',
    aiScore: 88,
    factors: {
      planningHistory: 92,
      infrastructure: 85,
      environmentalRisk: 15, // 15 risk = good
      marketDemand: 95,
      topography: 80,
    },
    coordinates: { lat: 52.2053, lng: 0.1218 },
    status: 'High Potential',
    description: 'A brownfield site with high potential for residential development. Proximity to transit is a major driver.'
  },
  {
    id: '2',
    name: 'Old Mill Industrial Park',
    location: 'Reading, UK',
    size: '12.5 Acres',
    aiScore: 64,
    factors: {
      planningHistory: 45,
      infrastructure: 70,
      environmentalRisk: 60,
      marketDemand: 80,
      topography: 55,
    },
    coordinates: { lat: 51.4543, lng: -0.9781 },
    status: 'Medium Potential',
    description: 'Historical industrial use poses environmental challenges. Moderate planning success rate in the area.'
  },
  {
    id: '3',
    name: 'Brookside Meadow',
    location: 'Oxford, UK',
    size: '1.8 Acres',
    aiScore: 32,
    factors: {
      planningHistory: 20,
      infrastructure: 30,
      environmentalRisk: 90,
      marketDemand: 60,
      topography: 10,
    },
    coordinates: { lat: 51.7520, lng: -1.2577 },
    status: 'Low Potential',
    description: 'High flood risk zone with significant topographical constraints for large scale build.'
  }
];

export const MODEL_NAME = 'gemini-3-flash-preview';
