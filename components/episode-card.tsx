"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { type Episode, SERIES_COLORS, SERIES_TEXT_COLORS } from "@/lib/arrowverse-data"

interface EpisodeCardProps {
  episode: Episode
  isWatched: boolean
  onToggle: (id: number) => void
}

export function EpisodeCard({ episode, isWatched, onToggle }: EpisodeCardProps) {
  const colorClass = SERIES_COLORS[episode.series] || "bg-gray-600"
  const textColorClass = SERIES_TEXT_COLORS[episode.series] || "text-gray-400"

  return (
    <button
      onClick={() => onToggle(episode.id)}
      className={cn(
        "flex items-start gap-3 p-3 rounded-lg border border-border transition-all duration-200 text-left w-full",
        isWatched
          ? "bg-secondary/50 border-primary/30"
          : "bg-card hover:bg-secondary/30 hover:border-border"
      )}
    >
      <div
        className={cn(
          "flex-shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors",
          isWatched
            ? "bg-primary border-primary"
            : "border-muted-foreground/40 hover:border-primary/60"
        )}
      >
        {isWatched && <Check className="w-4 h-4 text-primary-foreground" />}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={cn(
              "text-xs font-medium px-2 py-0.5 rounded",
              colorClass,
              "text-white"
            )}
          >
            {episode.episode}
          </span>
          <span className={cn("text-xs font-medium", textColorClass)}>
            {episode.series}
          </span>
        </div>

        <h3
          className={cn(
            "font-medium mt-1 text-sm leading-tight",
            isWatched ? "text-muted-foreground line-through" : "text-foreground"
          )}
        >
          {episode.name}
        </h3>

        <p className="text-xs text-muted-foreground mt-1">{episode.airDate}</p>
      </div>

      <span className="text-xs text-muted-foreground font-mono">#{episode.id}</span>
    </button>
  )
}
