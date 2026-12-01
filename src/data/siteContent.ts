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
