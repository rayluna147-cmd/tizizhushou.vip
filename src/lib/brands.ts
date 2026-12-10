import brandsRaw from '../data/brands.json';

export type BillingCycle = 'monthly' | 'yearly' | 'one-time';

export interface BrandPlan {
  name: string;
  price: number;
  currency: string;
  priceDisplay: string;
  billingCycle: BillingCycle;
  billingCycleLabel: string;
  trafficGB: number | null;
  trafficDisplay: string;
  isHighlight: boolean;
  note: string;
}

export interface Brand {
  slug: string;
  name: string;
  englishName: string;
  logoMark: string;
  accentColor: string;
  rank: number;
  isFeatured: boolean;
  status: 'published' | 'draft';
  summary: string;
  rankingReason: string;
  officialUrl: string;
  registerUrl: string;
  couponCode: string;
  couponNote: string;
  highlightPlanName: string;
  highlightTag: string;
  plans: BrandPlan[];
  routeType: string;
  routeVerification: 'verified' | 'unverified';
  protocols: string[];
  protocolsDisplay: string;
  clients: string[];
  clientsDisplay: string;
  devices: string[];
  devicesDisplay: string;
  useCases: string[];
  pros: string[];
  limitations: string[];
  dataSource: string;
  updatedAt: string;
}

export function getAllBrands(): Brand[] {
  return (brandsRaw as Brand[])
    .filter((b) => b.status === 'published')
    .sort((a, b) => a.rank - b.rank);
}

export function getFeaturedBrands(): Brand[] {
  return getAllBrands().filter((b) => b.isFeatured);
}

export function getBrandBySlug(slug: string): Brand | undefined {
  return getAllBrands().find((b) => b.slug === slug);
}

export function getLowestMonthlyPrice(brand: Brand): number | null {
  const monthly = brand.plans.filter((p) => p.billingCycle === 'monthly');
  if (monthly.length === 0) return null;
  return Math.min(...monthly.map((p) => p.price));
}

export function getYearlyPlan(brand: Brand): BrandPlan | undefined {
  return brand.plans.find((p) => p.billingCycle === 'yearly');
}

export function getOneTimePlan(brand: Brand): BrandPlan | undefined {
  return brand.plans.find((p) => p.billingCycle === 'one-time');
}

export function getMaxMonthlyTrafficGB(brand: Brand): number | null {
  const values = brand.plans
    .filter((p) => p.billingCycle === 'monthly' && typeof p.trafficGB === 'number')
    .map((p) => p.trafficGB as number);
  if (values.length === 0) return null;
  return Math.max(...values);
}
