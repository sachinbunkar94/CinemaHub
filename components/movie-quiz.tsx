'use client';

import { useState, useEffect } from 'react';
import { RotateCcw, Check, X } from 'lucide-react';

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
}

interface MovieQuizProps {
  movieTitle: string;
  movieId: number;
}

// Hardcoded trivia questions for demo - in production, these would come from an API
const generateQuizQuestions = (movieTitle: string): QuizQuestion[] => {
  const trivia: Record<string, QuizQuestion[]> = {
    // Example trivia for demo purposes
    default: [
      {
        question: `In which decade was "${movieTitle}" released?`,
        options: ['1980s', '1990s', '2000s', '2010s-2020s'],
        correct: 3,
      },
      {
        question: `"${movieTitle}" is a movie that audiences enjoy. What is typically a key element?`,
        options: ['Character development', 'Visual effects', 'Storytelling', 'All of the above'],
        correct: 3,
      },
      {
        question: `Movies like "${movieTitle}" often feature...`,
        options: ['Talented actors', 'Creative direction', 'Compelling narratives', 'All of the above'],
        correct: 3,
      },
      {
        question: 'What platform is this movie likely available on?',
        options: ['Streaming services', 'Theaters', 'Digital rentals', 'All of the above'],
        correct: 3,
      },
      {
        question: 'Which aspect is crucial for a movie\'s success?',
        options: ['Budget', 'Marketing', 'Quality', 'All of the above'],
        correct: 3,
      },
    ],
  };

  return trivia.default;
};

export function MovieQuiz({ movieTitle, movieId }: MovieQuizProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const quizQuestions = generateQuizQuestions(movieTitle);
    setQuestions(quizQuestions);
  }, [movieTitle]);

  const handleAnswerClick = (index: number) => {
    if (answered) return;

    setSelectedAnswer(index);
    setAnswered(true);

    if (index === questions[currentQuestion]?.correct) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setAnswered(false);
    setFinished(false);
  };

  if (questions.length === 0) return null;

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="mt-6 bg-card rounded-lg p-8 border border-border text-center space-y-6 scale-in">
        <div className="text-6xl">
          {percentage === 100
            ? '🏆'
            : percentage >= 80
              ? '🌟'
              : percentage >= 60
                ? '👏'
                : '💪'}
        </div>

        <div>
          <p className="text-4xl font-bold mb-2">
            {score}/{questions.length}
          </p>
          <p className="text-xl text-muted-foreground">
            {percentage === 100
              ? 'Perfect Score! You\'re a true cinephile!'
              : percentage >= 80
                ? 'Excellent! Great knowledge!'
                : percentage >= 60
                  ? 'Good job! Well done!'
                  : 'Keep watching more movies! 🎬'}
          </p>
        </div>

        <div className="w-full bg-background rounded-full h-2">
          <div
            className="h-full bg-gradient-primary rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <button
          onClick={handleRestart}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold transition-all w-full"
        >
          <RotateCcw className="w-4 h-4" />
          Retake Quiz
        </button>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="mt-6 bg-card rounded-lg p-6 border border-border space-y-6 scale-in">
      {/* Progress */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-muted-foreground">
            Question {currentQuestion + 1}/{questions.length}
          </span>
          <span className="text-sm font-bold text-secondary">{score} correct</span>
        </div>
        <div className="w-full bg-background rounded-full h-2">
          <div
            className="h-full bg-primary rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div>
        <h3 className="text-xl font-bold mb-6">{question.question}</h3>

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerClick(index)}
              disabled={answered}
              className={`p-4 rounded-lg font-semibold transition-all text-left flex items-center justify-between ${
                selectedAnswer === index
                  ? index === question.correct
                    ? 'bg-green-500/20 border-2 border-green-500 text-white'
                    : 'bg-red-500/20 border-2 border-red-500 text-white'
                  : 'bg-background border border-border hover:border-primary text-foreground hover:bg-muted'
              } ${answered ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <span>{option}</span>
              {answered && (
                <>
                  {index === question.correct && (
                    <Check className="w-5 h-5 text-green-500" />
                  )}
                  {selectedAnswer === index && index !== question.correct && (
                    <X className="w-5 h-5 text-red-500" />
                  )}
                </>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Action Button */}
      {answered && (
        <button
          onClick={handleNextQuestion}
          className="w-full px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold transition-all fade-in"
        >
          {currentQuestion === questions.length - 1 ? 'See Results' : 'Next Question'}
        </button>
      )}
    </div>
  );
}
