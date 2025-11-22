import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, ShoppingCart, Plus, Minus } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card } from '../components/ui/card'
import { mockMenuItems, mockCategories, mockTables } from '../data/mockData'
import type { MenuItem, OrderItem } from '../types'
import { cn } from '../lib/utils'

export function Menu() {
  const { tableId } = useParams()
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState('Appetizers')
  const [cart, setCart] = useState<OrderItem[]>([])

  const table = mockTables.find(t => t.id === tableId)
  const categories = mockCategories
  const menuItems = mockMenuItems.filter(item => item.category === selectedCategory)

  const addToCart = (menuItem: MenuItem) => {
    const existingItem = cart.find(item => item.menuItem.id === menuItem.id)

    if (existingItem) {
      setCart(cart.map(item =>
        item.menuItem.id === menuItem.id
          ? { ...item, quantity: item.quantity + 1, price: (item.quantity + 1) * menuItem.price }
          : item
      ))
    } else {
      const newItem: OrderItem = {
        id: Date.now().toString(),
        menuItem,
        quantity: 1,
        price: menuItem.price,
        modifiers: [],
      }
      setCart([...cart, newItem])
    }
  }

  const removeFromCart = (itemId: string) => {
    const item = cart.find(i => i.id === itemId)
    if (!item) return

    if (item.quantity > 1) {
      setCart(cart.map(i =>
        i.id === itemId
          ? { ...i, quantity: i.quantity - 1, price: (i.quantity - 1) * i.menuItem.price }
          : i
      ))
    } else {
      setCart(cart.filter(i => i.id !== itemId))
    }
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0)
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-[rgb(var(--background))] text-[rgb(var(--foreground))]">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-[rgb(var(--background))] border-b border-[rgb(var(--border))] shadow-apple-sm">
        <div className="max-w-7xl mx-auto px-lg py-md flex items-center justify-between">
          <div className="flex items-center gap-md">
            <Button
              variant="ghost"
              size="md"
              onClick={() => navigate('/tables')}
              aria-label="Back to tables"
            >
              <ArrowLeft size={20} />
            </Button>
            <div>
              <h1 className="text-xl font-bold">Table {table?.number}</h1>
              <p className="text-sm text-[rgb(var(--muted))]">Select items</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right mr-2">
              <div className="text-sm text-[rgb(var(--muted))]">{cartItemCount} items</div>
              <div className="text-lg font-bold">${cartTotal.toFixed(2)}</div>
            </div>
            <div className="relative">
              <ShoppingCart size={24} />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[rgb(var(--error))] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="max-w-7xl mx-auto px-lg overflow-x-auto">
          <div className="flex gap-2 pb-2">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.name)}
                className={cn(
                  "px-lg py-md rounded-apple-md whitespace-nowrap transition-all duration-base",
                  "min-h-touch-target font-medium",
                  selectedCategory === category.name
                    ? "bg-[rgb(var(--success))] text-white"
                    : "bg-[rgba(var(--muted),0.1)] text-[rgb(var(--foreground))] hover:bg-[rgba(var(--muted),0.2)]"
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Menu Items Grid */}
      <div className="max-w-7xl mx-auto px-lg py-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-md">
          {menuItems.map(item => (
            <Card key={item.id} className="p-lg flex flex-col">
              {item.isNew && (
                <span className="inline-block px-2 py-1 bg-[rgb(var(--info))] text-white text-xs rounded-apple-sm mb-2 self-start">
                  NEW
                </span>
              )}
              <h3 className="text-lg font-bold mb-1">{item.name}</h3>
              <p className="text-sm text-[rgb(var(--muted))] mb-2 flex-grow">
                {item.description}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xl font-bold">${item.price.toFixed(2)}</span>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => addToCart(item)}
                  aria-label={`Add ${item.name} to cart`}
                >
                  <Plus size={20} />
                  Add
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Cart Summary (Fixed Bottom) */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-[rgb(var(--card))] border-t border-[rgb(var(--border))] shadow-apple-xl p-lg">
          <div className="max-w-7xl mx-auto">
            <div className="mb-md">
              <h3 className="text-lg font-bold mb-2">Order Summary</h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove one"
                      >
                        <Minus size={16} />
                      </Button>
                      <span className="font-medium">{item.quantity}x</span>
                      <span>{item.menuItem.name}</span>
                    </div>
                    <span className="font-bold">${item.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-md">
              <div>
                <div className="text-sm text-[rgb(var(--muted))]">Total</div>
                <div className="text-2xl font-bold">${cartTotal.toFixed(2)}</div>
              </div>
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/orders/new')}
                className="flex-1 max-w-xs"
              >
                Continue to Order
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
