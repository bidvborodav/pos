import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '../components/ui/button'
import { OrderWidget } from '../components/OrderWidget'

export function Orders() {
  const { orderId } = useParams<{ orderId: string }>()
  const navigate = useNavigate()

  if (!orderId) {
    return (
      <div className="min-h-screen bg-[rgb(var(--background))] text-[rgb(var(--foreground))] p-lg">
        <h1 className="text-2xl font-bold">Order Management</h1>
        <p className="text-[rgb(var(--muted))]">No order ID provided</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[rgb(var(--background))] text-[rgb(var(--foreground))]">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-[rgb(var(--background))] border-b border-[rgb(var(--border))] shadow-apple-sm">
        <div className="max-w-4xl mx-auto px-lg py-md flex items-center gap-md">
          <Button
            variant="ghost"
            size="md"
            onClick={() => navigate('/tables')}
            aria-label="Back to tables"
          >
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-2xl font-bold">Order Management</h1>
        </div>
      </header>

      {/* Order Widget */}
      <div className="max-w-4xl mx-auto px-lg py-lg">
        <OrderWidget
          tableId={orderId}
          role="waiter"
          allowUserResize={true}
        />
      </div>
    </div>
  )
}
