"use client"

import type { Product } from "@/lib/types"
import { formatRepairParts } from "@/lib/calculations"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

// ================================================
// Props Interface
// ================================================

interface ProductCardProps {
  product: Product
  onCalculate: (product: Product) => void
}

// ================================================
// Product Card Component
// ================================================

export function ProductCard({ product, onCalculate }: ProductCardProps) {
  const partsDisplay = formatRepairParts(product.repairParts)

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-3">
        <div className="flex gap-3">
          {/* Product Image */}
          <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-lg bg-muted">
            {product.imageUrl ? (
              <Image
                src={product.imageUrl}
                alt={product.model}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground text-xs">
                No Image
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-1 flex-col gap-2">
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-primary">
                  {product.model}
                  {product.storage !== "-" && (
                    <span className="ml-1 text-sm font-normal text-muted-foreground">
                      {product.storage}
                    </span>
                  )}
                </h3>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="shrink-0 text-xs h-7 px-2"
                onClick={(e) => {
                  e.stopPropagation()
                  onCalculate(product)
                }}
              >
                利益計算
              </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-2">
              <InfoBox label="現在価格" value={`¥${product.currentPrice.toLocaleString()}`} />
              <InfoBox label="入札上限" value={`¥${product.maxBid.toLocaleString()}`} />
              <InfoBox label="利益" value={`¥${product.estimatedProfit.toLocaleString()}`} />
              <InfoBox label="利益率" value={`${product.profitRate}%`} />
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-2">
              <InfoBox label="修理箇所" value={product.repairNotes} small />
              <InfoBox label="部品" value={partsDisplay} small />
              <InfoBox label="入札数" value={product.bidCount.toString()} small />
              <InfoBox label="終了時間" value={product.endTime.replace(" ", "\n")} small multiline />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// ================================================
// Info Box Sub-Component
// ================================================

interface InfoBoxProps {
  label: string
  value: string
  small?: boolean
  multiline?: boolean
}

function InfoBox({ label, value, small = false, multiline = false }: InfoBoxProps) {
  return (
    <div className="rounded-lg bg-secondary px-2 py-1.5">
      <p className="text-[10px] text-muted-foreground">{label}</p>
      <p
        className={`font-medium ${small ? "text-xs" : "text-sm"} ${
          multiline ? "whitespace-pre-line leading-tight" : ""
        }`}
      >
        {value}
      </p>
    </div>
  )
}
