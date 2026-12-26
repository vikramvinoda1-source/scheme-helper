/** Our own simple line icons. They only decorate a text label, so screen readers skip them. */
const SHAPES: Record<string, string> = {
  farming: 'M12 21v-9M12 14c-5 0-7-3-7-7 5 0 7 3 7 7zM12 11c0-4 2-7 7-7 0 4-2 7-7 7zM5 21h14',
  health: 'M12 20S4 15 4 9.5A4.2 4.2 0 0 1 12 7.600a4.200 4.200 0 0 1 8 1.900C20 15 12 20 12 20zM12 10v5M9.500 12.500h5',
  education: 'M12 6C10 4.500 7 4 4 4v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14',
  employment: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16M12 12v2',
  housing: 'M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6',
  daily_wage: 'M13 6l5 5M4 20l9-9M11 4l9 9 1-3-9-9-3 1z',
  small_business: 'M4 10l1-5h14l1 5M5 10v10h14V10M4 10h16M9 20v-6h6v6',
  student: 'M2 9l10-5 10 5-10 5zM6 11v5c2 2 10 2 12 0v-5M22 9v6',
  unemployed: 'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500L21 21',
  other: 'M6 12h.01M12 12h.01M18 12h.01',
  up: 'M7 11v9H4v-9zM7 11l4-8c2 0 3 1 3 3l-1 4h5c2 0 2.500 1.500 2 3l-1.500 5c-.3 1.200-1 2-2.500 2H7',
  down: 'M7 13V4H4v9zM7 13l4 8c2 0 3-1 3-3l-1-4h5c2 0 2.500-1.500 2-3l-1.500-5C18.200 4.800 17.500 4 16 4H7',
  check: 'M5 13l4 4L19 7',
  cross: 'M6 6l12 12M18 6L6 18',
  back: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
  bin: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',
  phone: 'M6 3h4l2 5-3 2c1 2 3 4 5 5l2-3 5 2v4c0 2-1 3-3 3C11 21 3 13 3 6c0-2 1-3 3-3z',
  lock: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',
}

export function Icon({ name }: { name: string }) {
  if (!SHAPES[name]) return null
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={SHAPES[name]} />
    </svg>
  )
}
