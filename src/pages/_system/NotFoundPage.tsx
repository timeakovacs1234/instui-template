import { Link, Text } from '@instructure/ui/v11_7'
import PageFrame from '../../PageFrame'
import { hrefFor } from '../../router'

// Shown when the route has no page (a typo in the address, or a page that is planned but not built).
export default function NotFoundPage() {
  return (
    <PageFrame pageTitle="Page not found" breadcrumb={['Home']} activeNav="Dashboard" fullWidth={false}>
      <Text as="p">
        There is no page at this address. <Link href={hrefFor('/')}>See all pages</Link>.
      </Text>
    </PageFrame>
  )
}
