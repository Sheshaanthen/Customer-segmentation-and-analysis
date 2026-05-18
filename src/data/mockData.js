/**
 * ============================================
 * MOCK DATA - Customer Segmentation Dashboard
 * ============================================
 * Realistic mock data for all dashboard sections including
 * customers, segments, demographics, purchase behavior, and AI insights.
 */

// ── Segment Definitions ──
export const SEGMENTS = [
  { id: 'premium', name: 'Premium', color: '#3b82f6', description: 'High-value loyal customers' },
  { id: 'standard', name: 'Standard', color: '#10b981', description: 'Regular purchasing customers' },
  { id: 'budget', name: 'Budget', color: '#f59e0b', description: 'Price-sensitive customers' },
  { id: 'enterprise', name: 'Enterprise', color: '#8b5cf6', description: 'B2B enterprise accounts' },
  { id: 'new', name: 'New', color: '#ec4899', description: 'Recently acquired customers' },
];

// ── Product Categories ──
export const PRODUCT_CATEGORIES = [
  { name: 'SaaS Platform', category: 'Software', revenue: 284000, units: 1420 },
  { name: 'Cloud Storage', category: 'Software', revenue: 196000, units: 2450 },
  { name: 'Security Suite', category: 'Software', revenue: 167000, units: 835 },
  { name: 'Analytics Pro', category: 'Software', revenue: 143000, units: 715 },
  { name: 'Servers', category: 'Hardware', revenue: 312000, units: 156 },
  { name: 'Networking', category: 'Hardware', revenue: 198000, units: 990 },
  { name: 'Storage Arrays', category: 'Hardware', revenue: 156000, units: 312 },
  { name: 'Peripherals', category: 'Hardware', revenue: 89000, units: 4450 },
];

// ── Countries & Continents ──
const LOCATIONS = [
  { country: 'United States', continent: 'North America' },
  { country: 'Canada', continent: 'North America' },
  { country: 'Mexico', continent: 'North America' },
  { country: 'United Kingdom', continent: 'Europe' },
  { country: 'Germany', continent: 'Europe' },
  { country: 'France', continent: 'Europe' },
  { country: 'Netherlands', continent: 'Europe' },
  { country: 'Japan', continent: 'Asia' },
  { country: 'South Korea', continent: 'Asia' },
  { country: 'India', continent: 'Asia' },
  { country: 'Singapore', continent: 'Asia' },
  { country: 'Australia', continent: 'Oceania' },
  { country: 'Brazil', continent: 'South America' },
  { country: 'Nigeria', continent: 'Africa' },
  { country: 'South Africa', continent: 'Africa' },
];

// ── First & Last Names for realistic data ──
const FIRST_NAMES = [
  'James', 'Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'William', 'Sophia',
  'Benjamin', 'Isabella', 'Lucas', 'Mia', 'Henry', 'Charlotte', 'Alexander',
  'Amelia', 'Daniel', 'Harper', 'Matthew', 'Evelyn', 'Sebastian', 'Luna',
  'Jack', 'Ella', 'Aiden', 'Chloe', 'Owen', 'Penelope', 'Samuel', 'Layla',
  'Ryan', 'Riley', 'Nathan', 'Zoey', 'Caleb', 'Nora', 'Christian', 'Lily',
  'Dylan', 'Eleanor', 'Isaac', 'Hannah', 'Ethan', 'Aria', 'Leo', 'Grace',
  'Adrian', 'Stella', 'Julian', 'Aurora', 'Raj', 'Priya', 'Hiroshi', 'Yuki',
];

const LAST_NAMES = [
  'Anderson', 'Thompson', 'Garcia', 'Martinez', 'Robinson', 'Clark', 'Rodriguez',
  'Lewis', 'Lee', 'Walker', 'Hall', 'Allen', 'Young', 'King', 'Wright',
  'Lopez', 'Hill', 'Scott', 'Green', 'Adams', 'Baker', 'Nelson', 'Carter',
  'Mitchell', 'Roberts', 'Turner', 'Phillips', 'Campbell', 'Parker', 'Evans',
  'Edwards', 'Collins', 'Stewart', 'Morris', 'Murphy', 'Rivera', 'Cook',
  'Rogers', 'Morgan', 'Peterson', 'Cooper', 'Reed', 'Bailey', 'Bell',
  'Tanaka', 'Patel', 'Singh', 'Kumar', 'Müller', 'Schmidt', 'Nakamura',
];

const STATUSES = ['Active', 'Active', 'Active', 'Active', 'Inactive', 'Churned', 'At Risk'];

// ── Helper: seeded pseudo-random ──
function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seededRandom(42);
const randInt = (min, max) => Math.floor(rand() * (max - min + 1)) + min;
const randChoice = (arr) => arr[Math.floor(rand() * arr.length)];

// ── Generate 60 Customers ──
export const customers = Array.from({ length: 60 }, (_, i) => {
  const loc = randChoice(LOCATIONS);
  const segment = randChoice(SEGMENTS);
  const gender = rand() > 0.48 ? 'Male' : 'Female';
  const age = randInt(22, 65);
  const spendingScore = randInt(10, 100);
  const ltv = randInt(500, 25000);
  const avgOrderValue = randInt(25, 500);
  const purchaseFreq = randInt(1, 30);
  const daysAgo = randInt(1, 180);
  const lastPurchase = new Date(2026, 4, 15 - daysAgo).toISOString().split('T')[0];
  const status = spendingScore > 70 ? 'Active' : spendingScore > 40 ? randChoice(['Active', 'At Risk']) : randChoice(STATUSES);

  return {
    id: `CUS-${String(i + 1).padStart(4, '0')}`,
    name: `${randChoice(FIRST_NAMES)} ${randChoice(LAST_NAMES)}`,
    email: `customer${i + 1}@example.com`,
    segment: segment.name,
    segmentColor: segment.color,
    age,
    gender,
    country: loc.country,
    continent: loc.continent,
    spendingScore,
    lifetimeValue: ltv,
    avgOrderValue,
    purchaseFrequency: purchaseFreq,
    lastPurchase,
    status,
  };
});

// ── KPI Data ──
export const kpiData = {
  totalCustomers: { value: 12847, change: 12.5, trend: 'up' },
  activeCustomers: { value: 9631, change: 8.3, trend: 'up' },
  avgSpending: { value: 284.50, change: -2.1, trend: 'down' },
  retentionRate: { value: 87.3, change: 3.7, trend: 'up' },
  revenueGrowth: { value: 23.8, change: 5.2, trend: 'up' },
};

// ── Segment Distribution (for pie chart) ──
export const segmentDistribution = [
  { name: 'Premium', value: 2826, percentage: 22, color: '#3b82f6' },
  { name: 'Standard', value: 3854, percentage: 30, color: '#10b981' },
  { name: 'Budget', value: 2569, percentage: 20, color: '#f59e0b' },
  { name: 'Enterprise', value: 1927, percentage: 15, color: '#8b5cf6' },
  { name: 'New', value: 1671, percentage: 13, color: '#ec4899' },
];

// ── Cluster Data (for scatter plot) ──
export const clusterData = (() => {
  const clusters = [];
  // Cluster 0: High spending, High frequency (top right)
  for (let i = 0; i < 30; i++) {
    clusters.push({
      x: randInt(60, 95) + rand() * 5,
      y: randInt(65, 98) + rand() * 2,
      cluster: 0,
      name: 'High Value',
      color: '#3b82f6',
      size: randInt(40, 80),
    });
  }
  // Cluster 1: Medium spending, Medium frequency (center)
  for (let i = 0; i < 35; i++) {
    clusters.push({
      x: randInt(35, 65) + rand() * 5,
      y: randInt(35, 65) + rand() * 5,
      cluster: 1,
      name: 'Mid Value',
      color: '#10b981',
      size: randInt(30, 60),
    });
  }
  // Cluster 2: Low spending, Low frequency (bottom left)
  for (let i = 0; i < 25; i++) {
    clusters.push({
      x: randInt(5, 35) + rand() * 5,
      y: randInt(5, 35) + rand() * 5,
      cluster: 2,
      name: 'Low Value',
      color: '#f59e0b',
      size: randInt(20, 50),
    });
  }
  // Cluster 3: High spending, Low frequency (top left)
  for (let i = 0; i < 20; i++) {
    clusters.push({
      x: randInt(5, 35) + rand() * 5,
      y: randInt(60, 95) + rand() * 5,
      cluster: 3,
      name: 'Occasional Big Spenders',
      color: '#8b5cf6',
      size: randInt(35, 70),
    });
  }
  return clusters;
})();

// ── Age Distribution ──
export const ageDistribution = [
  { range: '18-24', male: 420, female: 380 },
  { range: '25-34', male: 1850, female: 1720 },
  { range: '35-44', male: 2240, female: 2180 },
  { range: '45-54', male: 1560, female: 1340 },
  { range: '55-64', male: 680, female: 520 },
  { range: '65+', male: 210, female: 180 },
];

// ── Gender Ratio ──
export const genderRatio = [
  { name: 'Male', value: 6960, color: '#3b82f6' },
  { name: 'Female', value: 5320, color: '#ec4899' },
  { name: 'Non-Binary', value: 567, color: '#8b5cf6' },
];

// ── Country Distribution ──
export const countryDistribution = [
  { country: 'United States', customers: 3200, continent: 'North America' },
  { country: 'United Kingdom', customers: 1850, continent: 'Europe' },
  { country: 'Germany', customers: 1420, continent: 'Europe' },
  { country: 'India', customers: 1180, continent: 'Asia' },
  { country: 'Japan', customers: 980, continent: 'Asia' },
  { country: 'Canada', customers: 890, continent: 'North America' },
  { country: 'Australia', customers: 720, continent: 'Oceania' },
  { country: 'Brazil', customers: 650, continent: 'South America' },
  { country: 'France', customers: 580, continent: 'Europe' },
  { country: 'South Korea', customers: 510, continent: 'Asia' },
  { country: 'Nigeria', customers: 380, continent: 'Africa' },
  { country: 'Singapore', customers: 340, continent: 'Asia' },
  { country: 'South Africa', customers: 290, continent: 'Africa' },
];

// ── Monthly Purchase Trends (12 months) ──
export const monthlyTrends = [
  { month: 'Jun', revenue: 185000, orders: 2340, avgOrderValue: 79 },
  { month: 'Jul', revenue: 198000, orders: 2510, avgOrderValue: 79 },
  { month: 'Aug', revenue: 176000, orders: 2280, avgOrderValue: 77 },
  { month: 'Sep', revenue: 210000, orders: 2650, avgOrderValue: 79 },
  { month: 'Oct', revenue: 234000, orders: 2890, avgOrderValue: 81 },
  { month: 'Nov', revenue: 278000, orders: 3420, avgOrderValue: 81 },
  { month: 'Dec', revenue: 312000, orders: 3890, avgOrderValue: 80 },
  { month: 'Jan', revenue: 245000, orders: 3100, avgOrderValue: 79 },
  { month: 'Feb', revenue: 228000, orders: 2860, avgOrderValue: 80 },
  { month: 'Mar', revenue: 256000, orders: 3180, avgOrderValue: 81 },
  { month: 'Apr', revenue: 289000, orders: 3540, avgOrderValue: 82 },
  { month: 'May', revenue: 302000, orders: 3680, avgOrderValue: 82 },
];

// ── Purchase Frequency Heatmap (day vs hour) ──
export const purchaseHeatmap = (() => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = ['6AM', '8AM', '10AM', '12PM', '2PM', '4PM', '6PM', '8PM', '10PM'];
  const data = [];
  days.forEach((day, di) => {
    hours.forEach((hour, hi) => {
      // More purchases during weekday business hours
      const isWeekday = di < 5;
      const isBusinessHour = hi >= 1 && hi <= 5;
      const base = isWeekday && isBusinessHour ? 60 : isWeekday ? 25 : 35;
      data.push({
        day,
        hour,
        value: base + randInt(-15, 30),
        dayIndex: di,
        hourIndex: hi,
      });
    });
  });
  return data;
})();

// ── AI Insights ──
export const aiInsights = [
  {
    id: 1,
    type: 'success',
    title: 'Best Performing Segment',
    description: 'Premium segment shows 34% higher retention rate and 2.8x higher lifetime value compared to average. Consider expanding loyalty programs.',
    metric: '+34%',
    metricLabel: 'Retention',
  },
  {
    id: 2,
    type: 'warning',
    title: 'High-Risk Churn Alert',
    description: '847 customers in the Budget segment have not made a purchase in 60+ days. Recommend targeted re-engagement campaigns.',
    metric: '847',
    metricLabel: 'At Risk',
  },
  {
    id: 3,
    type: 'info',
    title: 'Growth Opportunity',
    description: 'Enterprise segment in Asia-Pacific region grew 45% QoQ. Consider increasing sales resources in Japan, Singapore, and South Korea.',
    metric: '+45%',
    metricLabel: 'Growth',
  },
  {
    id: 4,
    type: 'recommendation',
    title: 'Marketing Recommendation',
    description: 'A/B testing shows personalized email campaigns drive 23% more conversions for the Standard segment. Scale personalization efforts.',
    metric: '+23%',
    metricLabel: 'Conversion',
  },
];

// ── Segment Comparison Data ──
export const segmentComparison = [
  {
    segment: 'Premium',
    color: '#3b82f6',
    avgSpending: 487,
    retentionRate: 94.2,
    avgLTV: 18500,
    purchaseFreq: 24,
    satisfaction: 4.7,
    churnRisk: 'Low',
  },
  {
    segment: 'Standard',
    color: '#10b981',
    avgSpending: 245,
    retentionRate: 82.1,
    avgLTV: 8900,
    purchaseFreq: 15,
    satisfaction: 4.2,
    churnRisk: 'Medium',
  },
  {
    segment: 'Budget',
    color: '#f59e0b',
    avgSpending: 98,
    retentionRate: 65.8,
    avgLTV: 3200,
    purchaseFreq: 8,
    satisfaction: 3.6,
    churnRisk: 'High',
  },
  {
    segment: 'Enterprise',
    color: '#8b5cf6',
    avgSpending: 1250,
    retentionRate: 96.5,
    avgLTV: 45000,
    purchaseFreq: 28,
    satisfaction: 4.8,
    churnRisk: 'Very Low',
  },
  {
    segment: 'New',
    color: '#ec4899',
    avgSpending: 156,
    retentionRate: 71.3,
    avgLTV: 2100,
    purchaseFreq: 4,
    satisfaction: 4.0,
    churnRisk: 'Medium',
  },
];

// ── Recent Activities ──
export const recentActivities = customers.slice(0, 15).map((c, i) => ({
  ...c,
  action: randChoice(['Purchase', 'Support Ticket', 'Subscription Renewal', 'Upgrade', 'Referral']),
  amount: `$${randInt(50, 2000)}`,
}));
