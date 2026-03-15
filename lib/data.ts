import type { Product } from "./types"

// ================================================
// iPhone Model Options for Filter
// ================================================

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

// ================================================
// Available Part Types for Calculator
// ================================================

export const partTypes: string[] = [
  "BT",
  "LCD",
  "カメラ",
  "スピーカー",
  "充電コネクタ",
  "背面ガラス",
]

// ================================================
// Default Part Prices (Reference)
// ================================================

export const defaultPartPrices: Record<string, number> = {
  BT: 590,
  LCD: 2078,
  カメラ: 2078,
  スピーカー: 500,
  充電コネクタ: 800,
  背面ガラス: 1500,
}

// ================================================
// Mock Products Data
// ================================================

export const mockProducts: Product[] = [
  {
    id: "1",
    model: "iPhone 14",
    storage: "-",
    imageUrl: "/placeholder.svg?height=150&width=150",
    currentPrice: 1000,
    resalePrice: 60000,
    maxBid: 49390,
    estimatedProfit: 52390,
    profitRate: 87.3,
    repairNotes: "バッテリー劣化",
    repairParts: [{ name: "BT", cost: 590 }],
    bidCount: 0,
    endTime: "2026-03-20 13:36:46",
  },
  {
    id: "2",
    model: "iPhone 14 Pro",
    storage: "256GB",
    imageUrl: "/placeholder.svg?height=150&width=150",
    currentPrice: 4100,
    resalePrice: 70000,
    maxBid: 46446,
    estimatedProfit: 48000,
    profitRate: 78.5,
    repairNotes: "画面割れ",
    repairParts: [{ name: "LCD", cost: 2078 }],
    bidCount: 3,
    endTime: "2026-03-19 10:20:30",
  },
  {
    id: "3",
    model: "iPhone X",
    storage: "256GB",
    imageUrl: "/placeholder.svg?height=150&width=150",
    currentPrice: 2200,
    resalePrice: 20000,
    maxBid: 9254,
    estimatedProfit: 11054,
    profitRate: 55.3,
    repairNotes: "バッテリー劣化 / 変色、ヒビ / 黒点の映り込み",
    repairParts: [
      { name: "BT", cost: 590 },
      { name: "LCD", cost: 2078 },
      { name: "カメラ", cost: 2078 },
    ],
    bidCount: 1,
    endTime: "2026-03-17 22:51:53",
  },
  {
    id: "4",
    model: "iPhone 13 Pro",
    storage: "128GB",
    imageUrl: "/placeholder.svg?height=150&width=150",
    currentPrice: 15000,
    resalePrice: 55000,
    maxBid: 35000,
    estimatedProfit: 25000,
    profitRate: 62.5,
    repairNotes: "背面ガラス割れ",
    repairParts: [{ name: "背面ガラス", cost: 1500 }],
    bidCount: 5,
    endTime: "2026-03-18 15:00:00",
  },
  {
    id: "5",
    model: "iPhone 13",
    storage: "128GB",
    imageUrl: "/placeholder.svg?height=150&width=150",
    currentPrice: 8000,
    resalePrice: 40000,
    maxBid: 28000,
    estimatedProfit: 22000,
    profitRate: 68.8,
    repairNotes: "バッテリー劣化",
    repairParts: [{ name: "BT", cost: 590 }],
    bidCount: 2,
    endTime: "2026-03-21 09:30:00",
  },
  {
    id: "6",
    model: "iPhone 12",
    storage: "64GB",
    imageUrl: "/placeholder.svg?height=150&width=150",
    currentPrice: 5000,
    resalePrice: 30000,
    maxBid: 18000,
    estimatedProfit: 15000,
    profitRate: 60.0,
    repairNotes: "タッチ不良",
    repairParts: [{ name: "LCD", cost: 2078 }],
    bidCount: 1,
    endTime: "2026-03-22 14:45:00",
  },
  {
    id: "7",
    model: "iPhone 13 mini",
    storage: "128GB",
    imageUrl: "/placeholder.svg?height=150&width=150",
    currentPrice: 6500,
    resalePrice: 35000,
    maxBid: 22000,
    estimatedProfit: 18500,
    profitRate: 65.2,
    repairNotes: "バッテリー劣化 / カメラ故障",
    repairParts: [
      { name: "BT", cost: 590 },
      { name: "カメラ", cost: 2078 },
    ],
    bidCount: 0,
    endTime: "2026-03-23 11:15:00",
  },
]
