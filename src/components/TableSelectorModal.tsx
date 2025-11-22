import { useEffect } from 'react'
import { X } from 'lucide-react'
import { Button } from './ui/button'
import { Card } from './ui/card'
import type { Table, PopularItem } from '../types'
import { cn } from '../lib/utils'

interface TableSelectorModalProps {
  isOpen: boolean
  onClose: () => void
  selectedItem: PopularItem | null
  tables: Table[]
  onSelectTable: (tableId: string) => void
}

export function TableSelectorModal({
  isOpen,
  onClose,
  selectedItem,
  tables,
  onSelectTable,
}: TableSelectorModalProps) {
  // Close modal on ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen || !selectedItem) return null

  // Filter tables to show only in_use or ordered status
  const activeTables = tables.filter(
    table => table.status === 'in_use' || table.status === 'ordered'
  )

  const handleTableSelect = (tableId: string) => {
    onSelectTable(tableId)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-labelledby="modal-title"
      aria-modal="true"
    >
      <div
        className="bg-[rgb(var(--card))] rounded-apple-lg shadow-apple-xl max-w-2xl w-full max-h-[80vh] m-lg overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-lg border-b border-[rgb(var(--border))]">
          <h2 id="modal-title" className="text-xl font-bold text-[rgb(var(--foreground))]">
            Add {selectedItem.displayName} to Table
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            aria-label="Close table selection"
          >
            <X size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-lg">
          {activeTables.length === 0 ? (
            <div className="text-center py-xl">
              <p className="text-[rgb(var(--muted))] text-lg">
                No active tables available
              </p>
              <p className="text-[rgb(var(--muted))] text-sm mt-2">
                Please seat guests first
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-md">
              {activeTables.map((table) => (
                <Card
                  key={table.id}
                  className={cn(
                    "p-lg cursor-pointer transition-all hover:shadow-apple-lg hover:scale-105",
                    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--success))]",
                    table.status === 'in_use' && "bg-[rgba(var(--warning),0.1)] border-[rgb(var(--warning))]",
                    table.status === 'ordered' && "bg-[rgba(var(--info),0.1)] border-[rgb(var(--info))]"
                  )}
                  onClick={() => handleTableSelect(table.id)}
                  tabIndex={0}
                  role="button"
                  aria-label={`Table ${table.number}, ${table.status === 'ordered' ? 'ordered' : 'in use'}, ${table.guestCount || 0} guests`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      handleTableSelect(table.id)
                    }
                  }}
                >
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-1 text-[rgb(var(--foreground))]">
                      {table.number}
                    </div>
                    <div className="text-xs text-[rgb(var(--muted))] capitalize mb-1">
                      {table.status === 'ordered' ? 'Open Check' : 'In Use'}
                    </div>
                    {table.guestCount && (
                      <div className="text-xs text-[rgb(var(--muted))]">
                        {table.guestCount} {table.guestCount === 1 ? 'guest' : 'guests'}
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-md p-lg border-t border-[rgb(var(--border))]">
          <Button variant="ghost" size="md" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  )
}
