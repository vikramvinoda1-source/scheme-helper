// The first file the browser runs. It fetches the app (start.tsx) together with its style file and starts it when both
// are here. Until then, people see the message of the start page (see vite.config.ts). If a file never comes, it stays.
void import('./start')
