"use client"

import { useState, useMemo } from "react"
import { mockProducts } from "@/lib/data"
import type { Product, SortField, SortDirection, FilterState } from "@/lib/types"
import { FilterBar } from "@/components/filter-bar"
import { ProductCard } from "@/components/product-card"
import { ProfitPreviewModal } from "@/components/profit-preview-modal"
import { ProfitCalculator } from "@/components/profit-calculator"
import { SourceSearch } from "@/components/source-search"
import { ArrowLeft, MoreHorizontal, Package, Search } from "lucide-react"
import { Button } from "@/components/ui/button"

// ================================================
// View Types
// ================================================

type ViewType = "list" | "calculator"
type TabType = "products" | "search"

// ================================================
// Default Filter State
// ================================================

const DEFAULT_FILTER_STATE: FilterState = {
  selectedModel: null,
  minProfit: null,
  sortField: "profit",
  sortDirection: "desc",
}

// ================================================
// Product List Page Component
// ================================================

export default function ProductListPage() {
  // Tab state
  const [activeTab, setActiveTab] = useState<TabType>("products")

  // View state
  const [view, setView] = useState<ViewType>("list")

  // Filter state (explicit typed state as per requirements)
  const [filterState, setFilterState] = useState<FilterState>(DEFAULT_FILTER_STATE)

  // Selected product for calculator/preview
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [showPreview, setShowPreview] = useState<boolean>(false)

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    let filtered = [...mockProducts]

    // Filter by model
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
  }, [filterState])

  // Filter update handlers
  const handleModelChange = (model: string | null) => {
    setFilterState((prev) => ({ ...prev, selectedModel: model }))
  }

  const handleMinProfitChange = (minProfit: number | null) => {
    setFilterState((prev) => ({ ...prev, minProfit }))
  }

  const handleSortFieldChange = (sortField: SortField) => {
    setFilterState((prev) => ({ ...prev, sortField }))
  }

  const handleSortDirectionChange = (sortDirection: SortDirection) => {
    setFilterState((prev) => ({ ...prev, sortDirection }))
  }

  const handleReset = () => {
    setFilterState(DEFAULT_FILTER_STATE)
  }

  // Product action handlers
  const handleCalculate = (product: Product) => {
    setSelectedProduct(product)
    setView("calculator")
  }

  const handleShowPreview = (product: Product) => {
    setSelectedProduct(product)
    setShowPreview(true)
  }

  const handleClosePreview = () => {
    setShowPreview(false)
  }

  const handleBackToList = () => {
    setView("list")
  }

  // Render calculator view
  if (view === "calculator") {
    return (
      <ProfitCalculator
        product={selectedProduct}
        onBack={handleBackToList}
      />
    )
  }

  // Render main view with tabs
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-card border-b px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="h-9 w-9">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-bold">
              {activeTab === "products"
                ? `仕入れ商品 (${filteredProducts.length}件)`
                : "検索"}
            </h1>
          </div>
          <Button variant="ghost" size="icon" className="h-9 w-9">
            <MoreHorizontal className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto p-4 pb-20">
        {activeTab === "products" ? (
          <div className="flex flex-col gap-4">
            {/* Filters */}
            <FilterBar
              selectedModel={filterState.selectedModel}
              onModelChange={handleModelChange}
              minProfit={filterState.minProfit}
              onMinProfitChange={handleMinProfitChange}
              sortField={filterState.sortField}
              onSortFieldChange={handleSortFieldChange}
              sortDirection={filterState.sortDirection}
              onSortDirectionChange={handleSortDirectionChange}
              onReset={handleReset}
            />

            {/* Product List */}
            <div className="flex flex-col gap-3">
              {filteredProducts.map((product) => (
                <div key={product.id} onClick={() => handleShowPreview(product)}>
                  <ProductCard product={product} onCalculate={handleCalculate} />
                </div>
              ))}

              {filteredProducts.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  条件に一致する商品がありません
                </div>
              )}
            </div>
          </div>
        ) : (
          <SourceSearch />
        )}
      </main>

      {/* Bottom Tab Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-10 bg-card border-t">
        <div className="flex">
          <button
            onClick={() => setActiveTab("products")}
            className={`flex-1 flex flex-col items-center gap-1 py-3 transition-colors ${
              activeTab === "products"
                ? "text-primary"
                : "text-muted-foreground"
            }`}
          >
            <Package className="h-5 w-5" />
            <span className="text-xs font-medium">仕入れ商品</span>
          </button>
          <button
            onClick={() => setActiveTab("search")}
            className={`flex-1 flex flex-col items-center gap-1 py-3 transition-colors ${
              activeTab === "search"
                ? "text-primary"
                : "text-muted-foreground"
            }`}
          >
            <Search className="h-5 w-5" />
            <span className="text-xs font-medium">検索</span>
          </button>
        </div>
      </nav>

      {/* Profit Preview Modal */}
      <ProfitPreviewModal
        product={selectedProduct}
        open={showPreview}
        onClose={handleClosePreview}
      />
    </div>
  )
}
