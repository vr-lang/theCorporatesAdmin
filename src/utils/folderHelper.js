const ALLOWED_SLUGS = new Set([
  'home',
  'about',
  'gallery',
  'faculty',
  'team',
  'sponsors',
  'misc',
]);

export function resolveUploadFolder(rawFolder) {
  if (!rawFolder || typeof rawFolder !== 'string') {
    return 'corporates/misc';
  }
  const normalized = rawFolder.trim().toLowerCase().replace(/^corporates\//, '');
  const slug = ALLOWED_SLUGS.has(normalized) ? normalized : 'misc';
  return `corporates/${slug}`;
}
