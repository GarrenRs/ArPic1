
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { CheckCircle2, XCircle, Award } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { MicroTest } from "@shared/schema";

interface InteractiveTestProps {
  microTest: MicroTest;
  paradoxId: string;
  onComplete?: (result: any) => void;
}

export function InteractiveTest({ microTest, paradoxId, onComplete }: InteractiveTestProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [testResult, setTestResult] = useState<any>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const questions = (microTest.questions as any[]) || [];
  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const submitMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch("/api/micro-tests/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to submit");
      return res.json();
    },
    onSuccess: (data) => {
      setTestResult(data);
      setShowResults(true);
      queryClient.invalidateQueries({ queryKey: ["/api/user/results"] });
      toast({
        title: "تم إرسال الاختبار بنجاح!",
        description: "شاهد نتائجك أدناه",
      });
      if (onComplete) onComplete(data);
    },
  });

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [currentQ.id]: value });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate score and submit
      let score = 0;
      questions.forEach((q: any) => {
        const answer = answers[q.id];
        const correctOption = q.options.find((opt: any) => opt.isCorrect);
        if (answer === correctOption?.id) {
          score += q.points || 1;
        }
      });

      submitMutation.mutate({
        paradoxId,
        microTestId: microTest.id,
        answers,
        score,
        result: { totalQuestions: questions.length, correctAnswers: score },
      });
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  if (showResults && testResult) {
    const percentage = (testResult.score / questions.length) * 100;
    return (
      <Card className="border-primary/20">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <Award className="h-16 w-16 text-primary" />
          </div>
          <CardTitle className="text-2xl">نتائج الاختبار</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-2">
              {percentage.toFixed(0)}%
            </div>
            <p className="text-muted-foreground">
              أجبت على {testResult.score} من {questions.length} أسئلة بشكل صحيح
            </p>
          </div>

          <div className="space-y-4">
            {questions.map((q: any, idx: number) => {
              const userAnswer = answers[q.id];
              const correctOption = q.options.find((opt: any) => opt.isCorrect);
              const isCorrect = userAnswer === correctOption?.id;

              return (
                <div key={q.id} className="p-4 bg-card/50 rounded-lg border border-primary/10">
                  <div className="flex items-start gap-3 mb-2">
                    {isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="font-semibold text-foreground mb-1">
                        {idx + 1}. {q.question}
                      </p>
                      {!isCorrect && (
                        <p className="text-sm text-muted-foreground">
                          الإجابة الصحيحة: {correctOption?.text}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <Button className="w-full" onClick={() => window.location.reload()}>
            إعادة الاختبار
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <div className="flex items-center justify-between mb-4">
          <CardTitle>الاختبار التفاعلي</CardTitle>
          <Badge variant="outline">
            السؤال {currentQuestion + 1} من {questions.length}
          </Badge>
        </div>
        <Progress value={progress} className="h-2" />
      </CardHeader>
      <CardContent className="space-y-6">
        {currentQ && (
          <>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">
                {currentQ.question}
              </h3>

              <RadioGroup
                value={answers[currentQ.id] || ""}
                onValueChange={handleAnswer}
                className="space-y-3"
              >
                {currentQ.options.map((option: any) => (
                  <div
                    key={option.id}
                    className="flex items-center space-x-2 space-x-reverse p-4 rounded-lg border border-primary/10 hover:border-primary/30 transition-colors cursor-pointer"
                  >
                    <RadioGroupItem value={option.id} id={option.id} />
                    <Label htmlFor={option.id} className="flex-1 cursor-pointer">
                      {option.text}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="flex items-center justify-between gap-4">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
              >
                السابق
              </Button>
              <Button
                onClick={handleNext}
                disabled={!answers[currentQ.id]}
                className="flex-1"
              >
                {currentQuestion === questions.length - 1 ? "إنهاء الاختبار" : "التالي"}
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
