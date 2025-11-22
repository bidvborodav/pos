import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users, Clock, Settings as SettingsIcon, Sun, Moon } from 'lucide-react'
import { Card } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { mockTables } from '../data/mockData'
import type { Table, TableStatus } from '../types'
import { useTheme } from '../lib/themes/themeProvider'
import { cn } from '../lib/utils'

const statusConfig: Record<TableStatus, { label: string; color: string; icon: string }> = {
  available: { label: 'Available', color: 'bg-[rgb(var(--success))]', icon: '○' },
  in_use: { label: 'In Use', color: 'bg-[rgb(var(--info))]', icon: '👥' },
  waiting: { label: 'Ready', color: 'bg-[rgb(var(--warning))]', icon: '✓' },
  completed: { label: 'Done', color: 'bg-[rgb(var(--muted))]', icon: '✓' },
  on_hold: { label: 'Hold', color: 'bg-[rgb(var(--error))]', icon: '⏸' },
}

function TableCard({ table }: { table: Table }) {
  const navigate = useNavigate()
  const config = statusConfig[table.status]

  const getTimeElapsed = () => {
    const now = new Date()
    const diff = Math.floor((now.getTime() - table.updatedAt.getTime()) / 60000)
    if (diff < 1) return 'Just now'
    if (diff < 60) return `${diff}m ago`
    return `${Math.floor(diff / 60)}h ${diff % 60}m ago`
  }

  const handleClick = () => {
    if (table.status === 'available' || table.status === 'in_use') {
      navigate(`/menu/${table.id}`)
    }
  }

  return (
    <Card
      className={cn(
        "relative flex flex-col p-lg cursor-pointer transition-all duration-base",
        "hover:shadow-apple-lg hover:scale-[1.02] active:scale-[0.98]",
        "min-h-touch-target-comfortable"
      )}
      onClick={handleClick}
    >
      {/* Status indicator */}
      <div className={cn(
        "absolute top-2 right-2 w-3 h-3 rounded-full",
        config.color
      )} />

      {/* Table number */}
      <div className="text-2xl font-bold mb-2">
        Table {table.number}
      </div>

      {/* Status */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-2xl">{config.icon}</span>
        <span className="font-medium text-base">{config.label}</span>
      </div>

      {/* Guest count */}
      {table.guestCount && (
        <div className="flex items-center gap-1 text-sm text-[rgb(var(--muted))]">
          <Users size={16} />
          <span>{table.guestCount} guests</span>
        </div>
      )}

      {/* Time */}
      {table.status !== 'available' && (
        <div className="flex items-center gap-1 text-sm text-[rgb(var(--muted))] mt-1">
          <Clock size={16} />
          <span>{getTimeElapsed()}</span>
        </div>
      )}

      {/* Capacity */}
      <div className="text-xs text-[rgb(var(--muted))] mt-auto pt-2">
        Seats {table.capacity}
      </div>
    </Card>
  )
}

export function Tables() {
  const { theme, setTheme, isDark } = useTheme()
  const navigate = useNavigate()
  const [tables] = useState<Table[]>(mockTables)

  const statusCounts = {
    available: tables.filter(t => t.status === 'available').length,
    in_use: tables.filter(t => t.status === 'in_use').length,
    waiting: tables.filter(t => t.status === 'waiting').length,
  }

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark')
  }

  return (
    <div className="min-h-screen bg-[rgb(var(--background))] text-[rgb(var(--foreground))]">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-[rgb(var(--background))] border-b border-[rgb(var(--border))] shadow-apple-sm">
        <div className="max-w-7xl mx-auto px-lg py-md flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Restaurant POS</h1>
            <p className="text-sm text-[rgb(var(--muted))]">Table Management</p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="md"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </Button>
            <Button
              variant="ghost"
              size="md"
              onClick={() => navigate('/settings')}
              aria-label="Settings"
            >
              <SettingsIcon size={20} />
            </Button>
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-lg py-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md mb-xl">
          <Card className="p-lg">
            <div className="text-sm text-[rgb(var(--muted))]">Available</div>
            <div className="text-3xl font-bold text-[rgb(var(--success))]">
              {statusCounts.available}
            </div>
          </Card>
          <Card className="p-lg">
            <div className="text-sm text-[rgb(var(--muted))]">In Use</div>
            <div className="text-3xl font-bold text-[rgb(var(--info))]">
              {statusCounts.in_use}
            </div>
          </Card>
          <Card className="p-lg">
            <div className="text-sm text-[rgb(var(--muted))]">Ready</div>
            <div className="text-3xl font-bold text-[rgb(var(--warning))]">
              {statusCounts.waiting}
            </div>
          </Card>
        </div>

        {/* Tables Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-md">
          {tables.map((table) => (
            <TableCard key={table.id} table={table} />
          ))}
        </div>
      </div>
    </div>
  )
}
