import { useState } from 'react'
import { Button, Link, Pill, Table, Tabs, Text } from '@instructure/ui/v11_7'
import PageFrame from '../../PageFrame'
import { DemoFilters } from '../../DesktopWrapper'
import { useSurfaceTokens } from '../../appTheme'
import { hrefFor } from '../../router'
import SideCard from '../_shared/SideCard'
import { SAMPLE_COURSES } from '../_shared/sampleData'

// ARCHETYPE: list view. A page whose job is to find one item in many (a table of items with search,
// sorting, filters and a status tab). Wrapper props: description, actions, tabs, showFilters, filterContent,
// trailingContent, fullWidth. See docs/page-archetypes.md.
const transparent = { background: 'transparent' }
type TabKey = 'all' | 'published' | 'unpublished'

export default function ExampleListView() {
  const t = useSurfaceTokens()
  const [tab, setTab] = useState<TabKey>('all')
  const rows = SAMPLE_COURSES.filter((c) => tab === 'all' || (tab === 'published') === c.published)

  const tabs = (
    <Tabs onRequestTabChange={(_e, { index }) => setTab((['all', 'published', 'unpublished'] as TabKey[])[index])}>
      <Tabs.Panel renderTitle="All" id="all" isSelected={tab === 'all'} padding="none" />
      <Tabs.Panel renderTitle="Published" id="published" isSelected={tab === 'published'} padding="none" />
      <Tabs.Panel renderTitle="Unpublished" id="unpublished" isSelected={tab === 'unpublished'} padding="none" />
    </Tabs>
  )
  const modern = t.key !== 'legacy'

  return (
    <PageFrame
      pageTitle="Course catalog"
      breadcrumb={['Home', 'Courses']}
      activeNav="Courses"
      fullWidth
      description="Every course you teach or manage. Sample data only."
      actions={
        <>
          <Button color="primary">Create course</Button>
          <Button color="secondary">Import courses</Button>
        </>
      }
      tabs={modern ? tabs : undefined}
      showFilters
      filterContent={<DemoFilters />}
      trailingContent={
        <SideCard title="This term">
          <Text as="p">{SAMPLE_COURSES.filter((c) => c.published).length} published, {SAMPLE_COURSES.filter((c) => !c.published).length} not yet published.</Text>
        </SideCard>
      }
    >
      {/* Legacy has no tabs slot, so the tabs sit at the top of the content there. */}
      {!modern && <div style={{ marginBottom: t.space.lg }}>{tabs}</div>}
      <Table caption={() => 'Courses'} themeOverride={transparent}>
        <Table.Head themeOverride={transparent}>
          <Table.Row themeOverride={transparent}>
            <Table.ColHeader id="name" themeOverride={transparent}>Course</Table.ColHeader>
            <Table.ColHeader id="code" themeOverride={transparent}>Code</Table.ColHeader>
            <Table.ColHeader id="term" themeOverride={transparent}>Term</Table.ColHeader>
            <Table.ColHeader id="students" themeOverride={transparent}>Students</Table.ColHeader>
            <Table.ColHeader id="status" themeOverride={transparent}>Status</Table.ColHeader>
          </Table.Row>
        </Table.Head>
        <Table.Body themeOverride={transparent}>
          {rows.map((c) => (
            <Table.Row key={c.id} themeOverride={transparent}>
              <Table.RowHeader themeOverride={transparent}>
                <Link href={hrefFor('/detail-view/example')}>{c.name}</Link>
              </Table.RowHeader>
              <Table.Cell themeOverride={transparent}>{c.code}</Table.Cell>
              <Table.Cell themeOverride={transparent}>{c.term}</Table.Cell>
              <Table.Cell themeOverride={transparent}>{c.students}</Table.Cell>
              <Table.Cell themeOverride={transparent}>
                <Pill color={c.published ? 'success' : 'primary'}>{c.published ? 'Published' : 'Unpublished'}</Pill>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </PageFrame>
  )
}
