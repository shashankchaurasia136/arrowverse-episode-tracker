"use client"

import { cn } from "@/lib/utils"
import { SERIES_COLORS, ALL_SERIES } from "@/lib/arrowverse-data"

interface SeriesFilterProps {
  selectedSeries: string[]
  onToggleSeries: (series: string) => void
  onSelectAll: () => void
  onClearAll: () => void
}

export function SeriesFilter({
  selectedSeries,
  onToggleSeries,
  onSelectAll,
  onClearAll,
}: SeriesFilterProps) {
  const allSelected = selectedSeries.length === ALL_SERIES.length
  const noneSelected = selectedSeries.length === 0

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-foreground">Filter by Series</h3>
        <div className="flex gap-2">
          <button
            onClick={onSelectAll}
            className={cn(
              "text-xs px-2 py-1 rounded transition-colors",
              allSelected
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            All
          </button>
          <button
            onClick={onClearAll}
            className={cn(
              "text-xs px-2 py-1 rounded transition-colors",
              noneSelected
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            None
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {ALL_SERIES.map((series) => {
          const isSelected = selectedSeries.includes(series)
          const colorClass = SERIES_COLORS[series] || "bg-gray-600"

          return (
            <button
              key={series}
              onClick={() => onToggleSeries(series)}
              className={cn(
                "text-xs px-3 py-1.5 rounded-full transition-all duration-200 border-2",
                isSelected
                  ? cn(colorClass, "text-white border-transparent")
                  : "bg-transparent text-muted-foreground border-border hover:border-muted-foreground"
              )}
            >
              {series}
            </button>
          )
        })}
      </div>
    </div>
  )
}
