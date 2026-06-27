/**
 * whoop.ts — single source of truth for all demo content across both screens.
 * Nothing in the JSX hardcodes copy; it all flows from here.
 */

import type { LucideIcon } from 'lucide-react'
import {
  Lightbulb,
  Sparkles,
  GitBranch,
  BarChart3,
  Palette,
  Plug,
  FileText,
  Figma,
  Image,
  Scale,
  Send,
} from 'lucide-react'

/* ----------------------------------------------------------------------------
 * App shell — navigation
 * ------------------------------------------------------------------------- */

export type View = 'generate' | 'brand' | 'preview' | 'orchestration' | 'measurement'

export interface NavItem {
  id: string
  label: string
  icon: LucideIcon
  view?: View // present only on real, working items
  muted?: boolean
}

export const navStudio: NavItem[] = [
  { id: 'ideation', label: 'Ideation', icon: Lightbulb, muted: true },
  { id: 'generation', label: 'Generation', icon: Sparkles, view: 'generate' },
  { id: 'orchestration', label: 'Orchestration', icon: GitBranch, view: 'orchestration' },
  { id: 'measurement', label: 'Measurement', icon: BarChart3, view: 'measurement' },
]

export const navSetup: NavItem[] = [
  { id: 'brand', label: 'Brand Context', icon: Palette, view: 'brand' },
  { id: 'integrations', label: 'Integrations', icon: Plug, muted: true },
]

/* ----------------------------------------------------------------------------
 * Screen 1 — Brief & Agent
 * ------------------------------------------------------------------------- */

export const campaign = {
  title: 'Win back lapsed members',
  rows: [
    { label: 'Goal', value: 'Reactivate 30-day lapsed members' },
    { label: 'Audience', value: 'Lapsed members', pill: '48,210 people' },
    { label: 'Channel', value: 'Email · Iterable' },
    { label: 'Brand', value: 'Whoop', isBrand: true },
  ],
}

export const agentThread = [
  { time: '2m ago', text: 'Pulled Whoop brand kit + 42 guardrails from Brand Context.' },
  {
    time: '2m ago',
    text: 'Generated 4 on-brand variants grounded in last 90 days of engagement.',
  },
  { time: '1m ago', text: 'Flagged 2 items for review. Variant 1 leads on recovery score.' },
]

/* ----------------------------------------------------------------------------
 * Screen 1 — The Whoop email + variants
 * ------------------------------------------------------------------------- */

export type LayerId = 'header' | 'hero' | 'recovery' | 'cta' | 'footer'

export interface Variant {
  id: number
  name: string
  angle: string
  headline: string
  subhead: string
}

export const email = {
  subject: 'We kept your data warm.',
  preheader: 'Your recovery trends and your streak are still here.',
  recoveryPct: 88,
  firstName: 'Jordan',
  stats: [
    { label: 'Recovery', value: '88%', tone: 'green' as const },
    { label: 'Strain', value: '14.2', tone: 'blue' as const },
    { label: 'Sleep', value: '7H 41M', tone: 'white' as const },
  ],
  ctaPrimary: 'REACTIVATE MEMBERSHIP',
  ctaSecondary: 'See your 90-day trends',
  footer: {
    address: 'WHOOP, Inc. · 1 Kenmore Sq, Boston, MA 02215',
    legalLine: 'Membership renews monthly. Cancel anytime in the app.',
  },
}

export const variants: Variant[] = [
  {
    id: 1,
    name: 'Recovery hook',
    angle: 'Leads on recovery score',
    headline: 'YOUR COMEBACK STARTS AT 88%.',
    subhead:
      "Jordan, your last recovery read 88%. Your body's still in the game. Let's get back to it.",
  },
  {
    id: 2,
    name: 'Streak',
    angle: 'Loss aversion on streak',
    headline: "DON'T LOSE 142 DAYS OF DATA.",
    subhead:
      'Jordan, you built a 142-day streak. It’s still saved. Pick it back up before the trends go cold.',
  },
  {
    id: 3,
    name: 'Offer',
    angle: 'Price incentive',
    headline: 'COME BACK FOR $99 / YEAR.',
    subhead:
      'Jordan, your membership is ready when you are. A full year of recovery, strain and sleep for $99.',
  },
  {
    id: 4,
    name: 'Community',
    angle: 'Belonging',
    headline: 'YOUR TEAM LOGGED 38 WORKOUTS THIS WEEK.',
    subhead:
      'Jordan, your group kept moving without you. Jump back in and close the gap this week.',
  },
]

/* ----------------------------------------------------------------------------
 * Screen 1 — Inspector · Brand & Legal
 * ------------------------------------------------------------------------- */

export const brandChecks = {
  passed: [
    'Logo clear space',
    'Brand colors match Whoop kit',
    'Tone: confident, not hype',
    'Reading level: Grade 6',
    'Dark-mode contrast AA',
  ],
  flags: [
    {
      id: 'contrast',
      kind: 'warning' as const,
      title: 'CTA text contrast 3.9:1 on dark. Below AA for small text.',
      fixLabel: 'Apply fix',
      resolvedBy: 'Resolved by Brand Agent · just now',
    },
    {
      id: 'legal',
      kind: 'legal' as const,
      title: 'Win-back offers must state cancellation terms.',
      fixLabel: 'Insert disclosure',
      resolvedBy: 'Resolved by Brand Agent · just now',
    },
  ],
}

/* ----------------------------------------------------------------------------
 * Screen 1 — Inspector · Inbox / Deliverability
 * ------------------------------------------------------------------------- */

export const inboxClients = ['Gmail', 'Apple Mail', 'Outlook']

export const deliverability: {
  label: string
  status: string
  helper?: string
  tone: 'ok' | 'neutral'
}[] = [
  { label: 'SPF · DKIM · DMARC', status: 'Aligned', tone: 'ok' },
  { label: 'Image-to-text ratio', status: '38%', helper: 'Under 50%', tone: 'ok' },
  { label: 'Alt text on all images', status: 'Present', tone: 'ok' },
  { label: 'Live-text CTA (not image)', status: 'Verified', tone: 'ok' },
  {
    label: 'Spam-complaint headroom',
    status: '0.04%',
    helper: 'Gmail limit 0.30%',
    tone: 'ok',
  },
  { label: 'Dark-mode render', status: 'Verified', tone: 'ok' },
  {
    label: 'Outlook background-image',
    status: 'Fallback color applied',
    tone: 'neutral',
  },
]

/* ----------------------------------------------------------------------------
 * Screen 2 — Connected sources
 * ------------------------------------------------------------------------- */

export interface Source {
  id: string
  name: string
  icon: LucideIcon
  meta: string
  detail: string
  count: string
  synced: string
}

export const sources: Source[] = [
  {
    id: 'guidelines',
    name: 'Brand Guidelines',
    icon: FileText,
    meta: 'PDF',
    detail: 'Whoop_Brand_v4.pdf',
    count: '42 rules extracted',
    synced: 'Synced 2h ago',
  },
  {
    id: 'figma',
    name: 'Figma',
    icon: Figma,
    meta: 'Whoop Design System',
    detail: 'Components + tokens',
    count: '1,204 components',
    synced: 'Synced 2h ago',
  },
  {
    id: 'dam',
    name: 'DAM',
    icon: Image,
    meta: 'Bynder',
    detail: 'Photography + logo lockups',
    count: '3,418 assets',
    synced: 'Synced 4h ago',
  },
  {
    id: 'legal',
    name: 'Legal Policies',
    icon: Scale,
    meta: '12 policies',
    detail: 'Subscription · Privacy · Claims',
    count: '12 policies',
    synced: 'Synced 1d ago',
  },
  {
    id: 'esp',
    name: 'Past ESP Templates',
    icon: Send,
    meta: 'Iterable',
    detail: 'Historical sends + performance',
    count: '86 templates',
    synced: 'Synced 2h ago',
  },
]

/* ----------------------------------------------------------------------------
 * Screen 2 — Brand profile
 * ------------------------------------------------------------------------- */

export const brandColors = [
  { hex: '#0A0A0B', name: 'Black', role: 'Base' },
  { hex: '#FFFFFF', name: 'White', role: 'Surface' },
  { hex: '#16EC06', name: 'Recovery Green', role: 'Positive / CTA' },
  { hex: '#67AEFA', name: 'Strain Blue', role: 'Data' },
  { hex: '#7B61FF', name: 'Sleep', role: 'Data' },
]

export const typeScale = [
  { tier: 'Display', size: '40 / 44', sample: 'YOUR COMEBACK STARTS AT 88%', px: 30, tracking: '-0.02em', weight: 800 },
  { tier: 'Heading', size: '20 / 26', sample: 'Recovery is back on track', px: 18, tracking: '-0.01em', weight: 700 },
  { tier: 'Body', size: '14 / 22', sample: 'Your body’s still in the game. Let’s get back to it.', px: 14, tracking: '0', weight: 400 },
]

export const voice = {
  do: ['Speak to performance and recovery.', 'Stay confident and concise.'],
  dont: ['No medical or diagnostic claims.', 'No hype or false urgency.'],
}

/* ----------------------------------------------------------------------------
 * Screen 2 — Guardrails
 * The two rules that map to Screen 1 flags use identical language so the
 * connection between screens reads instantly.
 * ------------------------------------------------------------------------- */

export type GuardrailSource = 'Brand' | 'Legal' | 'Accessibility'

export interface Guardrail {
  id: string
  source: GuardrailSource
  rule: string
  /** highlight = maps directly to a Screen 1 flag */
  linked?: boolean
}

export const guardrails: Guardrail[] = [
  { id: 'g1', source: 'Brand', rule: 'Logo clear space ≥ 1× cap height' },
  {
    id: 'g2',
    source: 'Brand',
    rule: 'Recovery Green for positive states and CTAs only — never as a full background',
  },
  { id: 'g3', source: 'Brand', rule: 'Tone stays confident and concise. No hype.' },
  { id: 'g4', source: 'Legal', rule: 'No medical or diagnostic claims' },
  {
    id: 'g5',
    source: 'Legal',
    rule: 'Subscription emails include cancellation terms',
    linked: true,
  },
  { id: 'g6', source: 'Accessibility', rule: 'Text contrast ≥ AA', linked: true },
  { id: 'g7', source: 'Accessibility', rule: 'Reading level ≤ Grade 8' },
]

/* Compact "guardrails applied" block for the Generation brief panel. */
export const guardrailsApplied = {
  count: 42,
  examples: [
    'Recovery Green for CTAs only',
    'No medical or diagnostic claims',
    'Text contrast ≥ AA',
  ],
}

/* ----------------------------------------------------------------------------
 * Screen 3 — Preview
 * ------------------------------------------------------------------------- */

export const previewClients = ['Gmail', 'Apple Mail', 'Outlook'] as const
export type PreviewClient = (typeof previewClients)[number]

/* Sibling rows that frame the real send in an inbox list. */
export const inboxList = [
  { sender: 'Strava', subject: 'Your weekly activity summary', preview: 'You logged 4 activities this week', time: '8:24 AM', unread: false },
  { sender: 'Calm', subject: 'A new Daily Calm is ready', preview: 'Take a breath. Today’s session is 10 min', time: '7:55 AM', unread: false },
  // the real one is injected by the component (index 2)
  { sender: 'Notion', subject: 'Jordan, your weekly digest', preview: '3 pages updated in Recovery Lab', time: '8:58 AM', unread: false },
  { sender: 'Headspace', subject: 'Don’t break your streak', preview: 'You’re on a 6-day run. Keep it going', time: 'Yesterday', unread: false },
]

export const renderGrid: { id: string; client: PreviewClient; theme: 'light' | 'dark'; device: 'desktop' | 'mobile' }[] = [
  { id: 'gmail-light', client: 'Gmail', theme: 'light', device: 'desktop' },
  { id: 'gmail-dark', client: 'Gmail', theme: 'dark', device: 'desktop' },
  { id: 'apple-light', client: 'Apple Mail', theme: 'light', device: 'desktop' },
  { id: 'apple-dark', client: 'Apple Mail', theme: 'dark', device: 'desktop' },
  { id: 'outlook', client: 'Outlook', theme: 'light', device: 'desktop' },
  { id: 'mobile', client: 'Gmail', theme: 'dark', device: 'mobile' },
]

export const deliverabilityScore = 96

export const deliverabilityChecks: { label: string; status: string; tone: 'ok' | 'neutral' }[] = [
  { label: 'SPF · DKIM · DMARC', status: 'Aligned', tone: 'ok' },
  { label: 'Spam score', status: '0.4 / 10', tone: 'ok' },
  { label: 'Image-to-text ratio', status: '38%', tone: 'ok' },
  { label: 'Alt text', status: 'Complete', tone: 'ok' },
  { label: 'Live-text CTA', status: 'Yes', tone: 'ok' },
  { label: 'Est. load time', status: '0.8s', tone: 'ok' },
  { label: 'Dark-mode render', status: 'Safe', tone: 'ok' },
  { label: 'Outlook fallback', status: 'Applied', tone: 'neutral' },
]

/* ----------------------------------------------------------------------------
 * Screen 4 — Orchestration (journey graph)
 * ------------------------------------------------------------------------- */

export type NodeType = 'entry' | 'wait' | 'send' | 'branch' | 'abtest' | 'goal'

export interface JourneyNode {
  id: string
  type: NodeType
  title: string
  sub: string
  /** layout: center x and top y within the 640-wide canvas */
  x: number
  y: number
  w: number
  config: { rows: { label: string; value: string }[]; variant?: string; guardrail?: boolean }
}

const NODE_W = 264
const SUB_W = 150

export const journey = {
  title: 'Win-back journey',
  status: 'Draft',
  canvas: { w: 640, h: 880 },
  nodes: [
    {
      id: 'entry', type: 'entry', title: 'Lapsed members', sub: '48,210 entered',
      x: 320, y: 8, w: NODE_W,
      config: { rows: [{ label: 'Trigger', value: 'Inactivity ≥ 30 days' }, { label: 'Audience', value: 'Lapsed members' }, { label: 'Size', value: '48,210 people' }] },
    },
    {
      id: 'wait1', type: 'wait', title: 'Wait 1 day', sub: 'Settle window',
      x: 320, y: 124, w: NODE_W,
      config: { rows: [{ label: 'Duration', value: '1 day' }, { label: 'Reason', value: 'Avoid same-day re-contact' }] },
    },
    {
      id: 'send1', type: 'send', title: 'Win-back email', sub: 'Variant 1 · Recovery hook',
      x: 320, y: 240, w: NODE_W,
      config: { rows: [{ label: 'Channel', value: 'Email · Iterable' }, { label: 'Audience', value: '48,210 sent' }, { label: 'Subject', value: 'We kept your data warm.' }], variant: 'Variant 1', guardrail: true },
    },
    {
      id: 'branch', type: 'branch', title: 'Opened within 48h?', sub: 'Engagement split',
      x: 320, y: 372, w: NODE_W,
      config: { rows: [{ label: 'Condition', value: 'Email opened ≤ 48h' }, { label: 'Yes', value: '19,840 (41%)' }, { label: 'No', value: '28,370 (59%)' }] },
    },
    // yes branch (left, center x 168)
    {
      id: 'wait3', type: 'wait', title: 'Wait 3 days', sub: 'Nurture gap',
      x: 168, y: 504, w: 232,
      config: { rows: [{ label: 'Duration', value: '3 days' }, { label: 'Path', value: 'Opened · engaged' }] },
    },
    {
      id: 'sendTrends', type: 'send', title: '90-day trends', sub: 'Variant 1 follow-up',
      x: 168, y: 636, w: 232,
      config: { rows: [{ label: 'Channel', value: 'Email · Iterable' }, { label: 'Audience', value: '19,840' }], variant: 'Variant 1', guardrail: true },
    },
    // no branch (right, center x 472)
    {
      id: 'abtest', type: 'abtest', title: 'A/B split', sub: 'Non-openers · 50 / 50',
      x: 472, y: 504, w: 232,
      config: { rows: [{ label: 'Split', value: '50 / 50' }, { label: 'Audience', value: '28,370' }, { label: 'Goal metric', value: 'Reactivation' }] },
    },
    {
      id: 'var3', type: 'send', title: 'Variant 3', sub: 'Offer · $99/yr',
      x: 404, y: 636, w: SUB_W,
      config: { rows: [{ label: 'Angle', value: 'Price incentive' }, { label: 'Audience', value: '14,185' }], variant: 'Variant 3', guardrail: true },
    },
    {
      id: 'var4', type: 'send', title: 'Variant 4', sub: 'Community',
      x: 558, y: 636, w: SUB_W,
      config: { rows: [{ label: 'Angle', value: 'Belonging' }, { label: 'Audience', value: '14,185' }], variant: 'Variant 4', guardrail: true },
    },
    {
      id: 'goal', type: 'goal', title: 'Reactivated', sub: '3,278 members · 6.8%',
      x: 320, y: 784, w: NODE_W,
      config: { rows: [{ label: 'Success', value: 'Membership reactivated' }, { label: 'Result', value: '3,278 (6.8%)' }, { label: 'Revenue', value: '$284K influenced' }] },
    },
  ] as JourneyNode[],
}

/* Edges: from/to node ids, optional count label, and the y where the horizontal
 * elbow runs (for split/merge routing). */
export const journeyEdges: { from: string; to: string; label?: string; midY?: number }[] = [
  { from: 'entry', to: 'wait1', label: '48,210' },
  { from: 'wait1', to: 'send1' },
  { from: 'send1', to: 'branch', label: '48,210 sent' },
  { from: 'branch', to: 'wait3', label: 'yes · 19,840', midY: 474 },
  { from: 'branch', to: 'abtest', label: 'no · 28,370', midY: 474 },
  { from: 'wait3', to: 'sendTrends' },
  { from: 'abtest', to: 'var3', midY: 606 },
  { from: 'abtest', to: 'var4', midY: 606 },
  { from: 'sendTrends', to: 'goal', midY: 754 },
  { from: 'var3', to: 'goal', midY: 736 },
  { from: 'var4', to: 'goal', midY: 736 },
]

/* ----------------------------------------------------------------------------
 * Screen 5 — Measurement
 * ------------------------------------------------------------------------- */

export interface Kpi {
  id: string
  label: string
  value: string
  delta: string
  spark: number[]
}

export const kpis: Kpi[] = [
  { id: 'open', label: 'Open rate', value: '52.3%', delta: '+8.1 vs control', spark: [38, 41, 40, 44, 46, 45, 49, 48, 50, 52] },
  { id: 'click', label: 'Click rate', value: '14.7%', delta: '+5.2 vs control', spark: [8, 9, 9, 11, 10, 12, 13, 13, 14, 15] },
  { id: 'react', label: 'Reactivation', value: '6.8%', delta: '+3.1 vs control', spark: [3, 3.4, 3.8, 4.2, 4.6, 5.1, 5.6, 6.0, 6.4, 6.8] },
  { id: 'rev', label: 'Revenue influenced', value: '$284K', delta: '+$96K vs control', spark: [120, 140, 155, 178, 196, 214, 236, 255, 270, 284] },
]

/* Reactivations · last 14 days — Variant 1 vs Control */
export const reactSeries = {
  days: 14,
  variant1: [120, 168, 205, 244, 286, 332, 360, 402, 451, 503, 540, 588, 632, 684],
  control: [96, 120, 138, 160, 176, 196, 210, 228, 244, 262, 276, 292, 306, 322],
}

export const variantPerf: { name: string; angle: string; conv: number; winner?: boolean }[] = [
  { name: 'Variant 1', angle: 'Recovery hook', conv: 6.8, winner: true },
  { name: 'Variant 2', angle: 'Streak', conv: 4.9 },
  { name: 'Variant 4', angle: 'Community', conv: 3.6 },
  { name: 'Variant 3', angle: 'Offer', conv: 1.2 },
]

export const recommendations: { id: string; text: string; action: string }[] = [
  { id: 'r1', text: 'Retire Variant 3. 1.2% conversion, well below the others.', action: 'Archive' },
  { id: 'r2', text: 'Refresh the hero image. Engagement dropped 18% week over week.', action: 'Regenerate' },
  { id: 'r3', text: "Promote Variant 1's subject line to the next send.", action: 'Apply' },
]

/* ----------------------------------------------------------------------------
 * Part C — Integrations (optional, low craft)
 * ------------------------------------------------------------------------- */

export const integrations: { name: string; meta: string; connected: boolean }[] = [
  { name: 'Iterable', meta: 'ESP · email send', connected: true },
  { name: 'Snowflake', meta: 'Warehouse · audiences', connected: true },
  { name: 'Bynder', meta: 'DAM · brand assets', connected: true },
  { name: 'Figma', meta: 'Design system', connected: true },
  { name: 'Braze', meta: 'ESP · cross-channel', connected: false },
  { name: 'Salesforce', meta: 'CRM · customer data', connected: false },
]
