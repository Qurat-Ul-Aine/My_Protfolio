export interface MarketStat {
  label: string;
  value: string;
  percentBar: number;
  detail: string;
  source: string;
  sourceUrl: string;
}

export interface AbandonmentReason {
  reason: string;
  range: string;
  barWidth: number;
  note: string;
}

export interface CompetitorRow {
  category: string;
  examples: string;
  strengths: string;
  limitations: string;
  lumoraAngle: string;
}

export interface WorkflowStep {
  id: 'discovery' | 'auth' | 'admin' | 'order';
  label: string;
  summary: string;
  steps: { title: string; detail: string }[];
}

export interface MongoCollectionSpec {
  name: string;
  purpose: string;
  keyFields: string[];
  relationships: string;
}

export interface ApiGroupSpec {
  domain: string;
  endpoints: {
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    path: string;
    access: string;
    purpose: string;
  }[];
}

export const LUMORA_MARKET_STATS: MarketStat[] = [
  {
    label: 'Global Retail E-commerce (2026 proj.)',
    value: '~$6.96T',
    percentBar: 86,
    detail: 'Up from ~$6.3T–$6.8T in 2025, representing ~21.1%–21.8% of total global retail sales.',
    source: 'Shopify / eMarketer / Statista',
    sourceUrl: 'https://www.shopify.com/blog/global-ecommerce-sales',
  },
  {
    label: 'Global Fashion E-commerce (2026 proj.)',
    value: '~$957B',
    percentBar: 72,
    detail: 'Over 25% of worldwide fashion sales occur via digital channels, with ~28.4% user penetration.',
    source: 'Shopify / Statista',
    sourceUrl: 'https://www.shopify.com/blog/fashion-ecommerce-statistics',
  },
  {
    label: 'Global Cart Abandonment Rate',
    value: '70.22%',
    percentBar: 70,
    detail: 'Unweighted average across longitudinal UX studies—roughly 7 of 10 carts are abandoned before purchase.',
    source: 'Baymard Institute',
    sourceUrl: 'https://baymard.com/lists/cart-abandonment-rate',
  },
  {
    label: 'Mobile Share of E-commerce Sales (2026)',
    value: '60%–63%',
    percentBar: 62,
    detail: 'Mobile drives ~75%–78% of global e-commerce traffic; digital wallets account for ~56% of transaction value.',
    source: 'Statista / Shopify Insights',
    sourceUrl: 'https://www.shopify.com/blog/global-ecommerce-sales',
  },
];

export const LUMORA_ABANDONMENT_REASONS: AbandonmentReason[] = [
  {
    reason: 'Extra costs too high (shipping, taxes, fees)',
    range: '40%–48%',
    barWidth: 88,
    note: 'LUMORA addresses this visually in the hero by surfacing the free-shipping threshold ($50.00+) upfront.',
  },
  {
    reason: 'Credit card / checkout trust concerns',
    range: '~25%',
    barWidth: 52,
    note: 'Addressed via the "Protected checkout" and "Verified artisan studios" trust bar directly under primary CTAs.',
  },
  {
    reason: 'Forced account creation',
    range: '18%–26%',
    barWidth: 46,
    note: 'Highlights why checkout flows should minimize forced friction and keep account benefits clear.',
  },
  {
    reason: 'Slow delivery / unsatisfactory return policy',
    range: '18%–23%',
    barWidth: 42,
    note: 'LUMORA surfaces "30-day easy returns · Prepaid return labels" before the shopper even scrolls.',
  },
  {
    reason: 'Total order cost hidden until late in flow',
    range: '~21%',
    barWidth: 40,
    note: 'Motivates transparent cart totals and currency selector clarity (USD $ visible in header).',
  },
  {
    reason: 'Checkout process too long or complex',
    range: '17%–22%',
    barWidth: 38,
    note: 'Baymard finds ~59% of leading desktop/mobile sites have "mediocre" or worse checkout UX.',
  },
];

export const LUMORA_COMPETITORS: CompetitorRow[] = [
  {
    category: 'Mass Marketplaces',
    examples: 'Amazon, AliExpress',
    strengths: 'Massive catalog breadth, fast logistics, high consumer familiarity.',
    limitations: 'Cluttered product pages, weak editorial storytelling, inconsistent brand curation.',
    lumoraAngle: 'Calm, curated editorial storefront tailored to lifestyle goods and craft provenance.',
  },
  {
    category: 'Template SaaS Storefronts',
    examples: 'Standard Shopify themes',
    strengths: 'Rapid launch, extensive plugin ecosystem, managed hosting and payments.',
    limitations: 'Recurring plugin costs, rigid data models for custom workflows, template homogeneity.',
    lumoraAngle: 'Full-stack custom React + Express + MongoDB architecture with full code and schema ownership.',
  },
  {
    category: 'Fast-Fashion Giants',
    examples: 'Zara, H&M',
    strengths: 'High trend velocity, global store network, established brand awareness.',
    limitations: 'Heavy sustainability scrutiny, high return rates (25%–50% industry range per McKinsey analyses).',
    lumoraAngle: 'Positioning centered on small-batch tailoring, leather goods, and transparent return terms.',
  },
  {
    category: 'Premium Minimalist DTC',
    examples: 'COS, Everlane, Quince',
    strengths: 'Strong editorial typography, material storytelling, focused assortment.',
    limitations: 'Closed proprietary platforms; limited visibility into how custom engineering powers the store.',
    lumoraAngle: 'Demonstrates comparable editorial calm built from scratch as an extensible MERN + TypeScript system.',
  },
];

export const LUMORA_WORKFLOWS: WorkflowStep[] = [
  {
    id: 'discovery',
    label: 'Shopping & Discovery',
    summary:
      'Editorial merchandising guides visitors cleanly from first impression into curated collections, search, and cart state.',
    steps: [
      {
        title: 'Storefront Entry & Merchandising',
        detail:
          'Top bar presents Shop, Collections, New Arrivals, Deals, and About alongside USD $ currency display, search, account, and bag count.',
      },
      {
        title: 'Upfront Policy Transparency',
        detail:
          'Hero trust bar communicates Free shipping $50.00+, 30-day easy returns, and protected checkout before shoppers scroll.',
      },
      {
        title: 'Catalog Filtering & Search',
        detail:
          'Shoppers browse by category/collection, inspect product details, and add items directly to the live shopping bag.',
      },
      {
        title: 'Cart Continuity',
        detail:
          'Bag badge updates dynamically and feeds directly into order review and checkout processing.',
      },
    ],
  },
  {
    id: 'auth',
    label: 'Auth & Security',
    summary:
      'Dedicated authentication flows protect user accounts, order history, and administrative catalog operations.',
    steps: [
      {
        title: 'Registration & Login',
        detail:
          'Users authenticate through the header account entry point using validated credentials.',
      },
      {
        title: 'Password Hashing & Tokens',
        detail:
          'Backend Express services enforce secure authentication middleware before granting access to protected endpoints.',
      },
      {
        title: 'Role-Scoped Access',
        detail:
          'Customer actions (browsing, cart, own orders) stay separated from privileged product and order management routes.',
      },
      {
        title: 'Session Integrity',
        detail:
          'Client API requests attach validated auth credentials and handle unauthorized responses gracefully.',
      },
    ],
  },
  {
    id: 'admin',
    label: 'Product Management',
    summary:
      'Catalog management lets operators create, update, organize, and maintain storefront inventory in MongoDB.',
    steps: [
      {
        title: 'Create & Edit Products',
        detail:
          'Manage titles, descriptions, pricing, categories/collections, stock quantities, and media references.',
      },
      {
        title: 'Collection Merchandising',
        detail:
          'Surface seasonal drops, New Arrivals, and curated Deals inside storefront navigation views.',
      },
      {
        title: 'Inventory Validation',
        detail:
          'Keep storefront availability aligned with MongoDB product records to reduce overselling risk.',
      },
      {
        title: 'Server-Side Checks',
        detail:
          'Express handlers validate product payloads before persisting updates to MongoDB.',
      },
    ],
  },
  {
    id: 'order',
    label: 'Order Processing',
    summary:
      'End-to-end order lifecycle connects shopping bag submission to persistent records and status tracking.',
    steps: [
      {
        title: 'Checkout Review',
        detail:
          'Shoppers review selected items, quantities, shipping details, and calculated order totals.',
      },
      {
        title: 'Server-Side Verification',
        detail:
          'Backend recalculates totals from authoritative MongoDB product pricing rather than trusting client inputs.',
      },
      {
        title: 'Order Creation',
        detail:
          'Persists itemized order record, shipping information, customer reference, and initial fulfillment state.',
      },
      {
        title: 'Status Progression',
        detail:
          'Supports tracking orders through processing and fulfillment stages inside customer and admin flows.',
      },
    ],
  },
];

export const LUMORA_MONGO_COLLECTIONS: MongoCollectionSpec[] = [
  {
    name: 'users',
    purpose: 'Stores registered shopper and administrator accounts, credentials, and profile metadata.',
    keyFields: ['_id', 'name', 'email (unique)', 'passwordHash', 'role', 'createdAt', 'updatedAt'],
    relationships: '1-to-many with orders; optional embedded or referenced shipping addresses.',
  },
  {
    name: 'products',
    purpose: 'Flexible document schema for lifestyle apparel, leather goods, and botanical essentials.',
    keyFields: ['_id', 'title', 'slug', 'description', 'price', 'category / collection', 'stock', 'images[]', 'isNewArrival', 'createdAt'],
    relationships: 'Referenced by order line items (with price snapshot preserved at purchase time).',
  },
  {
    name: 'orders',
    purpose: 'Captures complete transaction snapshots so historical orders remain immutable if catalog prices change.',
    keyFields: ['_id', 'userId (ref users)', 'items[{ productId, title, price, qty }]', 'shippingAddress', 'subtotal', 'shippingCost', 'total', 'status', 'createdAt'],
    relationships: 'Belongs to users; references products while snapshotting unit prices and names.',
  },
  {
    name: 'carts (optional/session)',
    purpose: 'Maintains active basket state per authenticated user or client-persisted bag prior to checkout.',
    keyFields: ['userId', 'items[{ productId, quantity }]', 'updatedAt'],
    relationships: 'Hydrates checkout summary and clears cleanly once an order document is persisted.',
  },
];

export const LUMORA_API_GROUPS: ApiGroupSpec[] = [
  {
    domain: 'Authentication & Account',
    endpoints: [
      { method: 'POST', path: '/api/auth/register', access: 'Public', purpose: 'Register a new customer account with validation' },
      { method: 'POST', path: '/api/auth/login', access: 'Public', purpose: 'Authenticate credentials and issue session token' },
      { method: 'GET', path: '/api/auth/me', access: 'Authenticated', purpose: 'Fetch active signed-in user profile' },
    ],
  },
  {
    domain: 'Products & Catalog',
    endpoints: [
      { method: 'GET', path: '/api/products', access: 'Public', purpose: 'List catalog with category, collection, or search filtering' },
      { method: 'GET', path: '/api/products/:id', access: 'Public', purpose: 'Retrieve full product details and stock status' },
      { method: 'POST', path: '/api/products', access: 'Admin', purpose: 'Create a new product listing' },
      { method: 'PUT', path: '/api/products/:id', access: 'Admin', purpose: 'Update pricing, stock, copy, or merchandising tags' },
      { method: 'DELETE', path: '/api/products/:id', access: 'Admin', purpose: 'Remove or archive a product from the catalog' },
    ],
  },
  {
    domain: 'Orders & Processing',
    endpoints: [
      { method: 'POST', path: '/api/orders', access: 'Authenticated', purpose: 'Submit validated order and persist line-item snapshot' },
      { method: 'GET', path: '/api/orders/mine', access: 'Authenticated', purpose: 'Retrieve signed-in customer order history' },
      { method: 'GET', path: '/api/orders', access: 'Admin', purpose: 'List all orders for fulfillment operations' },
      { method: 'PATCH', path: '/api/orders/:id/status', access: 'Admin', purpose: 'Advance order processing/fulfillment status' },
    ],
  },
];

export const LUMORA_CITATIONS = [
  {
    title: 'Baymard Institute — 50 Cart Abandonment Rate Statistics',
    url: 'https://baymard.com/lists/cart-abandonment-rate',
    detail: '70.22% average cart abandonment rate and UX-driven checkout friction benchmarks.',
  },
  {
    title: 'Shopify — Global Ecommerce Sales Statistics & Projections',
    url: 'https://www.shopify.com/blog/global-ecommerce-sales',
    detail: '~$6.3T–$6.8T (2025) to ~$6.96T (2026) global retail e-commerce and mobile commerce share (~60%–63%).',
  },
  {
    title: 'Shopify — Fashion Ecommerce Statistics',
    url: 'https://www.shopify.com/blog/fashion-ecommerce-statistics',
    detail: 'Global fashion e-commerce projected ~$957B in 2026, >25% digital channel share, ~28.4% penetration.',
  },
  {
    title: 'McKinsey & Company — The State of Fashion & Consumer Sentiment (2024–2025)',
    url: 'https://www.mckinsey.com/industries/retail/our-insights/state-of-fashion',
    detail: 'Value-conscious demand, profitability/CAC pressure in DTC, supply-chain traceability, and fashion return rates.',
  },
];
