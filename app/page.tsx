import { cms } from '@/lib/cms'
import { ApCareHome } from '@/components/apcare-home'

export default async function Page() {
  const entries = await cms.getEntries('locations')
  const locations = entries
    .filter((entry) => entry.data.status === 'published')
    .map(({ slug, data }) => ({
      id: slug,
      name: data.name,
      area: data.area,
      phone: data.phone,
      address: data.address,
      mapsUrl: data.mapsUrl,
    }))
  return <ApCareHome locations={locations} />
}
