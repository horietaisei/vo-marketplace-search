"use client"

import { iPhoneModels } from "@/lib/data"
import type { SortField, SortDirection } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// ================================================
// Props Interface
// ================================================

interface FilterBarProps {
  selectedModel: string | null
  onModelChange: (model: string | null) => void
  minProfit: number | null
  onMinProfitChange: (value: number | null) => void
  sortField: SortField
  onSortFieldChange: (field: SortField) => void
  sortDirection: SortDirection
  onSortDirectionChange: (direction: SortDirection) => void
  onReset: () => void
}

// ================================================
// Filter Bar Component
// ================================================

export function FilterBar({
  selectedModel,
  onModelChange,
  minProfit,
  onMinProfitChange,
  sortField,
  onSortFieldChange,
  sortDirection,
  onSortDirectionChange,
  onReset,
}: FilterBarProps) {
  const handleMinProfitChange = (value: string) => {
    if (value === "") {
      onMinProfitChange(null)
    } else {
      const num = parseInt(value)
      onMinProfitChange(isNaN(num) ? null : num)
    }
  }

  const handleModelChange = (value: string) => {
    onModelChange(value === "すべて" ? null : value)
  }

  return (
    <div className="flex flex-col gap-3 p-3 bg-card rounded-xl shadow-sm">
      {/* First Row - Model Filter & Profit Threshold */}
      <div className="grid grid-cols-2 gap-2">
        <Select
          value={selectedModel ?? "すべて"}
          onValueChange={handleModelChange}
        >
          <SelectTrigger>
            <SelectValue placeholder="モデル選択" />
          </SelectTrigger>
          <SelectContent className="max-h-80">
            {iPhoneModels.map((model) => (
              <SelectItem key={model} value={model}>
                {model}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="relative">
          <Input
            type="number"
            value={minProfit ?? ""}
            onChange={(e) => handleMinProfitChange(e.target.value)}
            placeholder="例: 5000"
            className="pr-2"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground pointer-events-none">
            利益下限（円）
          </span>
        </div>
      </div>

      {/* Second Row - Sort Options */}
      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">並び替え</span>
        <div className="flex gap-2">
          <Select
            value={sortField}
            onValueChange={(v) => onSortFieldChange(v as SortField)}
          >
            <SelectTrigger className="w-28">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="profit">利益</SelectItem>
              <SelectItem value="profitRate">利益率</SelectItem>
              <SelectItem value="endTime">終了時間</SelectItem>
              <SelectItem value="currentPrice">現在価格</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant={sortDirection === "desc" ? "default" : "outline"}
            size="sm"
            onClick={() =>
              onSortDirectionChange(sortDirection === "desc" ? "asc" : "desc")
            }
            className="px-4"
          >
            {sortDirection === "desc" ? "降順" : "昇順"}
          </Button>

          <Button variant="outline" size="sm" onClick={onReset} className="flex-1">
            リセット
          </Button>
        </div>
      </div>
    </div>
  )
}
