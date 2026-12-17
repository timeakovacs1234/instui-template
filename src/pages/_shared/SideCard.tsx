import type { ReactNode } from 'react'
import { Card, Heading } from '@instructure/ui/v11_7'
import { useSurfaceTokens } from '../../appTheme'

// The card for `trailingContent` and for blocks of page content. Light and Dark: a package Card. Legacy
// draws side content as plain content with a title and a line under it (no card), so this does the same there.
export default function SideCard({ title, children }: { title: string; children: ReactNode }) {
  const t = useSurfaceTokens()
  if (t.key === 'legacy') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: t.space.lg }}>
        <div style={{ paddingBottom: t.space.sm, borderBottom: `${t.borderWidth} solid ${t.borderColor}` }}>
          <Heading level="h2" variant="titleCardRegular">
            {title}
          </Heading>
        </div>
        {children}
      </div>
    )
  }
  return (
    <Card>
      <div style={{ display: 'flex', flexDirection: 'column', gap: t.space.lg }}>
        <Heading level="h2" variant="titleCardRegular">
          {title}
        </Heading>
        {children}
      </div>
    </Card>
  )
}
