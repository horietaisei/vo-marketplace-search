"use client"

import type { Product } from "@/lib/types"
import {
  calculateTotalPartsCost,
  calculateMarketplaceFee,
} from "@/lib/calculations"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { X } from "lucide-react"

// ================================================
// Props Interface
// ================================================

interface ProfitPreviewModalProps {
  product: Product | null
  open: boolean
  onClose: () => void
}

// ================================================
// Default calculation values
// ================================================

const DEFAULT_FEE_PERCENT = 10

// ================================================
// Profit Preview Modal Component
// ================================================

export function ProfitPreviewModal({
  product,
  open,
  onClose,
}: ProfitPreviewModalProps) {
  if (!product) return null

  // Use reusable calculation functions
  const totalPartsCost = calculateTotalPartsCost(product.repairParts)
  const marketplaceFee = calculateMarketplaceFee(product.resalePrice, DEFAULT_FEE_PERCENT)

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-md p-0 gap-0 rounded-2xl overflow-hidden">
        <DialogHeader className="p-4 pb-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">利益プレビュー</p>
              <DialogTitle className="text-xl font-bold">
                {product.model}
              </DialogTitle>
              <p className="text-sm text-muted-foreground">
                {product.storage !== "-" && `${product.storage} / `}想定販売 ¥
                {product.resalePrice.toLocaleString()}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="px-4 pb-4 flex flex-col gap-3">
          {/* Expected Profit - Highlighted */}
          <div className="rounded-xl bg-accent text-accent-foreground p-4">
            <p className="text-xs opacity-80">見込み利益</p>
            <p className="text-3xl font-bold">
              ¥{product.estimatedProfit.toLocaleString()}
            </p>
          </div>

          {/* Profit Rate */}
          <div className="rounded-xl bg-secondary p-4">
            <p className="text-xs text-muted-foreground">利益率</p>
            <p className="text-2xl font-bold">{product.profitRate}%</p>
          </div>

          {/* Details Grid */}
          <div className="flex flex-col gap-2">
            <PreviewInfoRow
              label="仕入れ値"
              value={`¥${product.currentPrice.toLocaleString()}`}
            />
            <PreviewInfoRow
              label="入札上限"
              value={`¥${product.maxBid.toLocaleString()}`}
            />
            <PreviewInfoRow
              label="部品原価"
              value={`¥${totalPartsCost.toLocaleString()}`}
            />
            <PreviewInfoRow
              label="手数料"
              value={`¥${marketplaceFee.toLocaleString()}`}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// ================================================
// Preview Info Row Sub-Component
// ================================================

interface PreviewInfoRowProps {
  label: string
  value: string
}

function PreviewInfoRow({ label, value }: PreviewInfoRowProps) {
  return (
    <div className="rounded-xl bg-secondary p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold">{value}</p>
    </div>
  )
}
