"use client"

import { cn } from "@/lib/utils"
import { SERIES_COLORS, ALL_SERIES, episodes } from "@/lib/arrowverse-data"

interface ProgressStatsProps {
  watchedIds: Set<number>
}

export function ProgressStats({ watchedIds }: ProgressStatsProps) {
  const totalEpisodes = episodes.length
  const totalWatched = watchedIds.size
  const overallProgress = Math.round((totalWatched / totalEpisodes) * 100)

  const seriesStats = ALL_SERIES.map((series) => {
    const seriesEpisodes = episodes.filter((ep) => ep.series === series)
    const watched = seriesEpisodes.filter((ep) => watchedIds.has(ep.id)).length
    const total = seriesEpisodes.length
    const progress = total > 0 ? Math.round((watched / total) * 100) : 0
    return { series, watched, total, progress }
  })

  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-foreground">Overall Progress</h3>
          <span className="text-sm font-medium text-primary">
            {totalWatched} / {totalEpisodes}
          </span>
        </div>
        <div className="h-3 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          {overallProgress}% Complete
        </p>
      </div>

      <div className="grid gap-2">
        {seriesStats.map(({ series, watched, total, progress }) => {
          const colorClass = SERIES_COLORS[series] || "bg-gray-600"

          return (
            <div
              key={series}
              className="flex items-center gap-3 p-2 rounded-md bg-card/50"
            >
              <div className={cn("w-2 h-2 rounded-full flex-shrink-0", colorClass)} />
              <span className="text-xs text-foreground flex-1 truncate">{series}</span>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {watched}/{total}
              </span>
              <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                <div
                  className={cn("h-full transition-all duration-300", colorClass)}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
