
export interface LandParcel {
  id: string;
  name: string;
  location: string;
  size: string; // e.g. "2.4 Acres"
  aiScore: number;
  factors: {
    planningHistory: number;
    infrastructure: number;
    environmentalRisk: number;
    marketDemand: number;
    topography: number;
  };
  coordinates: { lat: number; lng: number };
  status: 'High Potential' | 'Medium Potential' | 'Low Potential';
  description: string;
}

export interface ExplainabilityData {
  summary: string;
  impactFactors: { name: string; value: number; weight: number; label: string }[];
  counterfactuals: { scenario: string; scoreChange: number }[];
  dataSources: { source: string; reliable: boolean; lastUpdated: string }[];
}
