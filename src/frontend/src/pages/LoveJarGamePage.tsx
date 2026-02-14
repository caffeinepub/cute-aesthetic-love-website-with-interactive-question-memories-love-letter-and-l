import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import PrimaryButton from '../components/common/PrimaryButton';
import LoveJarGraphic from '../components/game/LoveJarGraphic';
import MwahCelebration from '../components/game/MwahCelebration';
import { copy } from '../config/copy';
import { useSound } from '../lib/useSound';

export default function LoveJarGamePage() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [jarFillLevel, setJarFillLevel] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string>('');
  const [showCelebration, setShowCelebration] = useState(false);
  const [questionCorrectness, setQuestionCorrectness] = useState<boolean[]>([false, false, false]);
  
  const playKissSound = useSound('/assets/mwahh-kiss.mp3');

  const questions = copy.game.questions;

  const handleAnswer = (optionIndex: number) => {
    const question = questions[currentQuestion];
    setSelectedAnswer(optionIndex);

    const isCorrect = optionIndex === question.correctAnswer;
    
    setFeedback(isCorrect ? question.correctFeedback : question.incorrectFeedback);
    
    // Only increase jar fill on first correct answer per question
    if (isCorrect && !questionCorrectness[currentQuestion]) {
      const newCorrectness = [...questionCorrectness];
      newCorrectness[currentQuestion] = true;
      setQuestionCorrectness(newCorrectness);
      
      const newFillLevel = jarFillLevel + 1;
      setJarFillLevel(newFillLevel);
      
      // Check if this is the last question and all questions are correct
      if (currentQuestion === questions.length - 1 && newFillLevel === questions.length) {
        setTimeout(() => {
          playKissSound();
          setShowCelebration(true);
        }, 1500);
      }
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setFeedback('');
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setJarFillLevel(0);
    setSelectedAnswer(null);
    setFeedback('');
    setShowCelebration(false);
    setQuestionCorrectness([false, false, false]);
  };

  const question = questions[currentQuestion];
  const isLastQuestion = currentQuestion === questions.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-love-light/10 to-accent/10">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <PrimaryButton
            onClick={() => navigate({ to: '/blocks' })}
            variant="ghost"
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {copy.game.backButton}
          </PrimaryButton>
          <PrimaryButton
            onClick={handleReset}
            variant="ghost"
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            {copy.game.resetButton}
          </PrimaryButton>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-foreground">
            {copy.game.heading}
          </h1>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Love Jar */}
            <div className="flex items-center justify-center">
              <LoveJarGraphic
                fillLevel={jarFillLevel}
                totalLevels={questions.length}
              />
            </div>

            {/* Question Card */}
            <div className="bg-card/80 backdrop-blur-sm rounded-3xl shadow-cute-lg p-8 border-2 border-love/20">
              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-2">
                  {copy.game.questionCounter(currentQuestion + 1, questions.length)}
                </p>
                <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6 whitespace-pre-line">
                  {question.question}
                </h2>

                <div className="space-y-3">
                  {question.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswer(index)}
                      disabled={selectedAnswer !== null}
                      className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-300 ${
                        selectedAnswer === null
                          ? 'border-love/20 hover:border-love/50 hover:bg-love/5'
                          : selectedAnswer === index
                          ? index === question.correctAnswer
                            ? 'border-love bg-love/20'
                            : 'border-destructive bg-destructive/10'
                          : 'border-muted/20 opacity-50'
                      } ${
                        selectedAnswer !== null
                          ? 'cursor-not-allowed' 
                          : 'cursor-pointer'
                      }`}
                    >
                      <span className="text-foreground">{option}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Feedback */}
              {feedback && (
                <div className="mt-6 p-4 bg-love/10 rounded-2xl border-2 border-love/20 animate-slide-in-up">
                  <p className="text-foreground text-center whitespace-pre-line">{feedback}</p>
                </div>
              )}

              {/* Next Button - Show when answer is selected and not last question */}
              {selectedAnswer !== null && !isLastQuestion && (
                <PrimaryButton
                  onClick={handleNext}
                  variant="primary"
                  className="w-full mt-6"
                >
                  {copy.game.nextButton}
                </PrimaryButton>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Celebration Modal */}
      {showCelebration && <MwahCelebration onClose={() => setShowCelebration(false)} />}
    </div>
  );
}
