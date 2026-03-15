// ================================================
// Product Data Structure
// ================================================

export interface RepairPart {
  name: string
  cost: number
}

export interface Product {
  id: string
  model: string
  storage: string
  imageUrl: string
  currentPrice: number
  resalePrice: number
  maxBid: number
  estimatedProfit: number
  profitRate: number
  repairNotes: string
  repairParts: RepairPart[]
  bidCount: number
  endTime: string
}

// ================================================
// Filter State Types
// ================================================

export type SortField = "profit" | "profitRate" | "endTime" | "currentPrice"
export type SortDirection = "asc" | "desc"

export interface FilterState {
  selectedModel: string | null
  minProfit: number | null
  sortField: SortField
  sortDirection: SortDirection
}

// ================================================
// Calculator Types
// ================================================

export interface CalculationInput {
  purchasePrice: number
  resalePrice: number
  feePercent: number
  shippingCost: number
  targetProfit: number
  repairParts: RepairPart[]
}

export interface CalculationResult {
  totalPartsCost: number
  marketplaceFee: number
  estimatedProfit: number
  profitRate: number
  maxBid: number
}
