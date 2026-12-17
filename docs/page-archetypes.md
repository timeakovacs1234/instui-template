# Page archetypes

The prototype is about 200 Canvas pages, redesigned for the new InstUI design system. Most pages come from
five archetypes. Every new page starts from one of them, so pages look and behave the same. Each archetype has
a working sample in `src/pages/<archetype>/Example*.tsx`. Open the sample, copy it, then change it.

All pages render `<PageFrame>` (never `DesktopWrapper` directly). `PageFrame` takes the same props as
`DesktopWrapper` and passes them to the one wrapper that the app shell keeps mounted, so the global nav and the
theme survive a page change. See "How a page is built" below.

## Choosing an archetype

| The page is mainly... | Archetype | Folder |
| --- | --- | --- |
| Many items to scan, search, filter or sort | List view | `src/pages/list-view/` |
| One item shown in full, with related content | Detail view | `src/pages/detail-view/` |
| Fields the user changes and saves together | Settings form | `src/pages/settings-form/` |
| A glance at several numbers, lists and progress bars | Dashboard | `src/pages/dashboard/` |
| One piece of content being written or arranged | Editor | `src/pages/editor/` |

If a page fits two, pick the one that matches the main task and borrow parts of the other. If it fits none,
stop and ask the owner before inventing a sixth archetype.

## Wrapper props by archetype

`DesktopWrapper` props are listed in `src/DesktopWrapper.tsx` and `docs/wrapper.md`. Legacy ignores `tabs`,
`showFilters`, `filterContent`, `headerSlot`, `contentTabList` and `description`, so when a page needs tabs in
Legacy, draw them at the top of the content (the samples do this with `modern`).

| Prop | List view | Detail view | Settings form | Dashboard | Editor |
| --- | --- | --- | --- | --- | --- |
| `pageTitle`, `breadcrumb`, `activeNav` | always | always | always | always | always |
| `description` | yes | yes | yes | yes | yes |
| `actions` | create, import | edit, publish | Save, Cancel | optional | Publish, Save draft |
| `tabs` | status tabs | no | groups of settings | no | Edit and Preview |
| `showFilters` and `filterContent` | yes | no | no | no | no |
| `contentTabList` | no | in-page sections | no | no | outline |
| `headerSlot` | no | no | no | time range switch | no |
| `trailingContent` | summary card | details card | no | upcoming list | page options |
| `course` | only inside a course | yes | yes | no | yes |
| `fullWidth` | true | false | false | true | true |

The utility panels (AI agent, Notifications, Filters) are built into the wrapper. Do not draw them. Filters
opens only when the page sets `showFilters`.

## List view

Use for catalogs, gradebooks, people, files, anything where the user scans many rows.
- Table sits on the page background, transparent (`themeOverride={{ background: 'transparent' }}` on `Table` and its parts). Use `layout="fixed"` when the page shows several tables.
- Status tabs in `tabs` filter the rows. Search, order by and the Filters panel come from `showFilters` and `filterContent`.
- The first column is a link to the detail view.
- Start from `src/pages/list-view/ExampleListView.tsx`.

## Detail view

Use for one course, assignment, person or submission.
- Narrow column (`fullWidth` false). Content is a stack of cards (`SideCard`, a package `Card`) with `gapCards` between.
- `contentTabList` holds anchor links to the sections on the page. `trailingContent` holds facts that stay visible.
- Inside a course, pass `course={courseNavFor('<menu item>')}` so the course menu shows the right current item.
- Start from `src/pages/detail-view/ExampleDetailView.tsx`.

## Settings form

Use for course settings, account settings, preferences.
- Narrow column. Fields grouped with `FormFieldGroup`, one `description` per group. Labels on every field.
- Save and Cancel are the page `actions`. A saved confirmation is an inline `FigmaAlert`.
- Several groups of settings become `tabs`.
- Start from `src/pages/settings-form/ExampleSettingsForm.tsx`.

## Dashboard

Use for home pages and overviews.
- `fullWidth` true. A grid of cards (`display: grid`, `repeat(auto-fit, minmax(16rem, 1fr))`) with `gapCards`.
- One number or one chart per card, with a plain label. Use `SegmentedControl` in `headerSlot` for a time range.
- Start from `src/pages/dashboard/ExampleDashboard.tsx`.

## Editor

Use for pages, announcements, assignments, rubrics being edited.
- Title field, formatting toolbar (`IconButton`s in a `role="toolbar"`), body field, then an Edit and Preview switch in `tabs`.
- `contentTabList` shows the outline. `trailingContent` holds page options such as visibility.
- The sample uses a `TextArea` as a stand-in for the rich text editor. Note in the page when a real editor is needed.
- Start from `src/pages/editor/ExampleEditor.tsx`.

## How a page is built

1. Pick the archetype. Copy its `Example*.tsx` into the same folder with a new name, for example `src/pages/list-view/AssignmentList.tsx`. One page per file, default export, no props.
2. Change the title, breadcrumb, `activeNav`, description, actions, content. Keep the props the archetype uses. Use synthetic data only (`src/pages/_shared/sampleData.ts` has some; add more there if several pages share it).
3. Use InstUI components and theme tokens only. Spacing and colors come from `useSurfaceTokens()`. No hard-coded values.
4. Add one entry to `PAGES` in `src/pages/registry.ts`: `id`, `title`, `archetype`, `route` (`/<archetype>/<name>`), `mvp`, `status`, `component: load(() => import('./<archetype>/<File>'))`. Set `navLabel` if a global nav item, Courses sub navigation option or course menu item should open the page. A label can open one page only. Leave `sample` out.
5. Link to other pages with `hrefFor('/route')` from `src/router.ts`, never a full URL.
6. Check the page in Legacy, Light and Dark. Run `npm run build` and `npm run lint`.

A page that is planned but not built gets a registry entry with `status: 'not started'` and no `component`. It shows on the index but has no link.

Statuses: `not started`, `drafted` (built, not looked at by the owner), `reviewed` (the owner approved it).
