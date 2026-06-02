"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Check, X, ArrowRight } from "lucide-react"
import type { Question } from "./quiz-data"

interface QuestionCardProps {
  question: Question
  currentIndex: number
  totalQuestions: number
  onAnswer: (isCorrect: boolean) => void
  onNext: () => void
}

export function QuestionCard({
  question,
  currentIndex,
  totalQuestions,
  onAnswer,
  onNext,
}: QuestionCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [hasAnswered, setHasAnswered] = useState(false)

  useEffect(() => {
    setSelectedAnswer(null)
    setHasAnswered(false)
  }, [question.id])

  const handleSelectAnswer = (index: number) => {
    if (hasAnswered) return
    
    setSelectedAnswer(index)
    setHasAnswered(true)
    onAnswer(index === question.correctAnswer)
  }

  const progress = ((currentIndex + 1) / totalQuestions) * 100

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-xl border-0 bg-card/80 backdrop-blur">
        <CardContent className="p-6 md:p-8">
          {/* Progress Header */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-muted-foreground">
                Question {currentIndex + 1} of {totalQuestions}
              </span>
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
                {question.category}
              </span>
            </div>
            <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-8 text-balance">
            {question.question}
          </h2>

          {/* Options */}
          <div className="space-y-3 mb-8">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index
              const isCorrect = index === question.correctAnswer
              const showCorrect = hasAnswered && isCorrect
              const showWrong = hasAnswered && isSelected && !isCorrect

              return (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(index)}
                  disabled={hasAnswered}
                  className={cn(
                    "w-full p-4 rounded-xl text-left transition-all duration-200",
                    "border-2 flex items-center justify-between gap-3",
                    "hover:border-primary/50 hover:bg-primary/5",
                    !hasAnswered && "cursor-pointer",
                    hasAnswered && "cursor-default",
                    !hasAnswered && !isSelected && "border-border bg-card",
                    showCorrect && "border-success bg-success/10",
                    showWrong && "border-destructive bg-destructive/10",
                    isSelected && !hasAnswered && "border-primary bg-primary/5"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold shrink-0",
                      !hasAnswered && "bg-secondary text-foreground",
                      showCorrect && "bg-success text-success-foreground",
                      showWrong && "bg-destructive text-destructive-foreground"
                    )}>
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className={cn(
                      "font-medium",
                      showCorrect && "text-success",
                      showWrong && "text-destructive"
                    )}>
                      {option}
                    </span>
                  </div>
                  {showCorrect && <Check className="w-5 h-5 text-success shrink-0" />}
                  {showWrong && <X className="w-5 h-5 text-destructive shrink-0" />}
                </button>
              )
            })}
          </div>

          {/* Next Button */}
          {hasAnswered && (
            <Button 
              onClick={onNext} 
              className="w-full h-12 text-base font-semibold"
            >
              {currentIndex < totalQuestions - 1 ? (
                <>
                  Next Question
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              ) : (
                "See Results"
              )}
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
