import { Button, List, Text } from '@instructure/ui/v11_7'
import PageFrame from '../../PageFrame'
import { useSurfaceTokens } from '../../appTheme'
import { courseNavFor, SAMPLE_COURSE_NAME } from '../../sampleCourse'
import SideCard from '../_shared/SideCard'
import { SAMPLE_ANNOUNCEMENTS, SAMPLE_DEADLINES } from '../_shared/sampleData'

// ARCHETYPE: detail view. One item shown in full: its summary, related content and what you can do with it.
// Wrapper props: course, description, actions, contentTabList, trailingContent, fullWidth (false).
// See docs/page-archetypes.md.
export default function ExampleDetailView() {
  const t = useSurfaceTokens()
  return (
    <PageFrame
      pageTitle={SAMPLE_COURSE_NAME}
      breadcrumb={['Home', 'Courses']}
      activeNav="Courses"
      course={courseNavFor('Home')}
      description="Fall 2026 · 142 students · Taught by Avery Lindqvist"
      actions={
        <>
          <Button color="primary">Edit course</Button>
          <Button color="secondary">Publish</Button>
        </>
      }
      contentTabList={{ title: 'On this page', items: ['Overview', 'Announcements', 'Deadlines'] }}
      trailingContent={
        <SideCard title="Course details">
          <Text as="p">Section A01 · Mondays and Wednesdays, 10:00 to 11:15.</Text>
        </SideCard>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: t.gapCards }}>
        <SideCard title="Overview">
          <Text as="p">
            An introduction to programming and problem solving. Students build small programs each week and finish with a team project.
          </Text>
        </SideCard>
        <SideCard title="Announcements">
          <List isUnstyled margin="0" itemSpacing="small">
            {SAMPLE_ANNOUNCEMENTS.map((a) => (
              <List.Item key={a.title}>
                <Text weight="bold">{a.title}</Text>
                <br />
                <Text color="secondary" size="small">{a.author} · {a.date}</Text>
              </List.Item>
            ))}
          </List>
        </SideCard>
        <SideCard title="Deadlines">
          <List isUnstyled margin="0" itemSpacing="small">
            {SAMPLE_DEADLINES.map((d) => (
              <List.Item key={d.title}>
                <Text weight="bold">{d.title}</Text> <Text color="secondary">{d.course} · due {d.due}</Text>
              </List.Item>
            ))}
          </List>
        </SideCard>
      </div>
    </PageFrame>
  )
}
