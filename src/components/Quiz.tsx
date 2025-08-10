"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const questions = [
  {
    question: "What is the core of Harry Potter's first wand?",
    options: ["Phoenix feather", "Dragon heartstring", "Unicorn hair", "Veela hair"],
    answer: "Phoenix feather",
  },
  {
    question: "Which of these is NOT a Horcrux?",
    options: ["Nagini", "The Sword of Gryffindor", "Hufflepuff's Cup", "Ravenclaw's Diadem"],
    answer: "The Sword of Gryffindor",
  },
  {
    question: "What is the name of Hagrid's Hippogriff?",
    options: ["Fang", "Norbert", "Buckbeak", "Aragog"],
    answer: "Buckbeak",
  },
];

export function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleNext = () => {
    if (selectedAnswer === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
    
    setIsCorrect(null);
    setSelectedAnswer(null);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };
  
  const handleCheck = () => {
      if (!selectedAnswer) return;
      setIsCorrect(selectedAnswer === questions[currentQuestion].answer);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  if (showResult) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="font-headline text-center">Quiz Complete!</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-lg">You scored {score} out of {questions.length}!</p>
          <Button onClick={restartQuiz} className="themed-button mt-6">
            Play Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-center">Question {currentQuestion + 1}/{questions.length}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="font-body text-lg mb-6 text-center">{questions[currentQuestion].question}</p>
        <RadioGroup onValueChange={setSelectedAnswer} value={selectedAnswer ?? ''} className="flex flex-col gap-4">
          {questions[currentQuestion].options.map((option) => (
            <Label
              key={option}
              className={cn(
                "flex items-center gap-4 p-4 border rounded-md cursor-pointer transition-colors",
                selectedAnswer === option && "border-primary",
                isCorrect === true && selectedAnswer === option && "bg-green-100 border-green-400",
                isCorrect === false && selectedAnswer === option && "bg-red-100 border-red-400"
              )}
            >
              <RadioGroupItem value={option} id={option} />
              {option}
            </Label>
          ))}
        </RadioGroup>
        <div className="flex justify-center mt-6 gap-4">
            <Button onClick={handleCheck} disabled={!selectedAnswer || isCorrect !== null} className="themed-button">Check Answer</Button>
            <Button onClick={handleNext} disabled={isCorrect === null} className="themed-button">
                {currentQuestion < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </Button>
        </div>
        {isCorrect !== null && (
            <p className={cn("text-center mt-4 font-bold", isCorrect ? "text-green-600" : "text-red-600")}>
                {isCorrect ? "Correct!" : "Not quite! Try the next one."}
            </p>
        )}
      </CardContent>
    </Card>
  );
}
