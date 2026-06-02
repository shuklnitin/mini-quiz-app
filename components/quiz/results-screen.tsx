"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Trophy, Target, RotateCcw, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface ResultsScreenProps {
  score: number
  totalQuestions: number
  onRestart: () => void
}

export function ResultsScreen({ score, totalQuestions, onRestart }: ResultsScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100)
  
  const getMessage = () => {
    if (percentage === 100) return { text: "Perfect Score!", emoji: "trophy" }
    if (percentage >= 80) return { text: "Excellent!", emoji: "star" }
    if (percentage >= 60) return { text: "Good Job!", emoji: "thumbs" }
    if (percentage >= 40) return { text: "Nice Try!", emoji: "muscle" }
    return { text: "Keep Learning!", emoji: "book" }
  }

  const message = getMessage()

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-xl border-0 bg-card/80 backdrop-blur overflow-hidden">
        <CardContent className="p-8 md:p-12 text-center">
          {/* Trophy Icon */}
          <div className="relative mb-8">
            <div className={cn(
              "mx-auto w-24 h-24 rounded-full flex items-center justify-center",
              percentage >= 60 ? "bg-success/10" : "bg-primary/10"
            )}>
              {percentage >= 80 ? (
                <Trophy className={cn(
                  "w-12 h-12",
                  percentage === 100 ? "text-yellow-500" : "text-success"
                )} />
              ) : (
                <Target className="w-12 h-12 text-primary" />
              )}
            </div>
            {percentage >= 80 && (
              <Sparkles className="w-6 h-6 text-yellow-500 absolute top-0 right-1/3 animate-pulse" />
            )}
          </div>

          {/* Message */}
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            {message.text}
          </h1>
          <p className="text-muted-foreground mb-8">
            You&apos;ve completed the quiz
          </p>

          {/* Score Circle */}
          <div className="relative w-48 h-48 mx-auto mb-8">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-secondary"
              />
              {/* Progress circle */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${percentage * 2.83} 283`}
                className={cn(
                  "transition-all duration-1000 ease-out",
                  percentage >= 60 ? "text-success" : "text-primary"
                )}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-bold text-foreground">{percentage}%</span>
              <span className="text-sm text-muted-foreground">Score</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 rounded-xl bg-success/10">
              <p className="text-2xl font-bold text-success">{score}</p>
              <p className="text-sm text-muted-foreground">Correct</p>
            </div>
            <div className="p-4 rounded-xl bg-destructive/10">
              <p className="text-2xl font-bold text-destructive">{totalQuestions - score}</p>
              <p className="text-sm text-muted-foreground">Incorrect</p>
            </div>
          </div>

          {/* Restart Button */}
          <Button 
            onClick={onRestart} 
            size="lg" 
            className="w-full h-14 text-lg font-semibold"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Try Again
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
