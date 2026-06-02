"use client"

import { useState } from "react"
import { StartScreen } from "./start-screen"
import { QuestionCard } from "./question-card"
import { ResultsScreen } from "./results-screen"
import { quizQuestions } from "./quiz-data"

type QuizState = "start" | "playing" | "results"

export function Quiz() {
  const [state, setState] = useState<QuizState>("start")
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)

  const handleStart = () => {
    setState("playing")
    setCurrentQuestionIndex(0)
    setScore(0)
  }

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore((prev) => prev + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    } else {
      setState("results")
    }
  }

  const handleRestart = () => {
    setState("start")
    setCurrentQuestionIndex(0)
    setScore(0)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Subtle background pattern */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />
      
      <div className="relative">
        {state === "start" && (
          <StartScreen 
            totalQuestions={quizQuestions.length} 
            onStart={handleStart} 
          />
        )}
        
        {state === "playing" && (
          <QuestionCard
            question={quizQuestions[currentQuestionIndex]}
            currentIndex={currentQuestionIndex}
            totalQuestions={quizQuestions.length}
            onAnswer={handleAnswer}
            onNext={handleNext}
          />
        )}
        
        {state === "results" && (
          <ResultsScreen
            score={score}
            totalQuestions={quizQuestions.length}
            onRestart={handleRestart}
          />
        )}
      </div>
    </main>
  )
}
