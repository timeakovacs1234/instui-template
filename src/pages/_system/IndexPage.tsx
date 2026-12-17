import { useState } from 'react'
import {
  Checkbox,
  Heading,
  Link,
  Pill,
  SimpleSelect,
  Table,
  Text,
} from '@instructure/ui/v11_7'
import PageFrame from '../../PageFrame'
import { useSurfaceTokens } from '../../appTheme'
import { hrefFor } from '../../router'
import { ARCHETYPES, PAGES, STATUSES } from '../registry'
import type { Archetype, PageEntry, Status } from '../registry'

// The index at the root: every page in the registry, grouped by archetype, with a filter for MVP and one
// for status. It reads PAGES, so a new registry entry shows up here without any other edit.

const ALL = 'all'
const STATUS_COLOR: Record<Status, 'primary' | 'info' | 'success'> = {
  'not started': 'primary',
  drafted: 'info',
  reviewed: 'success',
}
const transparent = { background: 'transparent' }

export default function IndexPage() {
  const t = useSurfaceTokens()
  const [mvpOnly, setMvpOnly] = useState(false)
  const [status, setStatus] = useState<string>(ALL)

  const shown = PAGES.filter((p) => (!mvpOnly || p.mvp) && (status === ALL || p.status === status))
  const groups = (Object.keys(ARCHETYPES) as Archetype[])
    .map((key) => ({ key, label: ARCHETYPES[key], pages: shown.filter((p) => p.archetype === key) }))
    .filter((g) => g.pages.length > 0)

  return (
    <PageFrame
      pageTitle="All pages"
      breadcrumb={['Home']}
      activeNav="Dashboard"
      fullWidth
      description="Every page of the Canvas redesign prototype, grouped by archetype."
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: t.space.xl }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: t.space.lg }}>
          <Checkbox
            variant="toggle"
            label="MVP only"
            checked={mvpOnly}
            onChange={() => setMvpOnly((v) => !v)}
          />
          <div style={{ minWidth: '14rem' }}>
            <SimpleSelect
              renderLabel="Status"
              value={status}
              onChange={(_e, { value }) => setStatus(String(value))}
            >
              <SimpleSelect.Option id="status-all" value={ALL}>
                All statuses
              </SimpleSelect.Option>
              {STATUSES.map((s) => (
                <SimpleSelect.Option key={s} id={`status-${s}`} value={s}>
                  {s}
                </SimpleSelect.Option>
              ))}
            </SimpleSelect>
          </div>
          <Text aria-live="polite">
            Showing {shown.length} of {PAGES.length} pages
          </Text>
        </div>

        {groups.length === 0 && (
          <Text as="p">{PAGES.length === 0 ? 'No pages are registered yet.' : 'No pages match these filters.'}</Text>
        )}

        {groups.map((g) => (
          <section key={g.key} aria-labelledby={`group-${g.key}`}>
            <div style={{ marginBottom: t.space.md }}>
              <Heading level="h2" variant="titleSection" id={`group-${g.key}`}>
                {g.label} ({g.pages.length})
              </Heading>
            </div>
            <PageTable pages={g.pages} caption={`${g.label} pages`} />
          </section>
        ))}
      </div>
    </PageFrame>
  )
}

function PageTable({ pages, caption }: { pages: PageEntry[]; caption: string }) {
  return (
    <Table caption={() => caption} layout="fixed" themeOverride={transparent}>
      <Table.Head themeOverride={transparent}>
        <Table.Row themeOverride={transparent}>
          <Table.ColHeader id="title" themeOverride={transparent}>Page</Table.ColHeader>
          <Table.ColHeader id="route" themeOverride={transparent}>Route</Table.ColHeader>
          <Table.ColHeader id="mvp" themeOverride={transparent}>MVP</Table.ColHeader>
          <Table.ColHeader id="status" themeOverride={transparent}>Status</Table.ColHeader>
        </Table.Row>
      </Table.Head>
      <Table.Body themeOverride={transparent}>
        {pages.map((p) => (
          <Table.Row key={p.id} themeOverride={transparent}>
            <Table.RowHeader themeOverride={transparent}>
              {p.component ? <Link href={hrefFor(p.route)}>{p.title}</Link> : <Text>{p.title}</Text>}
              {p.sample && <Text color="secondary"> (sample)</Text>}
            </Table.RowHeader>
            <Table.Cell themeOverride={transparent}>{p.route}</Table.Cell>
            <Table.Cell themeOverride={transparent}>{p.mvp ? 'Yes' : 'No'}</Table.Cell>
            <Table.Cell themeOverride={transparent}>
              <Pill color={STATUS_COLOR[p.status]}>{p.status}</Pill>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  )
}
