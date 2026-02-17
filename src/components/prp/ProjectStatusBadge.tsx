import { useEffect, useState } from 'react'
import { getShippingStatus } from '../../services/shippingStatusService'

export default function ProjectStatusBadge() {
  const [shipped, setShipped] = useState(false)

  useEffect(() => {
    const update = () => setShipped(getShippingStatus().shipped)
    update()
    const onStorage = () => update()
    window.addEventListener('storage', onStorage)
    const id = window.setInterval(update, 1500)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.clearInterval(id)
    }
  }, [])

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${
        shipped
          ? 'border-green-200 bg-green-50 text-green-700'
          : 'border-amber-200 bg-amber-50 text-amber-800'
      }`}
    >
      {shipped ? 'Shipped' : 'In Progress'}
    </span>
  )
}

