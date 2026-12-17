import { FORUM, steps } from '../crosslink-guide/guide';
import { releaseTag } from '../crosslink-guide/history';
import { communityTools } from '../crosslink-guide/tools';
import { projectHref } from '../project-navigation';

export type TakePartRow = { id: 'test' | 'operate' | 'tools' | 'forum'; title: string; detail: string; href: string };

/**
 * The ways to take part in the feature net, for the first tab of the Crosslink page.
 * Each row opens the page that explains it; counts come from the records the guide draws.
 */
export function crosslinkTakePart(release: string = releaseTag): TakePartRow[] {
  return [
    { id: 'test', title: 'Test the app', detail: `${steps.length} steps, from installing ${release} to reporting what you found`, href: projectHref('crosslink', 'participate', 'test') },
    { id: 'operate', title: 'Run a finalizer', detail: 'Set up its identity, keep the node online and check its votes', href: projectHref('crosslink', 'participate', 'operate') },
    { id: 'tools', title: 'Use community tools', detail: `${communityTools.length} explorers, wallets, developer tools and guides`, href: projectHref('crosslink', 'participate', 'tools') },
    { id: 'forum', title: 'Ask on the forum', detail: 'Questions and reports, in the feature net thread', href: FORUM },
  ];
}
