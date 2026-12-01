// Estilos únicos por widget — cada uno con identidad visual propia según su propósito.
// Solo utilidades btc-*.

// ── Base compartida ──
const baseCard =
  'bg-btc-surface border border-btc-border-default rounded-btc-md';
const baseHeader = 'flex items-center justify-between gap-btc-2 mb-btc-3';
const baseTitle = 'text-btc-h4 text-btc-text-primary';

// ── 1. ProspectCard — Hero prospect overview ──
export const prospectCardStyles = {
  base: `${baseCard} p-btc-4`,
  header: baseHeader,
  title: baseTitle,
  content: 'space-y-btc-3',
  company: 'text-btc-h3 text-btc-text-primary font-semibold',
  statusBadge:
    'inline-flex items-center gap-btc-1 rounded-btc-xs px-btc-2 py-btc-1 text-btc-caption font-medium',
  statusSuccess:
    'bg-btc-success-bg text-btc-success border border-btc-success/30',
  statusWarning:
    'bg-btc-warning-bg text-btc-warning border border-btc-warning/30',
  statusError: 'bg-btc-error-bg text-btc-error border border-btc-error/30',
  statusInfo: 'bg-btc-info-bg text-btc-info border border-btc-info/30',
  statusDefault:
    'bg-btc-bg-raised text-btc-text-secondary border border-btc-border-subtle',
  meta: 'flex items-center gap-btc-2 text-btc-caption text-btc-text-secondary',
  score:
    'inline-flex items-center gap-btc-1 rounded-btc-sm px-btc-2 py-btc-1 bg-btc-bg-raised text-btc-text-primary font-btc-mono text-btc-control',
  actionBtn:
    'mt-btc-3 w-full rounded-btc-md border border-btc-border-default px-btc-3 py-btc-2 text-btc-control text-btc-text-primary hover:bg-btc-bg-raised transition-btc-colors',
  empty: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
  loading: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
};

// ── 2. ProspectingFunnel — Horizontal funnel bars ──
export const prospectingFunnelStyles = {
  base: `${baseCard} p-btc-4`,
  header: baseHeader,
  title: baseTitle,
  list: 'space-y-btc-2',
  item: 'group',
  itemLabel:
    'flex items-center gap-btc-2 mb-btc-1 text-btc-control text-btc-text-primary',
  itemBarTrack:
    'flex-1 h-btc-2 rounded-btc-full bg-btc-bg-raised overflow-hidden',
  itemBarFill:
    'h-full rounded-btc-full bg-btc-action-primary transition-btc-transform duration-btc-base ease-btc-standard',
  itemBarFillHover: 'group-hover:bg-btc-action-hover',
  itemStats:
    'flex items-center gap-btc-2 text-btc-caption text-btc-text-secondary font-btc-mono',
  empty: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
  loading: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
};

// ── 3. ResearchQueue — Kanban columns ──
export const researchQueueStyles = {
  base: `${baseCard} p-btc-4`,
  header: baseHeader,
  title: baseTitle,
  board: 'flex gap-btc-3 overflow-x-auto pb-btc-2',
  column: 'flex-1 min-w-[160px] max-w-[200px] flex flex-col',
  columnHeader: 'mb-btc-2 flex items-center justify-between gap-btc-2',
  columnTitle: 'text-btc-overline text-btc-text-secondary',
  columnCount:
    'text-btc-caption text-btc-text-secondary bg-btc-bg-raised px-btc-2 py-btc-1 rounded-btc-xs',
  columnList: 'flex-1 flex flex-col gap-btc-2 min-h-[120px]',
  card: 'bg-btc-bg-app border border-btc-border-subtle rounded-btc-sm p-btc-3 transition-btc-shadow hover:shadow-btc-1',
  cardCompany: 'text-btc-control text-btc-text-primary font-medium truncate',
  cardMeta: 'text-btc-caption text-btc-text-secondary',
  empty: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
  loading: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
};

// ── 4. ToQualify — Priority ranked list ──
export const toQualifyStyles = {
  base: `${baseCard} p-btc-4`,
  header: baseHeader,
  title: baseTitle,
  list: 'space-y-btc-2',
  item: 'relative group flex items-center gap-btc-3 p-btc-3 rounded-btc-sm bg-btc-bg-app border border-btc-border-subtle transition-btc-colors transition-btc-shadow hover:border-btc-border-default hover:shadow-btc-1',
  rank: 'flex-shrink-0 w-btc-6 text-center text-btc-overline text-btc-text-secondary',
  rankTop: 'text-btc-action-primary font-bold',
  company:
    'flex-1 min-w-0 text-btc-control text-btc-text-primary font-medium truncate',
  score:
    'flex-shrink-0 inline-flex items-center gap-btc-1 rounded-btc-sm px-btc-2 py-btc-1 bg-btc-bg-raised text-btc-text-primary font-btc-mono text-btc-control',
  scoreHigh: 'bg-btc-success-bg text-btc-success border border-btc-success/30',
  scoreMid: 'bg-btc-warning-bg text-btc-warning border border-btc-warning/30',
  scoreLow: 'bg-btc-error-bg text-btc-error border border-btc-error/30',
  lastActivity: 'text-btc-caption text-btc-text-secondary',
  empty: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
  loading: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
};

// ── 5. TopProspects — Leaderboard with medals ──
export const topProspectsStyles = {
  base: `${baseCard} p-btc-4`,
  header: baseHeader,
  title: baseTitle,
  list: 'space-y-btc-2',
  item: 'relative group flex items-center gap-btc-3 p-btc-3 rounded-btc-sm bg-btc-bg-app border border-btc-border-subtle transition-btc-colors transition-btc-shadow hover:border-btc-border-default hover:shadow-btc-1',
  medal: 'flex-shrink-0 w-btc-8 text-center',
  medalGold: 'text-btc-h3',
  medalSilver: 'text-btc-h3 opacity-80',
  medalBronze: 'text-btc-h3 opacity-70',
  rank: 'flex-shrink-0 w-btc-6 text-center text-btc-overline text-btc-text-secondary',
  company:
    'flex-1 min-w-0 text-btc-control text-btc-text-primary font-medium truncate',
  score:
    'flex-shrink-0 inline-flex items-center gap-btc-1 rounded-btc-sm px-btc-2 py-btc-1 bg-btc-bg-raised text-btc-text-primary font-btc-mono text-btc-control',
  lastActivity: 'text-btc-caption text-btc-text-secondary',
  empty: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
  loading: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
};

// ── 6. RecentActivity — Timeline feed ──
export const recentActivityStyles = {
  base: `${baseCard} p-btc-4`,
  header: baseHeader,
  title: baseTitle,
  list: 'space-y-btc-3',
  item: 'relative pl-btc-8 before:absolute before:left-btc-2 before:top-0 before:bottom-0 before:w-btc-1 before:bg-btc-border-subtle last:before:hidden',
  itemFirst: 'before:bg-btc-action-primary',
  avatar:
    'absolute left-[-14px] top-btc-1 w-btc-7 h-btc-7 rounded-btc-full bg-btc-action-primary/10 border border-btc-action-primary flex items-center justify-center',
  avatarIcon: 'w-btc-4 h-btc-4 text-btc-action-primary',
  content: 'pb-btc-2',
  companyAction: 'text-btc-control text-btc-text-primary',
  company: 'font-medium',
  action: 'text-btc-text-secondary',
  meta: 'mt-btc-1 flex items-center gap-btc-2 text-btc-caption text-btc-text-secondary',
  time: 'font-btc-mono',
  empty: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
  loading: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
};

// ── 7. DiscoverySources — Proportional bars ──
export const discoverySourcesStyles = {
  base: `${baseCard} p-btc-4`,
  header: baseHeader,
  title: baseTitle,
  list: 'space-y-btc-3',
  item: 'group',
  itemHeader: 'flex items-center justify-between gap-btc-2 mb-btc-1',
  itemLabel: 'text-btc-control text-btc-text-primary',
  itemShare: 'text-btc-caption text-btc-text-secondary font-btc-mono',
  itemBarTrack: 'h-btc-2 rounded-btc-full bg-btc-bg-raised overflow-hidden',
  itemBarFill:
    'h-full rounded-btc-full bg-btc-action-primary transition-btc-transform duration-btc-base ease-btc-standard',
  itemBarFillHover: 'group-hover:bg-btc-action-hover',
  other:
    'mt-btc-2 pt-btc-2 border-t border-btc-border-subtle text-btc-caption text-btc-text-secondary',
  empty: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
  loading: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
};

// ── 8. DataQuality — Progress bars per field ──
export const dataQualityStyles = {
  base: `${baseCard} p-btc-4`,
  header: baseHeader,
  title: baseTitle,
  list: 'space-y-btc-3',
  item: 'group',
  itemHeader: 'flex items-center justify-between gap-btc-2 mb-btc-1',
  itemField: 'text-btc-control text-btc-text-primary',
  itemCompleteness: 'text-btc-caption text-btc-text-secondary font-btc-mono',
  itemBarTrack: 'h-btc-2 rounded-btc-full bg-btc-bg-raised overflow-hidden',
  itemBarFill:
    'h-full rounded-btc-full transition-btc-transform duration-btc-base ease-btc-standard',
  itemBarFillGood: 'bg-btc-success',
  itemBarFillWarn: 'bg-btc-warning',
  itemBarFillPoor: 'bg-btc-error',
  threshold:
    'mt-btc-3 pt-btc-3 border-t border-btc-border-subtle text-btc-caption text-btc-text-secondary',
  empty: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
  loading: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
};

// ── 9. QualificationDistribution — Horizontal distribution bars ──
export const qualificationDistributionStyles = {
  base: `${baseCard} p-btc-4`,
  header: baseHeader,
  title: baseTitle,
  list: 'space-y-btc-3',
  item: 'group',
  itemHeader: 'flex items-center justify-between gap-btc-2 mb-btc-1',
  itemLevel: 'flex items-center gap-btc-2',
  levelBadge:
    'w-btc-6 h-btc-6 rounded-btc-full flex items-center justify-center text-btc-caption font-bold text-white',
  levelLabel: 'text-btc-control text-btc-text-primary',
  itemCount: 'text-btc-caption text-btc-text-secondary font-btc-mono',
  itemBarTrack:
    'flex-1 h-btc-2 rounded-btc-full bg-btc-bg-raised overflow-hidden',
  itemBarFill:
    'h-full rounded-btc-full bg-btc-action-primary transition-btc-transform duration-btc-base ease-btc-standard',
  itemBarFillHover: 'group-hover:bg-btc-action-hover',
  empty: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
  loading: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
};

// ── 10. NoFollowUp — Urgent alert cards ──
export const noFollowUpStyles = {
  base: `${baseCard} p-btc-4 border-btc-border-strong bg-btc-error-bg/30`,
  header: `${baseHeader} border-b-btc-border-strong pb-btc-2 mb-btc-3`,
  title: `${baseTitle} flex items-center gap-btc-2`,
  alertIcon: 'w-btc-5 h-btc-5 text-btc-error flex-shrink-0',
  list: 'space-y-btc-2',
  item: 'relative p-btc-3 rounded-btc-sm bg-btc-bg-app border border-btc-border-subtle',
  itemUrgent: 'border-l-2 border-l-btc-error bg-btc-error-bg/50',
  company: 'text-btc-control text-btc-text-primary font-medium',
  days: 'inline-flex items-center gap-btc-1 rounded-btc-xs px-btc-2 py-btc-1 text-btc-caption font-medium',
  daysUrgent: 'bg-btc-error-bg text-btc-error border border-btc-error/30',
  daysWarning:
    'bg-btc-warning-bg text-btc-warning border border-btc-warning/30',
  daysDefault:
    'bg-btc-bg-raised text-btc-text-secondary border border-btc-border-subtle',
  empty: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
  loading: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
};

// ── 11. ActiveOrganization — KPI dashboard ──
export const activeOrganizationStyles = {
  base: `${baseCard} p-btc-4`,
  header: baseHeader,
  title: `${baseTitle} flex items-center gap-btc-2`,
  orgBadge:
    'w-btc-8 h-btc-8 rounded-btc-md bg-btc-action-primary/10 border border-btc-action-primary flex items-center justify-center',
  orgIcon: 'w-btc-5 h-btc-5 text-btc-action-primary',
  list: 'grid grid-cols-1 sm:grid-cols-3 gap-btc-3',
  kpi: 'p-btc-3 rounded-btc-sm bg-btc-bg-app border border-btc-border-subtle',
  kpiLabel: 'text-btc-overline text-btc-text-secondary mb-btc-1',
  kpiValue: 'text-btc-h2 text-btc-text-primary font-bold',
  kpiValueMono: 'font-btc-mono',
  statusBadge:
    'inline-flex items-center gap-btc-1 rounded-btc-xs px-btc-2 py-btc-1 bg-btc-success-bg text-btc-success text-btc-caption font-medium border border-btc-success/30',
  empty: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
  loading: 'text-center py-btc-6 text-btc-caption text-btc-text-secondary',
};

// Re-export para compatibilidad (widgetStyles legacy)
export const widgetStyles = {
  base: 'bg-btc-surface border border-btc-border-default rounded-btc-md p-btc-4',
  header: 'flex items-center justify-between gap-btc-2 mb-btc-3',
  title: 'text-btc-h4 text-btc-text-primary',
  meta: 'text-btc-caption text-btc-text-secondary',
  list: 'flex flex-col gap-btc-2',
  row: 'flex items-center justify-between gap-btc-3 text-btc-control text-btc-text-primary',
  label: 'text-btc-text-secondary',
  value: 'font-medium',
  empty: 'text-btc-caption text-btc-text-secondary',
} as const;
