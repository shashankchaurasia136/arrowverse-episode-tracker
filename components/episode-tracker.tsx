"use client"

import { useState, useEffect, useMemo, useCallback } from "react"
import { Search, ChevronDown, ChevronUp, Tv2, Eye, EyeOff, RotateCcw } from "lucide-react"
import { episodes, ALL_SERIES } from "@/lib/arrowverse-data"
import { EpisodeCard } from "./episode-card"
import { SeriesFilter } from "./series-filter"
import { ProgressStats } from "./progress-stats"
import { cn } from "@/lib/utils"

const STORAGE_KEY = "arrowverse-watched-episodes"

export function EpisodeTracker() {
  const [watchedIds, setWatchedIds] = useState<Set<number>>(new Set())
  const [selectedSeries, setSelectedSeries] = useState<string[]>(ALL_SERIES)
  const [searchQuery, setSearchQuery] = useState("")
  const [showWatched, setShowWatched] = useState<"all" | "watched" | "unwatched">("all")
  const [isStatsOpen, setIsStatsOpen] = useState(true)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        setWatchedIds(new Set(parsed))
      }
    } catch {
      // Ignore errors
    }
    setIsLoaded(true)
  }, [])

  // Save to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...watchedIds]))
    }
  }, [watchedIds, isLoaded])

  const toggleWatched = useCallback((id: number) => {
    setWatchedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  const toggleSeries = useCallback((series: string) => {
    setSelectedSeries((prev) =>
      prev.includes(series)
        ? prev.filter((s) => s !== series)
        : [...prev, series]
    )
  }, [])

  const selectAllSeries = useCallback(() => {
    setSelectedSeries(ALL_SERIES)
  }, [])

  const clearAllSeries = useCallback(() => {
    setSelectedSeries([])
  }, [])

  const markAllVisibleWatched = useCallback(() => {
    setWatchedIds((prev) => {
      const next = new Set(prev)
      filteredEpisodes.forEach((ep) => next.add(ep.id))
      return next
    })
  }, [])

  const resetProgress = useCallback(() => {
    if (window.confirm("Are you sure you want to reset all progress? This cannot be undone.")) {
      setWatchedIds(new Set())
    }
  }, [])

  const filteredEpisodes = useMemo(() => {
    return episodes.filter((ep) => {
      // Series filter
      if (!selectedSeries.includes(ep.series)) return false

      // Watched filter
      if (showWatched === "watched" && !watchedIds.has(ep.id)) return false
      if (showWatched === "unwatched" && watchedIds.has(ep.id)) return false

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        return (
          ep.name.toLowerCase().includes(query) ||
          ep.series.toLowerCase().includes(query) ||
          ep.episode.toLowerCase().includes(query)
        )
      }

      return true
    })
  }, [selectedSeries, showWatched, searchQuery, watchedIds])

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Tv2 className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground">Arrowverse Tracker</h1>
                <p className="text-xs text-muted-foreground">
                  {watchedIds.size} of {episodes.length} episodes watched
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={resetProgress}
                className="p-2 rounded-md bg-secondary text-secondary-foreground hover:bg-destructive hover:text-destructive-foreground transition-colors"
                title="Reset all progress"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-[1fr_300px] gap-6">
          {/* Main Content */}
          <div className="space-y-4">
            {/* Search and Filters */}
            <div className="space-y-3">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search episodes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                />
              </div>

              {/* Filter Row */}
              <div className="flex flex-wrap items-center gap-2">
                {/* Watched Status Filter */}
                <div className="flex rounded-lg border border-border overflow-hidden">
                  {(["all", "unwatched", "watched"] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => setShowWatched(status)}
                      className={cn(
                        "px-3 py-1.5 text-xs font-medium transition-colors flex items-center gap-1.5",
                        showWatched === status
                          ? "bg-primary text-primary-foreground"
                          : "bg-card text-muted-foreground hover:bg-secondary"
                      )}
                    >
                      {status === "watched" && <Eye className="w-3 h-3" />}
                      {status === "unwatched" && <EyeOff className="w-3 h-3" />}
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                  ))}
                </div>

                {/* Mark All Visible Watched */}
                <button
                  onClick={markAllVisibleWatched}
                  className="px-3 py-1.5 text-xs font-medium bg-accent text-accent-foreground rounded-lg hover:bg-accent/80 transition-colors"
                >
                  Mark Visible Watched
                </button>

                {/* Toggle Series Filter */}
                <button
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className="px-3 py-1.5 text-xs font-medium bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors flex items-center gap-1.5 lg:hidden"
                >
                  Series Filter
                  {isFilterOpen ? (
                    <ChevronUp className="w-3 h-3" />
                  ) : (
                    <ChevronDown className="w-3 h-3" />
                  )}
                </button>
              </div>

              {/* Mobile Series Filter */}
              {isFilterOpen && (
                <div className="lg:hidden bg-card border border-border rounded-lg p-4">
                  <SeriesFilter
                    selectedSeries={selectedSeries}
                    onToggleSeries={toggleSeries}
                    onSelectAll={selectAllSeries}
                    onClearAll={clearAllSeries}
                  />
                </div>
              )}
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>
                Showing {filteredEpisodes.length} of {episodes.length} episodes
              </span>
            </div>

            {/* Episode List */}
            <div className="space-y-2">
              {filteredEpisodes.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <p>No episodes found matching your filters.</p>
                </div>
              ) : (
                filteredEpisodes.map((episode) => (
                  <EpisodeCard
                    key={episode.id}
                    episode={episode}
                    isWatched={watchedIds.has(episode.id)}
                    onToggle={toggleWatched}
                  />
                ))
              )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block space-y-4">
            {/* Progress Stats */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setIsStatsOpen(!isStatsOpen)}
                className="w-full flex items-center justify-between p-4 text-sm font-medium text-foreground hover:bg-secondary/50 transition-colors"
              >
                Progress
                {isStatsOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              {isStatsOpen && (
                <div className="px-4 pb-4">
                  <ProgressStats watchedIds={watchedIds} />
                </div>
              )}
            </div>

            {/* Series Filter */}
            <div className="bg-card border border-border rounded-lg p-4">
              <SeriesFilter
                selectedSeries={selectedSeries}
                onToggleSeries={toggleSeries}
                onSelectAll={selectAllSeries}
                onClearAll={clearAllSeries}
              />
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}
