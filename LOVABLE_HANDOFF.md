# Lovable Handoff Package: iPhone仕入れ商品 利益計算ツール

---

## 1. Project Summary

This is a **mobile-first iPhone resale profit calculator tool** designed for Japanese auction buyers. The app helps users:

- Browse a list of iPhone products available for bidding
- Filter products by model and minimum profit threshold
- Sort products by profit, profit rate, end time, or current price
- View profit preview with detailed breakdown
- Calculate maximum bid price based on repair costs, fees, and target profit
- Manage repair parts with editable costs

**Tech Stack:**
- Next.js 16 (App Router)
- TypeScript (strict typing)
- Tailwind CSS with shadcn/ui components
- Client-side state management with React hooks

**Target Platform:** Mobile (iOS Safari optimized)

---

## 2. UI Structure Summary

```
App Structure:
├── ProductListPage (main view)
│   ├── Header (title + navigation)
│   ├── FilterBar (model filter, profit threshold, sort controls)
│   └── ProductCard[] (scrollable list)
│
├── ProfitPreviewModal (overlay on card tap)
│   ├── Header (model name, storage, expected sale price)
│   ├── Highlight Box (見込み利益 - estimated profit)
│   ├── Profit Rate Box
│   └── Detail Rows (仕入れ値, 入札上限, 部品原価, 手数料)
│
└── ProfitCalculator (full-screen view)
    ├── Header (back button, model info)
    ├── Input Fields (purchase price, resale price, fee %, target profit)
    ├── Parts Section (add/edit/delete repair parts)
    └── Results Section (totals, profit, profit rate, max bid)
```

### Screen Flow:
1. **List View** → Tap card → **Profit Preview Modal**
2. **List View** → Tap "利益計算" button → **Profit Calculator View**
3. **Calculator View** → Back button → **List View**

---

## 3. Component List with Roles

| Component | File | Role |
|-----------|------|------|
| `ProductListPage` | `app/page.tsx` | Main container, manages view state and filter state |
| `FilterBar` | `components/filter-bar.tsx` | Model dropdown, profit threshold input, sort controls, reset button |
| `ProductCard` | `components/product-card.tsx` | Displays product summary with stats grid and "利益計算" button |
| `ProfitPreviewModal` | `components/profit-preview-modal.tsx` | Modal overlay showing profit breakdown for selected product |
| `ProfitCalculator` | `components/profit-calculator.tsx` | Full-screen calculator with parts management and results |

### Sub-Components (inline):
- `InfoBox` (in ProductCard) - Small info display box
- `PreviewInfoRow` (in ProfitPreviewModal) - Row with label and value
- `InputField` (in ProfitCalculator) - Labeled number input
- `ResultRow` (in ProfitCalculator) - Result display with optional highlight

---

## 4. TypeScript Types

```typescript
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
```

---

## 5. Calculation Logic (Reusable Functions)

```typescript
import type { CalculationInput, CalculationResult, RepairPart } from "./types"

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
```

---

## 6. Filter and Sorting State Definitions

### Default Filter State:
```typescript
const DEFAULT_FILTER_STATE: FilterState = {
  selectedModel: null,
  minProfit: null,
  sortField: "profit",
  sortDirection: "desc",
}
```

### Filter Logic:
```typescript
const filteredProducts = useMemo(() => {
  let filtered = [...products]

  // Filter by model (case-insensitive partial match)
  if (filterState.selectedModel !== null) {
    filtered = filtered.filter((product) =>
      product.model.toLowerCase().includes(filterState.selectedModel!.toLowerCase())
    )
  }

  // Filter by minimum profit
  if (filterState.minProfit !== null) {
    filtered = filtered.filter(
      (product) => product.estimatedProfit >= filterState.minProfit!
    )
  }

  // Sort products
  filtered.sort((a, b) => {
    let comparison = 0
    switch (filterState.sortField) {
      case "profit":
        comparison = a.estimatedProfit - b.estimatedProfit
        break
      case "profitRate":
        comparison = a.profitRate - b.profitRate
        break
      case "currentPrice":
        comparison = a.currentPrice - b.currentPrice
        break
      case "endTime":
        comparison = new Date(a.endTime).getTime() - new Date(b.endTime).getTime()
        break
    }
    return filterState.sortDirection === "desc" ? -comparison : comparison
  })

  return filtered
}, [filterState, products])
```

### iPhone Model Options:
```typescript
export const iPhoneModels: string[] = [
  "すべて",
  "iPhone 12",
  "iPhone 13",
  "iPhone 13 mini",
  "iPhone 13 Mini",
  "iPhone 13 pro",
  "iPhone 13 Pro",
  "iPhone 13 Pro Max",
  "iPhone 13 Pro MAX",
  "iPhone 13 ProMax",
  "iPhone 13mini",
  "iPhone 13pro",
  "iPhone 14",
  "iPhone 14 Pro",
  "iPhone 14 Pro Max",
  "iPhone X",
  "iPhone XS",
  "iPhone XS Max",
]
```

### Part Types and Default Prices:
```typescript
export const partTypes: string[] = [
  "BT",
  "LCD",
  "カメラ",
  "スピーカー",
  "充電コネクタ",
  "背面ガラス",
]

export const defaultPartPrices: Record<string, number> = {
  BT: 590,
  LCD: 2078,
  カメラ: 2078,
  スピーカー: 500,
  充電コネクタ: 800,
  背面ガラス: 1500,
}
```

---

## 7. Lovable-Ready Handoff Prompt

```
Build a mobile-first iPhone resale profit calculator app with Supabase backend.

## Core Features:
1. **Product List View** - Display iPhone products from Supabase with filtering and sorting
2. **Filter Bar** - iPhone model dropdown, minimum profit input, sort options (利益/利益率/終了時間/現在価格), 昇順/降順 toggle, reset button
3. **Product Cards** - Show model, storage, current price, max bid, profit, profit rate, repair notes, parts, bid count, end time
4. **Profit Preview Modal** - Tap card to show profit breakdown (見込み利益 highlighted in dark blue, 利益率, 仕入れ値, 入札上限, 部品原価, 手数料)
5. **Profit Calculator** - Full screen with input fields (仕入れ値, 想定販売, 手数料率, 目標利益), parts management (add/edit/delete), calculation results

## Supabase Schema:
```sql
-- Products table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  model TEXT NOT NULL,
  storage TEXT DEFAULT '-',
  image_url TEXT,
  current_price INTEGER NOT NULL,
  resale_price INTEGER NOT NULL,
  max_bid INTEGER NOT NULL,
  estimated_profit INTEGER NOT NULL,
  profit_rate NUMERIC(5,2) NOT NULL,
  repair_notes TEXT,
  bid_count INTEGER DEFAULT 0,
  end_time TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Repair parts table (one-to-many with products)
CREATE TABLE repair_parts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  cost INTEGER NOT NULL
);

-- Part types reference
CREATE TABLE part_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  default_price INTEGER NOT NULL
);

-- Insert default part types
INSERT INTO part_types (name, default_price) VALUES
  ('BT', 590),
  ('LCD', 2078),
  ('カメラ', 2078),
  ('スピーカー', 500),
  ('充電コネクタ', 800),
  ('背面ガラス', 1500);
```

## Calculation Formulas:
- marketplaceFee = resalePrice * (feePercent / 100)
- totalPartsCost = sum(repairParts.cost)
- estimatedProfit = resalePrice - purchasePrice - shippingCost - marketplaceFee - totalPartsCost
- profitRate = (estimatedProfit / resalePrice) * 100
- maxBid = resalePrice - shippingCost - marketplaceFee - totalPartsCost - targetProfit

## UI Requirements:
- Mobile-first design (iOS Safari optimized)
- Primary color: Blue (#3B82F6 or similar)
- Background: Light gray (#F8FAFC)
- Cards: White with rounded corners
- Info boxes: Light blue/gray background
- Highlight box (見込み利益): Dark blue background with white text
- Japanese labels must remain unchanged
- Minimum 44px touch targets
- 16px minimum font size for inputs

## Japanese Labels Reference:
- 仕入れ商品 = Procurement Products
- 利益計算 = Profit Calculator
- 利益プレビュー = Profit Preview
- 見込み利益 = Expected Profit
- 利益率 = Profit Rate
- 仕入れ値 = Purchase Price
- 入札上限 = Max Bid
- 部品原価 = Parts Cost
- 手数料 = Fee
- 想定販売 = Expected Sale Price
- 目標利益 = Target Profit
- 手数料率 = Fee Rate
- 修理箇所 = Repair Location
- 部品 = Parts
- 入札数 = Bid Count
- 終了時間 = End Time
- 並び替え = Sort
- 降順 = Descending
- 昇順 = Ascending
- リセット = Reset
- 追加 = Add
- 削除 = Delete
- 計算結果 = Calculation Results
- 部品原価合計 = Total Parts Cost

## Default Values:
- Fee Percent: 10%
- Target Profit: 4000
- Shipping Cost: 0

Keep the exact UI layout and styling as provided. Use shadcn/ui components with Tailwind CSS.
```

---

## File Structure for Lovable

```
/app
  page.tsx           # ProductListPage (main view with routing)
  layout.tsx         # Root layout with metadata
  globals.css        # Tailwind config with color tokens

/components
  filter-bar.tsx     # FilterBar component
  product-card.tsx   # ProductCard component
  profit-preview-modal.tsx  # ProfitPreviewModal component
  profit-calculator.tsx     # ProfitCalculator component

/lib
  types.ts           # All TypeScript interfaces
  calculations.ts    # Reusable calculation functions
  data.ts            # Mock data and constants (replace with Supabase)
```

---

## Color Tokens (CSS Variables)

```css
:root {
  --background: oklch(0.97 0.005 250);      /* Light gray-blue */
  --foreground: oklch(0.2 0 0);             /* Near black */
  --card: oklch(1 0 0);                     /* White */
  --primary: oklch(0.55 0.22 260);          /* Blue */
  --primary-foreground: oklch(1 0 0);       /* White */
  --secondary: oklch(0.95 0.02 250);        /* Light blue-gray */
  --muted-foreground: oklch(0.5 0 0);       /* Medium gray */
  --accent: oklch(0.35 0.16 260);           /* Dark blue (for highlight) */
  --accent-foreground: oklch(1 0 0);        /* White */
  --destructive: oklch(0.577 0.245 27.325); /* Red */
}
```

---

End of Handoff Package
