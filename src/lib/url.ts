import history from '../data/history.json';
import roadmap from '../data/roadmap.json';
import stats from '../data/stats.json';
/** Address of a page or a file in public/, with the site's folder in front. */
export const url = (path = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
/** Extra pages for the menu; each one shows up as soon as its data file has an entry. */
export const extraPages: [string, string][] = [
  ...((history as unknown[]).length ? [[url('how-it-was-made/'), 'How it was made'] as [string, string]] : []),
  ...(roadmap.next.length || roadmap.planned.length ? [[url('roadmap/'), 'Roadmap'] as [string, string]] : []),
  ...(stats.ready ? [[url('stats-for-nerds/'), 'Stats for nerds'] as [string, string]] : []),
];
