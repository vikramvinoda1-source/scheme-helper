export const LANGUAGES = [
  { id: 'en', name: 'English' },
  { id: 'ta', name: 'தமிழ்' },
  { id: 'hi', name: 'हिन्दी' },
  { id: 'ml', name: 'മലയാളം' },
] as const
export type Lang = (typeof LANGUAGES)[number]['id']

/** The first language to show: the device's own language if we have it, otherwise English. */
export function deviceLanguage(wanted: readonly string[] = navigator.languages ?? []): Lang {
  for (const tag of wanted) {
    const known = LANGUAGES.find(({ id }) => id === tag.toLowerCase().split('-')[0])
    if (known) return known.id
  }
  return 'en'
}
