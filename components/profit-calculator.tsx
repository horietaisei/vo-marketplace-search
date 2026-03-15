"use client"

import { useState, useEffect, useMemo } from "react"
import type { Product, RepairPart, CalculationInput } from "@/lib/types"
import { partTypes, defaultPartPrices } from "@/lib/data"
import { calculateAll } from "@/lib/calculations"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ArrowLeft, Trash2 } from "lucide-react"

// ================================================
// Props Interface
// ================================================

interface ProfitCalculatorProps {
  product: Product | null
  onBack: () => void
}

// ================================================
// Default Values
// ================================================

const DEFAULT_FEE_PERCENT = 10
const DEFAULT_TARGET_PROFIT = 4000
const DEFAULT_SHIPPING_COST = 0

// ================================================
// Profit Calculator Component
// ================================================

export function ProfitCalculator({ product, onBack }: ProfitCalculatorProps) {
  // Input states
  const [purchasePrice, setPurchasePrice] = useState<number>(0)
  const [resalePrice, setResalePrice] = useState<number>(0)
  const [feePercent, setFeePercent] = useState<number>(DEFAULT_FEE_PERCENT)
  const [shippingCost, setShippingCost] = useState<number>(DEFAULT_SHIPPING_COST)
  const [targetProfit, setTargetProfit] = useState<number>(DEFAULT_TARGET_PROFIT)
  const [repairParts, setRepairParts] = useState<RepairPart[]>([])

  // New part input states
  const [newPartType, setNewPartType] = useState<string>("LCD")
  const [newPartCost, setNewPartCost] = useState<string>("")

  // Initialize from product data
  useEffect(() => {
    if (product) {
      setPurchasePrice(product.currentPrice)
      setResalePrice(product.resalePrice)
      setRepairParts([...product.repairParts])
    }
  }, [product])

  // Calculate results using reusable calculation functions
  const calculationInput: CalculationInput = useMemo(
    () => ({
      purchasePrice,
      resalePrice,
      feePercent,
      shippingCost,
      targetProfit,
      repairParts,
    }),
    [purchasePrice, resalePrice, feePercent, shippingCost, targetProfit, repairParts]
  )

  const calculationResult = useMemo(
    () => calculateAll(calculationInput),
    [calculationInput]
  )

  // Part management handlers
  const addPart = () => {
    if (newPartCost) {
      const cost = parseInt(newPartCost)
      if (!isNaN(cost)) {
        setRepairParts([...repairParts, { name: newPartType, cost }])
        setNewPartCost("")
      }
    }
  }

  const removePart = (index: number) => {
    setRepairParts(repairParts.filter((_, i) => i !== index))
  }

  const updatePartCost = (index: number, cost: number) => {
    setRepairParts(
      repairParts.map((part, i) => (i === index ? { ...part, cost } : part))
    )
  }

  const updatePartName = (index: number, name: string) => {
    setRepairParts(
      repairParts.map((part, i) => (i === index ? { ...part, name } : part))
    )
  }

  // Input handlers
  const handleNumberInput = (
    setter: (value: number) => void,
    value: string
  ) => {
    const num = parseInt(value)
    setter(isNaN(num) ? 0 : num)
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card border-b px-4 py-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack} className="h-9 w-9">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-lg font-bold">利益計算</h1>
            {product && (
              <p className="text-sm text-primary">
                {product.model}
                {product.storage !== "-" && ` / ${product.storage}`}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-auto p-4">
        <div className="flex flex-col gap-4">
          {/* Input Fields */}
          <div className="flex flex-col gap-3">
            <InputField
              label="仕入れ値（円）"
              value={purchasePrice}
              onChange={(v) => handleNumberInput(setPurchasePrice, v)}
              placeholder="2200"
            />
            <InputField
              label="想定販売（円）"
              value={resalePrice}
              onChange={(v) => handleNumberInput(setResalePrice, v)}
              placeholder="20000"
            />
            <InputField
              label="手数料率（%）"
              value={feePercent}
              onChange={(v) => handleNumberInput(setFeePercent, v)}
              placeholder="10"
            />
            <InputField
              label="目標利益（円）"
              value={targetProfit}
              onChange={(v) => handleNumberInput(setTargetProfit, v)}
              placeholder="4000"
            />
          </div>

          {/* Parts Section */}
          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-bold">部品</h2>

            {/* Add Part Row */}
            <div className="flex gap-2 items-center">
              <Select value={newPartType} onValueChange={setNewPartType}>
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {partTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                type="number"
                value={newPartCost}
                onChange={(e) => setNewPartCost(e.target.value)}
                placeholder="部品原価"
                className="flex-1"
              />
              <Button onClick={addPart} size="sm">
                追加
              </Button>
            </div>

            {/* Parts List */}
            {repairParts.length > 0 && (
              <div className="border rounded-lg overflow-hidden">
                <div className="grid grid-cols-[1fr_1fr_48px] gap-2 p-2 bg-muted text-xs font-medium">
                  <span>部品名</span>
                  <span>原価（円）</span>
                  <span className="text-center">削除</span>
                </div>
                {repairParts.map((part, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-[1fr_1fr_48px] gap-2 p-2 border-t items-center"
                  >
                    <Input
                      value={part.name}
                      onChange={(e) => updatePartName(index, e.target.value)}
                      className="h-8"
                    />
                    <Input
                      type="number"
                      value={part.cost}
                      onChange={(e) =>
                        updatePartCost(index, parseInt(e.target.value) || 0)
                      }
                      className="h-8"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removePart(index)}
                      className="h-8 w-8 text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Calculation Results */}
          <div className="flex flex-col gap-3">
            <h2 className="text-lg font-bold">計算結果</h2>

            <Card>
              <CardContent className="p-3 flex flex-col gap-2">
                <ResultRow
                  label="部品原価合計"
                  value={`¥${calculationResult.totalPartsCost.toLocaleString()}`}
                />
                <ResultRow
                  label="手数料"
                  value={`¥${calculationResult.marketplaceFee.toLocaleString()}`}
                />
                <ResultRow
                  label="利益"
                  value={`¥${calculationResult.estimatedProfit.toLocaleString()}`}
                  highlight={calculationResult.estimatedProfit > 0}
                />
                <ResultRow
                  label="利益率"
                  value={`${calculationResult.profitRate.toFixed(1)}%`}
                />
                <ResultRow
                  label="入札上限"
                  value={`¥${calculationResult.maxBid.toLocaleString()}`}
                  highlight
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

// ================================================
// Input Field Sub-Component
// ================================================

interface InputFieldProps {
  label: string
  value: number
  onChange: (value: string) => void
  placeholder: string
}

function InputField({ label, value, onChange, placeholder }: InputFieldProps) {
  return (
    <div>
      <label className="text-sm text-muted-foreground">{label}</label>
      <Input
        type="number"
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1"
      />
    </div>
  )
}

// ================================================
// Result Row Sub-Component
// ================================================

interface ResultRowProps {
  label: string
  value: string
  highlight?: boolean
}

function ResultRow({ label, value, highlight = false }: ResultRowProps) {
  return (
    <div className="rounded-xl bg-secondary p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`text-lg font-semibold ${highlight ? "text-primary" : ""}`}>
        {value}
      </p>
    </div>
  )
}
