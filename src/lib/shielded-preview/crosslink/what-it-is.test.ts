import { describe, expect, it } from 'vitest';
import documents from '../editorial/documents.json';
import { sourceHref } from '../editorial/library';
import type { ContentNode } from '../editorial/types';
import { crosslinkWhatItIs } from './what-it-is';

const plain = (node: ContentNode): string => typeof node === 'string' ? node : node.children.map(plain).join('');
const faq = documents.find(document => document.id === 'crosslink-faq')!;
const faqText = faq.body.map(node => plain(node as ContentNode)).join(' ');
const brief = crosslinkWhatItIs();

// What each part sums up, in the FAQ's own words. If an import changes one of these, read that part again.
const basis: Record<string, string[]> = {
  today: ['as more blocks are mined, the chance of earlier ones being rolled back decreases, but there is never complete certainty'],
  with: [
    'they finalize blocks by confirming them as irreversible once sufficient consensus is reached',
    'the Proof-of-Work miners are still the validators who produce and verify blocks',
    'lets Zcash holders lock up their ZEC',
    'charged by their selected finalizer',
    'once a block is finalized, it cannot be reversed in practice',
  ],
  supply: [
    'it does not replace mining or change how blocks are produced',
    'come directly from Zcash’s existing block rewards, and not from new inflation. The 21 million coin cap remains unchanged.',
    'block rewards would be split 40% to miners, 40% to stakers, and 20% to the Dev Fund',
  ],
};

describe('What Crosslink is, for a reader new to it', () => {
  it('explains it in three short parts, each resting on the official FAQ', () => {
    expect(brief.parts.map(part => [part.id, part.label])).toEqual([['today', 'Zcash today'], ['with', 'With Crosslink'], ['supply', 'Mining and supply']]);
    for (const part of brief.parts) for (const sentence of basis[part.id]) expect(faqText, part.id).toContain(sentence);
  });

  it('opens the FAQ answer to the same question, inside the portal', () => {
    expect(brief.source).toBe(`${faq.source}#what-is-crosslink`);
    expect(sourceHref(brief.source)).toBe('?view=projects&project=crosslink&section=faq&record=crosslink-faq#what-is-crosslink');
  });

  it('describes a proposal: conditional, and without arguing for it', () => {
    const [, withCrosslink, supply] = brief.parts;
    for (const part of [withCrosslink, supply]) expect(part.text).toMatch(/\bwould\b/);
    const copy = brief.parts.map(part => `${part.label} ${part.text}`).join(' ');
    // Claims the debate disputes, promises and invitations stay out of a description.
    expect(copy).not.toMatch(/\b(more secure|safer|stronger|better|faster|easier|protects?|earn|yield|guarantee[sd]?|will|soon|join)\b|!/i);
    // Numbers of the design still change between drafts; only the cap, which the proposal keeps, is named.
    expect(copy.match(/\d+/g)).toEqual(['21']);
  });

  it('stays short enough to read at a glance', () => {
    for (const part of brief.parts) expect(part.text.length, part.id).toBeLessThanOrEqual(210);
  });
});
