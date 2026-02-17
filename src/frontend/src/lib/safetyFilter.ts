const FORBIDDEN_TERMS = ['18+', 'nude', 'violence', 'hate', 'kill', 'suicide', 'drugs'];

export function isValidQuery(text: string): boolean {
  const lowerText = text.toLowerCase();
  return !FORBIDDEN_TERMS.some((term) => lowerText.includes(term.toLowerCase()));
}
