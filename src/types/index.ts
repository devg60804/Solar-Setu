export interface City {
  name: string;
  discom: string;
}

export interface Contact {
  name: string;
  phone: string;
  wa: string;
}

export interface Subsidy {
  kW: number;
  amount: number;
}

export interface Service {
  id: string;
  group: 'homes' | 'business';
  title: { en: string; hi: string };
  summary: { en: string; hi: string };
}

export interface Plan {
  id: string;
  name: { en: string; hi: string };
  features: string[];
  price: string;
}

export interface EstimatorConfig {
  avgTariff: number;
  unitsPerKW: number;
  yearlyGenerationPerKW: number;
}

export interface Config {
  contacts: Contact[];
  defaultContactIndex: number;
  roundRobin: boolean;
  cities: Record<string, City>;
  SITE_URL: string;
  estimator: EstimatorConfig;
  subsidies: Subsidy[];
  services: Service[];
  plans: Plan[];
}

export type Language = 'en' | 'hi';
export type CityName = string;