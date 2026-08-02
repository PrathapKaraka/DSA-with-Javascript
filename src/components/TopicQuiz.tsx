import React, { useState } from 'react';
import { QuizQuestion } from '@/types/module';
import { CheckCircle2, XCircle, HelpCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TopicQuizProps {
  questions: QuizQuestion[];
}

export const TopicQuiz: React.FC<TopicQuizProps> = ({ questions }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: string]: number }>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  if (!questions || questions.length === 0) return null;

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) score++;
    });
    return score;
  };

  return (
    <div className="my-8 rounded-2xl border border-purple-200/50 dark:border-purple-900/40 bg-gradient-to-br from-purple-50/30 via-background to-blue-50/20 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950 p-6 shadow-xl">
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-purple-200/30 dark:border-purple-900/30">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">Module Quiz & Knowledge Check</h3>
            <p className="text-xs text-muted-foreground">Test your understanding of the concepts covered above</p>
          </div>
        </div>

        {submitted && (
          <div className="px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-600 dark:text-purple-300 font-bold text-sm">
            Score: {calculateScore()} / {questions.length}
          </div>
        )}
      </div>

      <div className="space-y-6">
        {questions.map((q, idx) => {
          const selectedOption = selectedAnswers[q.id];
          const isCorrect = selectedOption === q.correctAnswer;

          return (
            <div
              key={q.id}
              className="p-5 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-200/60 dark:border-slate-800 shadow-sm"
            >
              <h4 className="font-semibold text-foreground text-sm sm:text-base mb-4 flex items-start gap-2">
                <span className="font-mono text-purple-600 dark:text-purple-400 font-bold">Q{idx + 1}.</span>
                <span>{q.question}</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                {q.options.map((opt, optIdx) => {
                  const isThisSelected = selectedOption === optIdx;
                  let btnStyle = 'border-slate-200 dark:border-slate-800 hover:bg-purple-500/5 text-foreground';

                  if (submitted) {
                    if (optIdx === q.correctAnswer) {
                      btnStyle = 'border-emerald-500/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold';
                    } else if (isThisSelected && !isCorrect) {
                      btnStyle = 'border-red-500/60 bg-red-500/10 text-red-700 dark:text-red-300 font-semibold';
                    }
                  } else if (isThisSelected) {
                    btnStyle = 'border-purple-500 bg-purple-500/10 text-purple-600 dark:text-purple-300 font-semibold shadow-sm';
                  }

                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelectOption(q.id, optIdx)}
                      className={`flex items-center justify-between p-3 rounded-lg border text-left text-sm transition-all ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {submitted && optIdx === q.correctAnswer && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 ml-2" />
                      )}
                      {submitted && isThisSelected && !isCorrect && (
                        <XCircle className="w-4 h-4 text-red-500 shrink-0 ml-2" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-3 p-3 rounded-lg bg-purple-500/5 border border-purple-500/10 text-xs text-muted-foreground leading-relaxed">
                  <span className="font-semibold text-purple-600 dark:text-purple-400">Explanation: </span>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex justify-end gap-3">
        {submitted ? (
          <Button onClick={handleReset} variant="outline" className="gap-2">
            <RotateCcw className="w-4 h-4" /> Try Again
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={Object.keys(selectedAnswers).length < questions.length}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold gap-2 shadow-lg shadow-purple-500/20"
          >
            Submit Quiz <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
};
