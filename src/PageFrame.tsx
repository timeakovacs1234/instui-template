import { useContext, useLayoutEffect } from 'react'
import { FrameContext } from './frameContext'
import type { Frame } from './frameContext'

// How a page talks to the app shell. The shell draws the one DesktopWrapper (global nav, header, theme
// switcher) and keeps it mounted between pages, so the nav keeps its collapsed state, its open sub
// navigation and the theme. A page does not render DesktopWrapper itself. It renders `<PageFrame>` with
// the same props, and the shell puts them on the shared wrapper.

export default function PageFrame(props: Frame) {
  const publish = useContext(FrameContext)
  // Runs after every render of the page, before the browser paints, so the wrapper never shows stale props.
  useLayoutEffect(() => {
    publish(props)
  })
  return null
}
