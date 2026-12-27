/**
 * Normalize a string for use as a URL slug (e.g. category or tag).
 * Lowercase, trim, replace spaces/slashes with hyphen, collapse multiple hyphens.
 */
export function slugify(value: string): string {
  if (typeof value !== 'string') return '';
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[\s/]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || '';
}

const SPORTS = ['football', 'hockey', 'basketball', 'baseball', 'soccer', 'lacrosse', 'volleyball', 'wrestling', 'golf'];
/** Where a blog tag leads: tags that name one of our own pages go there (tag pages are noindex), the rest to the tag page. */
export function tagHref(tag: string): string {
  const s = slugify(tag);
  const sport = SPORTS.find((x) => s === x || s === `${x}-lockers` || s === `${x}-locker-room` || s === `${x}-locker-rooms`);
  if (sport) return `/sport/${sport}`;
  if (['wood-lockers', 'wood-athletic-lockers', 'wood-sports-lockers', 'wooden-lockers'].includes(s)) return '/wood-athletic-lockers';
  if (['custom-lockers', 'athletic-lockers', 'sports-lockers', 'custom-athletic-lockers'].includes(s)) return '/custom-athletic-lockers';
  return `/tags/${s}`;
}
