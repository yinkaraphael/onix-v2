/**
 * Structured, verified content for Onix Data Centres redesign.
 * Unverified operational figures, draft staff bios/quotes, and placeholder briefings
 * are withheld in HANDOFF.md pending confirmation by the relevant Onix teams.
 */

export const UPTIME_ACCRA_URL =
  'https://uptimeinstitute.com/uptime-institute-awards/datacenter/onix-accra-1/1775';
export const LINX_ACCRA_URL = 'https://www.linx.net/network/linx-accra/';

export const ACCRA_PHONE = '+233 50 086 5266';
export const ACCRA_TEL = 'tel:+233500865266';
export const ACCRA_WHATSAPP = 'https://wa.me/233500865266';

export const DAKAR_PHONE = '+221 77 668 41 10';
export const DAKAR_TEL = 'tel:+221776684110';
export const DAKAR_WHATSAPP = 'https://wa.me/221776684110';

export interface ProofItem {
  id: string;
  number: string;
  label: string;
  sourceLine: string;
  href?: string;
}

export const PROOF_ITEMS: ProofItem[] = [
  {
    id: 'tier4',
    number: '99.995%',
    label: 'Tier IV design availability',
    sourceLine: 'Onix Accra #1, Phase 1',
    href: UPTIME_ACCRA_URL,
  },
  {
    id: 'linx',
    number: 'LINX Accra',
    label: 'Internet exchange',
    sourceLine: 'Interconnection presence in Accra',
    href: LINX_ACCRA_URL,
  },
  {
    id: 'locations',
    number: 'Accra & Dakar',
    label: 'Two West African sites',
    sourceLine: 'Tier IV in Accra · 2Africa landing in Dakar',
  },
  {
    id: 'power',
    number: 'Multi-layer',
    label: 'Power protection',
    sourceLine: 'Solar, utility grid, generators & static UPS',
  },
];

export interface CertificateItem {
  id: string;
  name: string;
  scope: string;
  type: string;
  issuer: string;
  whatItMeans: string;
  verificationUrl?: string;
  verificationLabel?: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'uptime-tier4',
    name: 'Uptime Institute Tier IV Constructed Facility',
    scope: 'Onix Accra #1, Phase 1 (Accra, Ghana)',
    type: 'Tier IV Constructed Facility award',
    issuer: 'Uptime Institute',
    whatItMeans:
      'Every critical infrastructure path has fault-tolerant redundancy so planned maintenance or an unexpected component failure in one path is isolated from your racks. Applies specifically to Onix Accra #1, Phase 1.',
    verificationUrl: UPTIME_ACCRA_URL,
    verificationLabel: 'View official Uptime Institute award record',
  },
];

export interface LeadershipRole {
  name: string;
  role: string;
  photo?: string;
  askMeAbout: string;
  statusNote: string;
  isDraft?: boolean;
}

export const LEADERSHIP_OVERVIEW: LeadershipRole[] = [
  {
    name: 'Razak Awudulai',
    role: 'Chief Executive Officer',
    askMeAbout:
      'Onix governance across Accra Tier IV colocation and carrier-neutral Dakar landing operations.',
    statusNote: 'Accra · Photo pending',
    isDraft: false,
  },
  {
    name: '[Name to confirm]',
    role: 'Power & Facility Operations',
    askMeAbout:
      'Solar, utility feeders, static UPS handover, cooling containment, and generator readiness.',
    statusNote: 'Draft · awaiting details',
    isDraft: true,
  },
  {
    name: '[Name to confirm]',
    role: 'Interconnection & Meet-Me Room',
    askMeAbout:
      'Carrier-neutral cross-connects, LINX Accra peering, and dual underground fiber entry.',
    statusNote: 'Draft · awaiting details',
    isDraft: true,
  },
  {
    name: '[Name to confirm]',
    role: 'Compliance & Audit Support',
    askMeAbout:
      'Audit walkthroughs, physical security controls, and documentation reviews.',
    statusNote: 'Draft · awaiting details',
    isDraft: true,
  },
];

export interface FacilitySpec {
  item: string;
  detail: string;
}

export const FACILITY_SPECS: FacilitySpec[] = [
  {
    item: 'Accra Certification',
    detail: 'Uptime Institute Tier IV Constructed Facility award — Onix Accra #1, Phase 1',
  },
  {
    item: 'Dakar Proposition',
    detail:
      "Onix Dakar offers carrier-neutral colocation at the 2Africa cable landing station. The Tier IV award applies to Onix Accra #1, Phase 1 only. Dakar's tier and service levels are confirmed in your service agreement.",
  },
  {
    item: 'Power Protection',
    detail:
      'Layered power architecture combining on-site solar, utility grid feeds, standby diesel generators, and static UPS bridging',
  },
  {
    item: 'Interconnection',
    detail:
      'Carrier-neutral Meet-Me Room in Accra with LINX Accra internet-exchange presence and diverse fiber entry',
  },
  {
    item: 'Cooling & Water',
    detail:
      'Cold-aisle containment and closed-loop cooling supplied by on-site borehole water with reverse osmosis treatment',
  },
  {
    item: 'Site & Flood Resilience',
    detail:
      'Built outside central Accra congestion on raised ground designed to mitigate local flood exposure',
  },
  {
    item: 'Physical Security & Fire',
    detail:
      'Multi-stage biometric access control, man-trap airlocks, CCTV monitoring, and early-warning smoke detection with gas suppression',
  },
  {
    item: 'Remote Hands & Continuity',
    detail:
      'On-site engineering support for reboots, patching, and hardware checks, plus business continuity workspace on site',
  },
];

export interface TierComparisonRow {
  id: 'office' | 'tier-1' | 'tier-2' | 'tier-3' | 'tier-4';
  setup: string;
  availability: string;
  downtime: string;
  comparisonNote: string;
  barWidthPercent: number | null;
  predictabilityBarPercent: number | null;
  isUnrated?: boolean;
  isHighlighted?: boolean;
  highlightNote?: string;
}

export const TIER_COMPARISON_ROWS: TierComparisonRow[] = [
  {
    id: 'office',
    setup: 'Office server room (no tier)',
    availability: 'Not independently rated',
    downtime: 'No standard figure',
    comparisonNote: 'Unpredictable · no design target',
    barWidthPercent: null,
    predictabilityBarPercent: null,
    isUnrated: true,
  },
  {
    id: 'tier-1',
    setup: 'Tier I',
    availability: '99.671%',
    downtime: 'about 28.8 hours',
    comparisonNote: 'More than a full day · the baseline',
    barWidthPercent: 100,
    predictabilityBarPercent: 2,
  },
  {
    id: 'tier-2',
    setup: 'Tier II',
    availability: '99.741%',
    downtime: 'about 22 hours',
    comparisonNote: 'Almost a full day · 1.3× less than Tier I',
    barWidthPercent: 76.4,
    predictabilityBarPercent: 3,
  },
  {
    id: 'tier-3',
    setup: 'Tier III',
    availability: '99.982%',
    downtime: 'about 1.6 hours',
    comparisonNote: 'One football match · 18× less than Tier I',
    barWidthPercent: 5.6,
    predictabilityBarPercent: 27,
  },
  {
    id: 'tier-4',
    setup: 'Tier IV',
    availability: '99.995%',
    downtime: 'about 26 minutes',
    comparisonNote: 'A lunch break · 66× less than Tier I',
    barWidthPercent: 1.5,
    predictabilityBarPercent: 100,
    isHighlighted: true,
    highlightNote: 'Onix Accra #1, Phase 1 · Accra only',
  },
];

