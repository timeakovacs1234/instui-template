import { lazy } from 'react'
import type { ComponentType, LazyExoticComponent } from 'react'

// The page registry: one entry per page of the prototype. Adding a page = one file under
// `src/pages/<archetype>/` plus one entry in PAGES below. Nothing else needs editing:
// the router, the index page and the global nav links all read this list.

export const ARCHETYPES = {
  'list-view': 'List view',
  'detail-view': 'Detail view',
  'settings-form': 'Settings form',
  dashboard: 'Dashboard',
  editor: 'Editor',
} as const
export type Archetype = keyof typeof ARCHETYPES

export const STATUSES = ['not started', 'drafted', 'reviewed'] as const
export type Status = (typeof STATUSES)[number]

export type PageEntry = {
  id: string // unique, kebab-case, also the file name in kebab-case
  title: string // what the index shows and the browser tab says
  archetype: Archetype
  route: string // starts with "/", unique, for example "/list-view/courses"
  mvp: boolean // part of the clickable MVP flow
  status: Status
  // The page itself. Leave it out for a page that is planned but not built yet (status "not started").
  component?: LazyExoticComponent<ComponentType>
  // Global nav label that opens this page: a main item (Dashboard, Calendar, Inbox, History, Help), a
  // Courses sub navigation option (Overview, Course catalog, or a course name) or a course menu item
  // (Home, Assignments, Grades, ...). Items without a page stay inert. Use each label on one page only.
  navLabel?: string
  sample?: boolean // a scaffold example, not a real page
}

// Lazy so each page is its own chunk: the prototype can hold hundreds of pages and still start fast.
const load = (importer: () => Promise<{ default: ComponentType }>) => lazy(importer)

export const PAGES: PageEntry[] = [
  // Add entries here, grouped by archetype. Example:
  // {
  //   id: 'course-list', title: 'Courses', archetype: 'list-view', route: '/list-view/course-list',
  //   mvp: true, status: 'drafted', navLabel: 'Course catalog',
  //   component: load(() => import('./list-view/CourseList')),
  // },
]
void load // keeps the helper in use while the list is empty

// The page that opens when a nav item with this label is chosen, if one is built.
export const pageForNavLabel = (label: string) => PAGES.find((p) => p.navLabel === label && p.component)
export const pageForRoute = (route: string) => PAGES.find((p) => p.route === route && p.component)
