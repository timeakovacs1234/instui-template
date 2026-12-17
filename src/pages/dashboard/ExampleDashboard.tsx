import { useState } from 'react'
import { Heading, List, ProgressBar, Text } from '@instructure/ui/v11_7'
import PageFrame from '../../PageFrame'
import SegmentedControl from '../../SegmentedControl'
import { useSurfaceTokens } from '../../appTheme'
import SideCard from '../_shared/SideCard'
import { SAMPLE_COURSES, SAMPLE_DEADLINES } from '../_shared/sampleData'

// ARCHETYPE: dashboard. A glance at several things at once: numbers, progress and short lists in a grid of
// cards. Wrapper props: description, headerSlot (a range switch), trailingContent, fullWidth (true).
// See docs/page-archetypes.md.
export default function ExampleDashboard() {
  const t = useSurfaceTokens()
  const [range, setRange] = useState('week')
  const published = SAMPLE_COURSES.filter((c) => c.published)
  const students = published.reduce((sum, c) => sum + c.students, 0)

  return (
    <PageFrame
      pageTitle="Dashboard"
      breadcrumb={['Home']}
      activeNav="Dashboard"
      fullWidth
      description="What needs your attention this term. Sample data only."
      headerSlot={
        <SegmentedControl
          label="Time range"
          value={range}
          onChange={setRange}
          options={[
            { value: 'week', label: 'This week' },
            { value: 'month', label: 'This month' },
          ]}
        />
      }
      trailingContent={
        <SideCard title="Coming up">
          <List isUnstyled margin="0" itemSpacing="small">
            {SAMPLE_DEADLINES.map((d) => (
              <List.Item key={d.title}>
                <Text weight="bold">{d.title}</Text>
                <br />
                <Text color="secondary" size="small">{d.course} · due {d.due}</Text>
              </List.Item>
            ))}
          </List>
        </SideCard>
      }
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(16rem, 1fr))',
          gap: t.gapCards,
        }}
      >
        <SideCard title="Published courses">
          <Heading level="h3" variant="titlePageDesktop">{published.length}</Heading>
          <Text color="secondary">of {SAMPLE_COURSES.length} courses, {range === 'week' ? 'this week' : 'this month'}</Text>
        </SideCard>
        <SideCard title="Students enrolled">
          <Heading level="h3" variant="titlePageDesktop">{students}</Heading>
          <Text color="secondary">across published courses</Text>
        </SideCard>
        <SideCard title="Grading progress">
          <ProgressBar
            screenReaderLabel="Grading progress"
            valueNow={68}
            valueMax={100}
            renderValue={({ valueNow, valueMax }) => `${valueNow} of ${valueMax} percent`}
          />
          <Text color="secondary">Sample progress for all courses</Text>
        </SideCard>
      </div>
    </PageFrame>
  )
}
