export function isValidSlug(slug: string) {
  return /^[a-z0-9-]+$/.test(slug);
}
