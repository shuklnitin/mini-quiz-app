"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Brain, Clock, Trophy, Zap } from "lucide-react"

interface StartScreenProps {
  totalQuestions: number
  onStart: () => void
}

export function StartScreen({ totalQuestions, onStart }: StartScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-xl border-0 bg-card/80 backdrop-blur">
        <CardContent className="p-8 md:p-12 text-center">
          <div className="mb-8">
            <div className="mx-auto w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
              <Brain className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3 text-balance">
              Knowledge Quiz
            </h1>
            <p className="text-muted-foreground text-lg">
              Test your knowledge across various topics
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-4 rounded-xl bg-secondary">
              <Zap className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium text-foreground">{totalQuestions}</p>
              <p className="text-xs text-muted-foreground">Questions</p>
            </div>
            <div className="p-4 rounded-xl bg-secondary">
              <Clock className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium text-foreground">No Limit</p>
              <p className="text-xs text-muted-foreground">Time</p>
            </div>
            <div className="p-4 rounded-xl bg-secondary">
              <Trophy className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium text-foreground">Points</p>
              <p className="text-xs text-muted-foreground">Earn</p>
            </div>
          </div>

          <Button 
            onClick={onStart} 
            size="lg" 
            className="w-full text-lg h-14 font-semibold"
          >
            Start Quiz
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
