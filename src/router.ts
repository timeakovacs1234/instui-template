import { useSyncExternalStore } from 'react'

// Minimal hash router (no dependency). Routes look like `#/list-view/courses`. A hash route works on
// GitHub Pages under any repository name, because the server only ever sees the one index.html.

const read = () => {
  const hash = window.location.hash.replace(/^#/, '')
  return hash.startsWith('/') ? hash.split('?')[0] : '/'
}
const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

// The current route, for example "/" or "/list-view/courses". Re-renders when it changes.
export const useRoute = () => useSyncExternalStore(subscribe, read, () => '/')

// The value for a link's href.
export const hrefFor = (route: string) => `#${route}`

export const navigate = (route: string) => {
  window.location.hash = route
}
