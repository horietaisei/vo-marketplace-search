import type { CalculationInput, CalculationResult, RepairPart } from "./types"

// ================================================
// Reusable Calculation Functions
// ================================================

/**
 * Calculate marketplace fee
 * marketplaceFee = resalePrice * (feePercent / 100)
 */
export function calculateMarketplaceFee(
  resalePrice: number,
  feePercent: number
): number {
  return Math.round(resalePrice * (feePercent / 100))
}

/**
 * Calculate total parts cost
 * totalPartsCost = sum(repairParts.cost)
 */
export function calculateTotalPartsCost(repairParts: RepairPart[]): number {
  return repairParts.reduce((sum, part) => sum + part.cost, 0)
}

/**
 * Calculate estimated profit
 * estimatedProfit = resalePrice - purchasePrice - shippingCost - marketplaceFee - totalPartsCost
 */
export function calculateEstimatedProfit(
  resalePrice: number,
  purchasePrice: number,
  shippingCost: number,
  marketplaceFee: number,
  totalPartsCost: number
): number {
  return resalePrice - purchasePrice - shippingCost - marketplaceFee - totalPartsCost
}

/**
 * Calculate profit rate
 * profitRate = estimatedProfit / resalePrice * 100
 */
export function calculateProfitRate(
  estimatedProfit: number,
  resalePrice: number
): number {
  if (resalePrice === 0) return 0
  return (estimatedProfit / resalePrice) * 100
}

/**
 * Calculate maximum bid
 * maxBid = resalePrice - shippingCost - marketplaceFee - totalPartsCost - targetProfit
 */
export function calculateMaxBid(
  resalePrice: number,
  shippingCost: number,
  marketplaceFee: number,
  totalPartsCost: number,
  targetProfit: number
): number {
  return resalePrice - shippingCost - marketplaceFee - totalPartsCost - targetProfit
}

/**
 * Complete calculation from input
 */
export function calculateAll(input: CalculationInput): CalculationResult {
  const marketplaceFee = calculateMarketplaceFee(input.resalePrice, input.feePercent)
  const totalPartsCost = calculateTotalPartsCost(input.repairParts)
  const estimatedProfit = calculateEstimatedProfit(
    input.resalePrice,
    input.purchasePrice,
    input.shippingCost,
    marketplaceFee,
    totalPartsCost
  )
  const profitRate = calculateProfitRate(estimatedProfit, input.resalePrice)
  const maxBid = calculateMaxBid(
    input.resalePrice,
    input.shippingCost,
    marketplaceFee,
    totalPartsCost,
    input.targetProfit
  )

  return {
    totalPartsCost,
    marketplaceFee,
    estimatedProfit,
    profitRate,
    maxBid,
  }
}

/**
 * Format repair parts for display (joined with +)
 * Example: "BT + LCD + カメラ"
 */
export function formatRepairParts(repairParts: RepairPart[]): string {
  if (repairParts.length === 0) return "-"
  return repairParts.map((part) => part.name).join(" + ")
}
