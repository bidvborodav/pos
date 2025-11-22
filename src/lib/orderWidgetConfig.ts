import type { UserRole, OrderWidgetConfig } from '../types'

/**
 * Role-based configuration presets for OrderWidget
 * Each role has specific defaults for size, permissions, and information visibility
 */
export const ROLE_CONFIGS: Record<UserRole, OrderWidgetConfig> = {
  /**
   * KITCHEN ROLE
   * Focus: Cooking instructions, modifiers, timing
   * - Full cooking details for food preparation
   * - No prices (not relevant to kitchen staff)
   * - Timestamps for order timing
   * - Read-only (kitchen can't modify orders)
   */
  kitchen: {
    role: 'kitchen',
    defaultSize: 'XL',
    allowedSizes: ['XL', 'L'],  // Can reduce to L if screen space limited
    showPrices: false,
    showModifiers: true,         // Critical for cooking accuracy
    showNotes: true,             // Dietary restrictions, special instructions
    showCostBreakdown: false,
    showTimestamps: true,        // Track order timing for kitchen efficiency
    allowEdit: false,            // Kitchen cannot modify orders
  },

  /**
   * VISITOR/GUEST ROLE
   * Focus: Customer-facing receipt view
   * - Minimal, clean display
   * - Only essential order information
   * - Locked to small size for consistency
   * - Read-only
   */
  visitor: {
    role: 'visitor',
    defaultSize: 'S',
    allowedSizes: ['S'],         // Locked to minimal view
    showPrices: true,
    showModifiers: false,        // Too detailed for customer receipt
    showNotes: false,            // Internal notes not shown to guests
    showCostBreakdown: false,
    showTimestamps: false,
    allowEdit: false,
  },

  /**
   * MANAGER ROLE
   * Focus: Financial oversight, performance metrics
   * - Comprehensive view with financial details
   * - Cost breakdown and margins
   * - Timestamps for performance tracking
   * - Full edit permissions for corrections
   */
  manager: {
    role: 'manager',
    defaultSize: 'L',
    allowedSizes: ['XL', 'L', 'M'],
    showPrices: true,
    showModifiers: true,
    showNotes: true,
    showCostBreakdown: true,     // Subtotal, tax, discounts, margins
    showTimestamps: true,        // Order timing for efficiency analysis
    allowEdit: true,             // Can modify orders if needed
  },

  /**
   * WAITER/SERVER ROLE
   * Focus: Order management and table service
   * - Balanced view with essential service information
   * - Modifiers and special requests for accurate service
   * - Edit permissions for order management
   * - Flexible sizing for different use cases
   */
  waiter: {
    role: 'waiter',
    defaultSize: 'M',
    allowedSizes: ['L', 'M', 'S'],
    showPrices: true,
    showModifiers: true,         // Need to know customizations
    showNotes: true,             // Special requests for table service
    showCostBreakdown: false,    // Don't need detailed breakdown
    showTimestamps: false,       // Time not critical for servers
    allowEdit: true,             // Primary order management role
  },
}

/**
 * Get configuration for a specific role
 * @param role User role
 * @returns Configuration object for that role
 */
export function getRoleConfig(role: UserRole): OrderWidgetConfig {
  return ROLE_CONFIGS[role]
}

/**
 * Check if a size is allowed for a given role
 * @param role User role
 * @param size Desired size
 * @returns true if size is allowed for this role
 */
export function isSizeAllowed(role: UserRole, size: string): boolean {
  const config = getRoleConfig(role)
  return config.allowedSizes.includes(size as any)
}
