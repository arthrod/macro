import type { EntityData } from '@macro-entity';
import type { ClientFilter } from './ViewConfig';

// Note: CATEGORY_PERSONAL seems to be exactly those emails that are not marked as CATEGORY_UPDATES, CATEGORY_PROMOTIONS, CATEGORY_SOCIAL, or CATEGORY_FORUMS, so we probably don't need to specify both.
const SIGNAL_PRIORITY_LABELS = new Set([
  'CATEGORY_PERSONAL',
  'SENT',
  // 'IMPORTANT',
]);

const SIGNAL_DEPRIORITY_LABELS = new Set([
  'CATEGORY_UPDATES',
  'CATEGORY_PROMOTIONS',
  'CATEGORY_SOCIAL',
  'CATEGORY_FORUMS',
]);

const getLabelTokens = (
  labels?: Array<{ id?: string; providerLabelId?: string; name?: string }>
): string[] => {
  if (!labels?.length) return [];

  const tokens: string[] = [];
  for (const label of labels) {
    if (label.id) tokens.push(label.id);
    if (label.providerLabelId) tokens.push(label.providerLabelId);
    if (label.name) tokens.push(label.name);
  }

  return tokens.map((token) => token.toUpperCase());
};

const isSignalEmail = (entity: Extract<EntityData, { type: 'email' }>) => {
  const labelTokens = getLabelTokens(entity.labels);
  const hasPriorityLabel = labelTokens.some((label) =>
    SIGNAL_PRIORITY_LABELS.has(label)
  );
  const hasDeprioritizingLabel = labelTokens.some((label) =>
    SIGNAL_DEPRIORITY_LABELS.has(label)
  );

  return (
    Boolean(entity.metadata?.known_sender) ||
    hasPriorityLabel ||
    !hasDeprioritizingLabel
  );
};

export const signalFilter: ClientFilter = {
  id: 'signal',
  predicate: (entity, _ctx) => {
    if (entity.type !== 'email') return true;
    return isSignalEmail(entity);
  },
};

export const noiseFilter: ClientFilter = {
  id: 'noise',
  predicate: (entity, ctx) => !signalFilter.predicate(entity, ctx),
};
