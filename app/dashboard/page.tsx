"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Navbar } from "@/components/navbar"
import { DashboardGrid } from "@/components/dashboard-grid"
import { Chatbot } from "@/components/chatbot"

export default function DashboardPage() {
  const router = useRouter()
  const [isAuthed, setIsAuthed] = useState(false)

  // EX-02: 비인증 사용자는 로그인 페이지로 강제 리다이렉트
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace("/")
      } else {
        setIsAuthed(true)
        // last_login 업데이트
        supabase
          .from("profiles")
          .update({ last_login: new Date().toISOString() })
          .eq("id", session.user.id)
      }
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.replace("/")
      }
    })

    return () => subscription.unsubscribe()
  }, [router])

  if (!isAuthed) return null

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">
            거시경제 지표 모니터링
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            실시간 글로벌 경제 지표를 한눈에 확인하세요
          </p>
        </div>
        <DashboardGrid />
      </main>
      <Chatbot />
    </div>
  )
}
