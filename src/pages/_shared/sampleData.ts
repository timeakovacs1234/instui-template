// Synthetic data for the scaffold pages. Made-up names and courses only. Never real student or employee data.

export type SampleCourse = {
  id: string
  name: string
  code: string
  term: string
  students: number
  published: boolean
}

export const SAMPLE_COURSES: SampleCourse[] = [
  { id: 'cs101', name: 'Intro to Computer Science', code: 'CS101', term: 'Fall 2026', students: 142, published: true },
  { id: 'eng1', name: 'College Writing', code: 'ENG1', term: 'Fall 2026', students: 88, published: true },
  { id: 'calc2', name: 'Advanced Calculus', code: 'CALC2', term: 'Fall 2026', students: 54, published: false },
  { id: 'hist101', name: 'World History', code: 'HIST101', term: 'Spring 2027', students: 97, published: false },
  { id: 'bio110', name: 'Principles of Biology', code: 'BIO110', term: 'Fall 2026', students: 121, published: true },
  { id: 'art200', name: 'Modern Art Studio', code: 'ART200', term: 'Spring 2027', students: 31, published: false },
]

export const SAMPLE_ANNOUNCEMENTS = [
  { title: 'Welcome to the term', author: 'Avery Lindqvist', date: 'Sep 2, 2026' },
  { title: 'Lab sections are now open', author: 'Avery Lindqvist', date: 'Sep 9, 2026' },
  { title: 'Midterm review session', author: 'Jordan Okafor', date: 'Oct 14, 2026' },
]

export const SAMPLE_DEADLINES = [
  { title: 'Problem set 3', course: 'CS101', due: 'Mon, Dec 21' },
  { title: 'Essay draft', course: 'ENG1', due: 'Tue, Dec 22' },
  { title: 'Lab report 5', course: 'BIO110', due: 'Thu, Dec 24' },
]
