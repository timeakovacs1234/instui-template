import { useState } from 'react'
import {
  BoldInstUIIcon,
  Button,
  Checkbox,
  IconButton,
  ItalicInstUIIcon,
  ListInstUIIcon,
  SimpleSelect,
  Tabs,
  Text,
  TextArea,
  TextInput,
} from '@instructure/ui/v11_7'
import PageFrame from '../../PageFrame'
import { useSurfaceTokens } from '../../appTheme'
import { courseNavFor, SAMPLE_COURSE_NAME } from '../../sampleCourse'
import SideCard from '../_shared/SideCard'

// ARCHETYPE: editor. One piece of content being written: a title, a toolbar, a body, an edit and preview
// switch, and page options beside it. Wrapper props: course, description, actions (Save draft, Publish),
// tabs (Edit and Preview), contentTabList (outline), trailingContent (options), fullWidth (true).
// See docs/page-archetypes.md.
const OUTLINE = ['Introduction', 'Learning goals', 'Schedule']

export default function ExampleEditor() {
  const t = useSurfaceTokens()
  const [tab, setTab] = useState(0)
  const [title, setTitle] = useState('Course introduction')
  const [body, setBody] = useState('Welcome to the course. Here is what we will cover this term.')
  const modern = t.key !== 'legacy'

  const tabs = (
    <Tabs onRequestTabChange={(_e, { index }) => setTab(index)}>
      <Tabs.Panel renderTitle="Edit" id="edit" isSelected={tab === 0} padding="none" />
      <Tabs.Panel renderTitle="Preview" id="preview" isSelected={tab === 1} padding="none" />
    </Tabs>
  )

  return (
    <PageFrame
      pageTitle="Edit page"
      breadcrumb={['Home', 'Courses', SAMPLE_COURSE_NAME, 'Pages']}
      activeNav="Courses"
      course={courseNavFor('Pages')}
      fullWidth
      description="Changes are saved as a draft until you publish."
      actions={
        <>
          <Button color="primary">Publish</Button>
          <Button color="secondary">Save draft</Button>
        </>
      }
      tabs={modern ? tabs : undefined}
      contentTabList={{ title: 'Outline', items: OUTLINE }}
      trailingContent={
        <SideCard title="Page options">
          <div style={{ display: 'flex', flexDirection: 'column', gap: t.gapInputs }}>
            <Checkbox label="Students can edit" value="edit" variant="toggle" />
            <SimpleSelect renderLabel="Visible to" defaultValue="all">
              <SimpleSelect.Option id="all" value="all">Everyone in the course</SimpleSelect.Option>
              <SimpleSelect.Option id="staff" value="staff">Teachers only</SimpleSelect.Option>
            </SimpleSelect>
          </div>
        </SideCard>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: t.gapCardsMd }}>
        {!modern && tabs}
        {tab === 0 ? (
          <>
            <TextInput renderLabel="Page title" value={title} onChange={(_e, v) => setTitle(v)} />
            <div style={{ display: 'flex', gap: t.gapButtons }} role="toolbar" aria-label="Text formatting">
              <IconButton screenReaderLabel="Bold" withBackground={false} withBorder={false}><BoldInstUIIcon /></IconButton>
              <IconButton screenReaderLabel="Italic" withBackground={false} withBorder={false}><ItalicInstUIIcon /></IconButton>
              <IconButton screenReaderLabel="Bulleted list" withBackground={false} withBorder={false}><ListInstUIIcon /></IconButton>
            </div>
            <TextArea label="Page content" height="16rem" value={body} onChange={(e) => setBody(e.target.value)} />
          </>
        ) : (
          <SideCard title={title}>
            <Text as="p">{body}</Text>
          </SideCard>
        )}
      </div>
    </PageFrame>
  )
}
