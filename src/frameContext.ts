import { createContext } from 'react'
import type { DesktopWrapperProps } from './DesktopWrapper'

// The wrapper props a page publishes to the app shell (see PageFrame.tsx).
export type Frame = DesktopWrapperProps
export const FrameContext = createContext<(frame: Frame) => void>(() => {})
