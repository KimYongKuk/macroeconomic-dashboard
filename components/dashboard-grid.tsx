"use client"

import { useState, useEffect } from "react"
import { IndicatorCard, type IndicatorData } from "./indicator-card"
import { Skeleton } from "./ui/skeleton"

const indicators: IndicatorData[] = [
  {
    title: "원/달러 환율",
    value: "1,342.50",
    unit: "KRW",
    change: -0.38,
    sparklineData: [1360, 1355, 1350, 1348, 1352, 1345, 1340, 1338, 1342, 1344, 1341, 1342.5],
    sparklineColor: "#60a5fa",
  },
  {
    title: "S&P 500",
    value: "5,482.87",
    unit: "pts",
    change: 1.24,
    sparklineData: [5380, 5400, 5420, 5410, 5430, 5450, 5440, 5460, 5470, 5465, 5480, 5482],
    sparklineColor: "#f87171",
  },
  {
    title: "공포탐욕지수",
    value: "62",
    unit: "Greed",
    change: 3.45,
    sparklineData: [48, 50, 52, 55, 53, 56, 58, 57, 59, 60, 61, 62],
    sparklineColor: "#f87171",
  },
  {
    title: "미국 기준금리",
    value: "5.25",
    unit: "%",
    change: 0.0,
    sparklineData: [4.5, 4.75, 4.75, 5.0, 5.0, 5.0, 5.25, 5.25, 5.25, 5.25, 5.25, 5.25],
    sparklineColor: "#f87171",
  },
  {
    title: "CPI (소비자물가지수)",
    value: "3.2",
    unit: "% YoY",
    change: -0.15,
    sparklineData: [4.0, 3.9, 3.7, 3.6, 3.5, 3.4, 3.3, 3.4, 3.3, 3.2, 3.2, 3.2],
    sparklineColor: "#60a5fa",
  },
  {
    title: "GDP 성장률",
    value: "2.8",
    unit: "% QoQ",
    change: 0.52,
    sparklineData: [2.1, 2.2, 2.3, 2.1, 2.4, 2.5, 2.4, 2.6, 2.7, 2.6, 2.7, 2.8],
    sparklineColor: "#f87171",
  },
  {
    title: "실업률",
    value: "3.8",
    unit: "%",
    change: -0.1,
    sparklineData: [4.2, 4.1, 4.0, 3.9, 4.0, 3.9, 3.8, 3.9, 3.8, 3.8, 3.8, 3.8],
    sparklineColor: "#60a5fa",
  },
  {
    title: "RSI (상대강도지수)",
    value: "57.3",
    unit: "",
    change: 2.18,
    sparklineData: [45, 48, 50, 52, 49, 51, 53, 55, 54, 56, 55, 57.3],
    sparklineColor: "#f87171",
  },
]

function IndicatorSkeleton() {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="mt-3 h-8 w-32" />
          <Skeleton className="mt-3 h-4 w-16" />
        </div>
        <Skeleton className="ml-4 h-9 w-24 rounded" />
      </div>
    </div>
  )
}

export function DashboardGrid() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {isLoaded
        ? indicators.map((indicator) => (
            <IndicatorCard key={indicator.title} data={indicator} />
          ))
        : Array.from({ length: 8 }).map((_, i) => (
            <IndicatorSkeleton key={i} />
          ))}
    </div>
  )
}
