"use client"

import React from "react"

import { useState, useRef, useEffect, useCallback } from "react"
import { MessageCircle, X, Send, Bot, User, Loader2 } from "lucide-react"

interface Message {
  role: "user" | "assistant"
  content: string
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isLoading])

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus()
    }
  }, [isOpen])

  // UC-03: 챗봇 창을 닫으면 대화 기록 초기화
  const handleToggle = useCallback(() => {
    if (isOpen) {
      // 닫을 때 대화 초기화
      setMessages([])
      setInput("")
      setIsLoading(false)
      if (timerRef.current) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }
    }
    setIsOpen((prev) => !prev)
  }, [isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setMessages((prev) => [...prev, { role: "user", content: userMessage }])
    setInput("")
    setIsLoading(true)

    // EX-01: 10초 타임아웃 처리
    const timeoutTimer = setTimeout(() => {
      setIsLoading(false)
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "현재 AI 분석 서버가 혼잡합니다. 잠시 후 시도해주세요.",
        },
      ])
      timerRef.current = null
    }, 10000)

    timerRef.current = timeoutTimer

    // 시뮬레이션: 2.5초 후 응답 (정상 응답이 타임아웃보다 먼저 도착)
    const responseTimer = setTimeout(() => {
      // 타임아웃이 이미 발동했으면 응답하지 않음
      if (!timerRef.current) return

      clearTimeout(timeoutTimer)
      timerRef.current = null
      setIsLoading(false)
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "현재 시장 지표를 종합적으로 분석한 결과, S&P 500은 안정적인 상승세를 유지하고 있으며 공포탐욕지수는 중립 구간에 위치해 있습니다. 원/달러 환율은 소폭 하락하여 수출 기업에 긍정적인 영향을 줄 수 있습니다. 전반적으로 시장은 신중한 낙관론이 우세한 상황입니다.",
        },
      ])
    }, 2500)

    return () => {
      clearTimeout(responseTimer)
      clearTimeout(timeoutTimer)
    }
  }

  // 컴포넌트 언마운트 시 타이머 정리
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  return (
    <>
      {/* FAB Button */}
      <button
        onClick={handleToggle}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-primary/30 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
        aria-label={isOpen ? "채팅창 닫기" : "AI 투자 어시스턴트 열기"}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[480px] w-[380px] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-background/50">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-border bg-secondary px-5 py-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15">
              <Bot className="h-4.5 w-4.5 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">AI 투자 어시스턴트</h3>
              <p className="text-xs text-muted-foreground">MacroSight AI</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            {messages.length === 0 && !isLoading && (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                  <Bot className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="mt-3 text-sm font-medium text-foreground">무엇을 도와드릴까요?</p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  거시경제 지표에 대한 질문을 입력해주세요
                </p>
              </div>
            )}

            <div className="flex flex-col gap-3">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-2.5 ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  <div
                    className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full ${
                      message.role === "user"
                        ? "bg-primary/15"
                        : "bg-secondary"
                    }`}
                  >
                    {message.role === "user" ? (
                      <User className="h-3.5 w-3.5 text-primary" />
                    ) : (
                      <Bot className="h-3.5 w-3.5 text-muted-foreground" />
                    )}
                  </div>
                  <div
                    className={`max-w-[75%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-2.5">
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-secondary">
                    <Bot className="h-3.5 w-3.5 text-muted-foreground" />
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-secondary px-3.5 py-2.5 text-sm text-muted-foreground">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>현재 시장 지표를 바탕으로 분석 중입니다...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t border-border px-4 py-3">
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="메시지를 입력하세요..."
                disabled={isLoading}
                className="flex-1 rounded-lg border border-border bg-secondary px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed"
                aria-label="메시지 전송"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
