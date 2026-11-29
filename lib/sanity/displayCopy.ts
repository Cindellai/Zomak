// Sanity may still contain older brand spelling in published copy.
export function normaliseDisplayCopy<T>(value: T): T {
  if (typeof value === 'string') {
    return value.replace(/\bZOMAK\b/g, 'Zomak') as T
  }

  if (Array.isArray(value)) {
    return value.map(normaliseDisplayCopy) as T
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [
        key,
        /(?:href|url|slug|email)$/i.test(key) ? entry : normaliseDisplayCopy(entry)
      ])
    ) as T
  }

  return value
}
