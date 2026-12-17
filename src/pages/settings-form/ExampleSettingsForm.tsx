import { useState } from 'react'
import {
  Button,
  Checkbox,
  CheckboxGroup,
  FormFieldGroup,
  RadioInput,
  RadioInputGroup,
  SimpleSelect,
  Tabs,
  TextArea,
  TextInput,
} from '@instructure/ui/v11_7'
import PageFrame from '../../PageFrame'
import FigmaAlert from '../../FigmaAlert'
import { useSurfaceTokens } from '../../appTheme'
import { courseNavFor, SAMPLE_COURSE_NAME } from '../../sampleCourse'

// ARCHETYPE: settings form. Labeled fields in a narrow, readable column, saved together. Wrapper props:
// course, description, actions (Save and Cancel), tabs for groups of settings, fullWidth (false).
// See docs/page-archetypes.md.
export default function ExampleSettingsForm() {
  const t = useSurfaceTokens()
  const [tab, setTab] = useState(0)
  const [saved, setSaved] = useState(false)
  const modern = t.key !== 'legacy'

  const tabs = (
    <Tabs onRequestTabChange={(_e, { index }) => setTab(index)}>
      <Tabs.Panel renderTitle="Course details" id="details" isSelected={tab === 0} padding="none" />
      <Tabs.Panel renderTitle="Access" id="access" isSelected={tab === 1} padding="none" />
    </Tabs>
  )

  return (
    <PageFrame
      pageTitle="Settings"
      breadcrumb={['Home', 'Courses', SAMPLE_COURSE_NAME]}
      activeNav="Courses"
      course={courseNavFor('Settings')}
      fullWidth={false}
      description="Names, dates and access for this course."
      actions={
        <>
          <Button color="primary" onClick={() => setSaved(true)}>Save changes</Button>
          <Button color="secondary" onClick={() => setSaved(false)}>Cancel</Button>
        </>
      }
      tabs={modern ? tabs : undefined}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: t.gapCardsMd }}>
        {!modern && tabs}
        {saved && (
          <FigmaAlert variant="success" type="inline" dismissible onDismiss={() => setSaved(false)}>
            Settings saved.
          </FigmaAlert>
        )}
        {tab === 0 ? (
          <FormFieldGroup description="Course details" layout="stacked" rowSpacing="medium">
            <TextInput renderLabel="Course name" defaultValue={SAMPLE_COURSE_NAME} isRequired />
            <TextInput renderLabel="Course code" defaultValue="CS101-FA26" />
            <SimpleSelect renderLabel="Term" defaultValue="fall">
              <SimpleSelect.Option id="fall" value="fall">Fall 2026</SimpleSelect.Option>
              <SimpleSelect.Option id="spring" value="spring">Spring 2027</SimpleSelect.Option>
            </SimpleSelect>
            <TextArea label="Description" defaultValue="An introduction to programming and problem solving." height="8rem" />
          </FormFieldGroup>
        ) : (
          <FormFieldGroup description="Access" layout="stacked" rowSpacing="medium">
            <RadioInputGroup name="visibility" description="Who can see this course" defaultValue="enrolled">
              <RadioInput value="enrolled" label="Enrolled students only" />
              <RadioInput value="institution" label="Everyone at the institution" />
              <RadioInput value="public" label="Anyone with the link" />
            </RadioInputGroup>
            <CheckboxGroup name="features" description="Features" defaultValue={['discussions']}>
              <Checkbox label="Discussions" value="discussions" />
              <Checkbox label="Student groups" value="groups" />
              <Checkbox label="Collaborations" value="collab" />
            </CheckboxGroup>
          </FormFieldGroup>
        )}
      </div>
    </PageFrame>
  )
}
