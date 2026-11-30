import { useParams } from 'react-router-dom'
import PagePlaceholder from '../components/PagePlaceholder.jsx'

export default function CommunityPage() {
  const { slug } = useParams()
  const name = slug
    ?.split('-')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ')

  return (
    <PagePlaceholder
      eyebrow="Community"
      title={`Living in ${name}, Virginia.`}
      phase="Phase 3"
    />
  )
}
