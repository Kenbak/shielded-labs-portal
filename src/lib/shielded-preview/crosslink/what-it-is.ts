import catalog from '../editorial/catalog.json';

export type CrosslinkPart = { id: 'today' | 'with' | 'supply'; label: string; text: string };

/**
 * What Crosslink is, in three short parts, for a reader who has never heard of it. The words are the portal's and
 * the content is the official FAQ's: what-it-is.test.ts holds the sentences each part sums up and fails when an
 * import no longer has them. It describes the design; the case for and against it belongs to the debate.
 */
export function crosslinkWhatItIs(): { source: string; parts: CrosslinkPart[] } {
  const faq = catalog.find(entry => entry.id === 'crosslink-faq');
  if (!faq) throw new Error('What Crosslink is needs the FAQ it sums up');
  return {
    source: `${faq.source}#what-is-crosslink`,
    parts: [
      { id: 'today', label: 'Zcash today', text: 'Miners add new blocks to the chain. With each one, earlier payments become harder to reverse, but there is never complete certainty.' },
      { id: 'with', label: 'With Crosslink', text: 'A second group, called finalizers, would confirm the blocks miners produce. Holders would back them by locking up ZEC (staking). A finalized block is designed not to be reversed.' },
      { id: 'supply', label: 'Mining and supply', text: 'Miners would still produce every block, and the supply cap would stay at 21 million. Stakers would be paid from the block reward that pays miners today.' },
    ],
  };
}
