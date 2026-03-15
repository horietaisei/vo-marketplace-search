"use client"

import { useState } from "react"
import { iPhoneModels } from "@/lib/data"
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
import { ExternalLink } from "lucide-react"

// ================================================
// Types
// ================================================

interface SearchCondition {
  model: string | null
  defectType: string | null
  minProfit: number | null
  maxPurchasePrice: number | null
}

interface MarketplaceLink {
  name: string
  keyword: string
  url: string
}

// ================================================
// Constants
// ================================================

const defectTypes = [
  "すべて",
  "ジャンク",
  "画面割れ",
  "LCD 不良",
  "バッテリー劣化",
  "for parts",
  "broken screen",
]

const searchableModels = iPhoneModels.filter((m) => m !== "すべて")

// ================================================
// Helper Functions
// ================================================

function generateSearchKeyword(model: string | null, defect: string | null): string {
  const parts: string[] = []
  if (model) parts.push(model)
  if (defect && defect !== "すべて") parts.push(defect)
  if (parts.length === 0) return "iPhone ジャンク"
  return parts.join(" ")
}

function generateMarketplaceLinks(keyword: string, maxPrice: number | null): MarketplaceLink[] {
  const encodedKeyword = encodeURIComponent(keyword)
  const links: MarketplaceLink[] = []

  // ヤフオク
  let yahooUrl = `https://auctions.yahoo.co.jp/search/search?p=${encodedKeyword}&auccat=0`
  if (maxPrice) {
    yahooUrl += `&max=${maxPrice}`
  }
  links.push({ name: "ヤフオク", keyword, url: yahooUrl })

  // メルカリ
  let mercariUrl = `https://jp.mercari.com/search?keyword=${encodedKeyword}`
  if (maxPrice) {
    mercariUrl += `&price_max=${maxPrice}`
  }
  links.push({ name: "メルカリ", keyword, url: mercariUrl })

  // ラクマ
  let rakumaUrl = `https://fril.jp/search/${encodedKeyword}`
  if (maxPrice) {
    rakumaUrl += `?max_price=${maxPrice}`
  }
  links.push({ name: "ラクマ", keyword, url: rakumaUrl })

  // eBay
  let ebayUrl = `https://www.ebay.com/sch/i.html?_nkw=${encodedKeyword}`
  if (maxPrice) {
    ebayUrl += `&_udhi=${maxPrice}`
  }
  links.push({ name: "eBay", keyword, url: ebayUrl })

  return links
}

// ================================================
// Source Search Component
// ================================================

export function SourceSearch() {
  const [condition, setCondition] = useState<SearchCondition>({
    model: null,
    defectType: null,
    minProfit: null,
    maxPurchasePrice: null,
  })

  const [generatedLinks, setGeneratedLinks] = useState<MarketplaceLink[]>([])

  const handleModelChange = (value: string) => {
    setCondition((prev) => ({
      ...prev,
      model: value === "すべて" ? null : value,
    }))
  }

  const handleDefectChange = (value: string) => {
    setCondition((prev) => ({
      ...prev,
      defectType: value === "すべて" ? null : value,
    }))
  }

  const handleMinProfitChange = (value: string) => {
    if (value === "") {
      setCondition((prev) => ({ ...prev, minProfit: null }))
    } else {
      const num = parseInt(value)
      setCondition((prev) => ({ ...prev, minProfit: isNaN(num) ? null : num }))
    }
  }

  const handleMaxPriceChange = (value: string) => {
    if (value === "") {
      setCondition((prev) => ({ ...prev, maxPurchasePrice: null }))
    } else {
      const num = parseInt(value)
      setCondition((prev) => ({ ...prev, maxPurchasePrice: isNaN(num) ? null : num }))
    }
  }

  const handleGenerateLinks = () => {
    const keyword = generateSearchKeyword(condition.model, condition.defectType)
    const links = generateMarketplaceLinks(keyword, condition.maxPurchasePrice)
    setGeneratedLinks(links)
  }

  const handleReset = () => {
    setCondition({
      model: null,
      defectType: null,
      minProfit: null,
      maxPurchasePrice: null,
    })
    setGeneratedLinks([])
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Search Conditions */}
      <Card>
        <CardContent className="p-3">
          <div className="flex flex-col gap-3">
            {/* Model Selection */}
            <div className="flex flex-col gap-1">
              <span className="text-xs text-muted-foreground">機種</span>
              <Select
                value={condition.model ?? "すべて"}
                onValueChange={handleModelChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="モデル選択" />
                </SelectTrigger>
                <SelectContent className="max-h-80">
                  <SelectItem value="すべて">すべて</SelectItem>
                  {searchableModels.map((model) => (
                    <SelectItem key={model} value={model}>
                      {model}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Defect Type */}
            <div className="flex flex-col gap-1">
              <span className="text-xs text-muted-foreground">故障内容</span>
              <Select
                value={condition.defectType ?? "すべて"}
                onValueChange={handleDefectChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="故障内容選択" />
                </SelectTrigger>
                <SelectContent>
                  {defectTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Profit and Price Inputs */}
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">利益下限（円）</span>
                <Input
                  type="number"
                  value={condition.minProfit ?? ""}
                  onChange={(e) => handleMinProfitChange(e.target.value)}
                  placeholder="例: 5000"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">最大仕入れ価格（円）</span>
                <Input
                  type="number"
                  value={condition.maxPurchasePrice ?? ""}
                  onChange={(e) => handleMaxPriceChange(e.target.value)}
                  placeholder="例: 30000"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button onClick={handleGenerateLinks} className="flex-1">
                検索リンクを生成
              </Button>
              <Button variant="outline" onClick={handleReset}>
                リセット
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Generated Links */}
      {generatedLinks.length > 0 && (
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-muted-foreground">
            検索結果 ({generatedLinks.length}件)
          </h2>
          {generatedLinks.map((link) => (
            <Card key={link.name}>
              <CardContent className="p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-col gap-1 min-w-0 flex-1">
                    <h3 className="font-semibold text-primary">{link.name}</h3>
                    <p className="text-xs text-muted-foreground truncate">
                      {link.keyword}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="shrink-0 gap-1"
                    onClick={() => window.open(link.url, "_blank")}
                  >
                    <ExternalLink className="h-4 w-4" />
                    開く
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Empty State */}
      {generatedLinks.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          条件を入力して検索リンクを生成してください
        </div>
      )}
    </div>
  )
}
