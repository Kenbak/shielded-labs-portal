import { describe, expect, it } from 'vitest';
import { FORUM, steps } from '../crosslink-guide/guide';
import { communityTools } from '../crosslink-guide/tools';
import { crosslinkTakePart } from './take-part';

describe('Ways to take part in the Crosslink feature net', () => {
  it('names each way once and opens the page that explains it', () => {
    const rows = crosslinkTakePart('v21');
    expect(rows.map(row => [row.id, row.href])).toEqual([
      ['test', '?view=projects&project=crosslink&section=participate&record=test'],
      ['operate', '?view=projects&project=crosslink&section=participate&record=operate'],
      ['tools', '?view=projects&project=crosslink&section=participate&record=tools'],
      ['forum', FORUM],
    ]);
  });

  it('reads its counts and release from the records the guide draws', () => {
    const detail = (id: string, release = 'v21') => crosslinkTakePart(release).find(row => row.id === id)!.detail;
    expect(detail('test')).toContain(`${steps.length} steps`);
    expect(detail('test')).toContain('v21');
    expect(detail('test', 'v99')).toContain('v99');
    expect(detail('tools')).toContain(String(communityTools.length));
  });

  it('describes the work without promising a reward or urging anyone', () => {
    const copy = crosslinkTakePart('v21').map(row => `${row.title} ${row.detail}`).join(' ');
    expect(copy).not.toMatch(/reward|earn|ZEC\b|join us|help shape|!/i);
  });
});
