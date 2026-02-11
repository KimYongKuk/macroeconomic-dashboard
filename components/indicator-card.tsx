"use client"

import { TrendingUp, TrendingDown } from "lucide-react"
import { Sparkline } from "./sparkline"

export interface IndicatorData {
  title: string
  value: string
  unit?: string
  change: number
  sparklineData: number[]
  sparklineColor: string
}

export function IndicatorCard({ data }: { data: IndicatorData }) {
  const isPositive = data.change >= 0
  const changeColor = isPositive ? "text-red-400" : "text-blue-400"
  const sparkColor = isPositive ? "#f87171" : "#60a5fa"

  return (
    <div className="group relative rounded-lg border border-border bg-card p-5 transition-all duration-200 hover:border-primary/30 hover:bg-card/80">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{data.title}</p>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-2xl font-semibold tracking-tight text-foreground">
              {data.value}
            </span>
            {data.unit && (
              <span className="text-sm text-muted-foreground">{data.unit}</span>
            )}
          </div>
          <div className={`mt-2 flex items-center gap-1 text-sm font-medium ${changeColor}`}>
            {isPositive ? (
              <TrendingUp className="h-3.5 w-3.5" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5" />
            )}
            <span>
              {isPositive ? "+" : ""}
              {data.change.toFixed(2)}%
            </span>
          </div>
        </div>
        <div className="ml-4 flex-shrink-0 opacity-70 transition-opacity group-hover:opacity-100">
          <Sparkline
            data={data.sparklineData}
            color={data.sparklineColor || sparkColor}
            width={100}
            height={36}
          />
        </div>
      </div>
    </div>
  )
}
