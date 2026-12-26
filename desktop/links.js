/*
 * Which links may leave the Windows app and open in the user's own browser, phone or mail program.
 * Everything else is refused, so a mistake in our data could never open a strange website or program.
 */
const OTHER_OFFICIAL_SITES = ['www.cmchistn.com'] // Tamil Nadu's health insurance scheme does not use .gov.in

export function mayOpenOutside(address) {
  if (/^tel:\+?[\d-]{3,16}$/.test(address) || /^mailto:[\w.-]+@[\w.-]+$/.test(address)) return true
  if (!URL.canParse(address)) return false
  const { protocol, hostname } = new URL(address)
  return protocol === 'https:' && (hostname.endsWith('.gov.in') || OTHER_OFFICIAL_SITES.includes(hostname))
}
