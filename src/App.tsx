import { Suspense, memo, useCallback, useEffect, useState } from 'react'
import { InstUISettingsProvider } from '@instructure/ui/v11_7'
import DesktopWrapper from './DesktopWrapper'
import ThemeSwitcher from './ThemeSwitcher'
import { FrameContext } from './frameContext'
import type { Frame } from './frameContext'
import { AppThemeContext, THEMES } from './appTheme'
import type { ThemeKey } from './appTheme'
import { useRoute, navigate } from './router'
import { pageForNavLabel, pageForRoute } from './pages/registry'
import type { PageEntry } from './pages/registry'
import IndexPage from './pages/_system/IndexPage'
import NotFoundPage from './pages/_system/NotFoundPage'

// The app shell. It renders once: theme providers, the one DesktopWrapper (global nav, header, content
// area) and the theme switcher. Pages render inside it. A page renders <PageFrame {...wrapperProps}> and
// the shell hands those props to the shared wrapper (see PageFrame.tsx), so moving between pages keeps
// the nav's collapsed state, its open sub navigation and the selected theme.

// Renders the page for the current route. Memoized on purpose: when the shell re-renders because a page
// published new wrapper props, the page must not render again (it would publish again, in a loop).
const PageSlot = memo(function PageSlot({ route }: { route: string }) {
  if (route === '/') return <IndexPage />
  const entry: PageEntry | undefined = pageForRoute(route)
  if (!entry?.component) return <NotFoundPage />
  const Page = entry.component
  return (
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  )
})

export default function App() {
  const [themeKey, setThemeKey] = useState<ThemeKey>('light')
  const [frame, setFrame] = useState<Frame | null>(null)
  const route = useRoute()
  const publish = useCallback((f: Frame) => setFrame(f), [])

  // New page: start at the top and name the tab after it.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route])
  useEffect(() => {
    document.title = frame ? `${frame.pageTitle} · Canvas redesign` : 'Canvas redesign'
  }, [frame?.pageTitle]) // eslint-disable-line react-hooks/exhaustive-deps

  // A nav item, sub navigation option or course menu item was chosen. It opens its page if there is one
  // and does nothing otherwise.
  const onNavigate = (label: string) => {
    const target = pageForNavLabel(label)
    if (target) navigate(target.route)
  }

  return (
    <AppThemeContext.Provider value={themeKey}>
      <InstUISettingsProvider theme={THEMES[themeKey]}>
        <FrameContext.Provider value={publish}>
          <PageSlot route={route} />
        </FrameContext.Provider>
        {frame && (
          <DesktopWrapper
            {...frame}
            onNavigate={onNavigate}
            onOpenCourse={(course) => onNavigate(course.name)}
          >
            {frame.children}
          </DesktopWrapper>
        )}
        {/* Theme switcher overlay: movable and collapsible (see ThemeSwitcher.tsx) */}
        <ThemeSwitcher themeKey={themeKey} onChange={setThemeKey} />
      </InstUISettingsProvider>
    </AppThemeContext.Provider>
  )
}
