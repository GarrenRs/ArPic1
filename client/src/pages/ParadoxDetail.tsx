
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Share2, BookOpen, Music, ExternalLink, CheckCircle2, 
  Calendar, TrendingUp, Target, Play, Lock, Check
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { RelatedCards } from "@/components/RelatedCards";
import { InteractiveTest } from "@/components/InteractiveTest";
import { NarrativePages } from "@/components/NarrativePages";
import type { Paradox, Category, MicroTest, UserProgress } from "@shared/schema";

export default function ParadoxDetail() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, params] = useRoute("/paradox/:slug");
  const slug = params?.slug;

  const { data: paradox, isLoading } = useQuery<Paradox & { category: Category; microTest?: MicroTest }>({
    queryKey: ["/api/paradoxes", slug],
    enabled: !!slug,
  });

  const { data: userProgress } = useQuery<UserProgress>({
    queryKey: ["/api/user/progress", paradox?.id],
    enabled: !!user && !!paradox?.id,
  });

  const [testStep, setTestStep] = useState(0);
  const [selectedPhase, setSelectedPhase] = useState(1);

  const startProgramMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/user/start-program", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paradoxId: paradox?.id }),
      });
      if (!res.ok) throw new Error("Failed to start program");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user/progress", paradox?.id] });
      toast({
        title: "تم بدء البرنامج!",
        description: "مبروك! بدأت رحلتك نحو التحول الإيجابي",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header user={user} />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Skeleton className="h-96 w-full mb-12" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (!paradox) {
    return (
      <div className="min-h-screen bg-background">
        <Header user={user} />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">التناقض غير موجود</h1>
          <p className="text-muted-foreground">عذرًا، لم نتمكن من العثور على هذا التناقض</p>
        </div>
      </div>
    );
  }

  const hasStartedProgram = userProgress && userProgress.startDate;
  const currentDay = userProgress?.currentDay || 1;
  const currentPhase = userProgress?.currentPhase || 1;
  const completedDays = (userProgress?.completedDays as any) || {};
  const totalCompleted = Object.keys(completedDays).length;
  const progressPercent = (totalCompleted / 90) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} />

      <article className="pb-24">
        {/* 1. Hero Section */}
        <section className="relative py-24 overflow-hidden bg-black">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-background" />
          
          <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              {/* Category Badge */}
              {paradox.category && (
                <Badge variant="outline" className="mb-6 border-primary/30 text-primary">
                  {paradox.category.name}
                </Badge>
              )}

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                {paradox.title}
              </h1>

              {/* Subtitle */}
              {paradox.subtitle && (
                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                  {paradox.subtitle}
                </p>
              )}

              {/* عرض السرد على شكل صفحات نصية متسلسلة */}
              <div className="mb-8 rounded-lg border-4 border-primary shadow-2xl shadow-primary/30 overflow-hidden bg-gradient-to-br from-primary/10 to-black">
                {paradox.narrative ? (
                  <NarrativePages narrative={paradox.narrative} />
                ) : (
                  <div className="text-center py-24">
                    <p className="text-gray-400 text-lg">النص السردي سيتم إضافته قريبًا...</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                {!hasStartedProgram ? (
                  <Button 
                    size="lg" 
                    className="bg-primary hover:bg-primary/90"
                    onClick={() => startProgramMutation.mutate()}
                    disabled={!user || startProgramMutation.isPending}
                  >
                    <Play className="ml-2 h-5 w-5" />
                    ابدأ البرنامج (90 يوم)
                  </Button>
                ) : (
                  <Button size="lg" variant="outline" className="border-primary text-primary">
                    <TrendingUp className="ml-2 h-5 w-5" />
                    اليوم {currentDay} من 90
                  </Button>
                )}
                <Button variant="outline" size="lg">
                  <Share2 className="ml-2 h-4 w-4" />
                  مشاركة
                </Button>
                {paradox.microTest && (
                  <Button variant="outline" size="lg">
                    اختبار سريع
                  </Button>
                )}
              </div>

              {/* Progress Bar للمشاركين */}
              {hasStartedProgram && (
                <div className="mt-8 p-6 bg-card/50 backdrop-blur-sm rounded-lg border border-primary/20">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-muted-foreground">تقدمك في البرنامج</span>
                    <span className="text-sm font-semibold text-primary">
                      {totalCompleted} / 90 يوم
                    </span>
                  </div>
                  <Progress value={progressPercent} className="h-2" />
                  <div className="flex items-center gap-4 mt-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">
                        المرحلة {currentPhase} من 3
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">
                        {userProgress?.streakDays || 0} يوم متتالي
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 2. Narrative Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto prose prose-invert prose-lg">
              <h2 className="text-3xl font-bold text-foreground mb-8">السرد التأملي</h2>
              <div 
                className="text-foreground leading-relaxed whitespace-pre-wrap"
                style={{ lineHeight: '1.8' }}
              >
                {paradox.narrative || "النص الروائي سيتم إضافته قريبًا"}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Psych Breakdown Section */}
        {paradox.psychBreakdown && (
          <section className="py-16 bg-card/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
                  التحليل النفسي المعمق
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {paradox.psychBreakdown.origins && (
                    <Card className="p-6 border-primary/20">
                      <h3 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
                        <span className="text-2xl">🌱</span>
                        الجذور
                      </h3>
                      <ol className="space-y-2 list-decimal list-inside">
                        {paradox.psychBreakdown.origins.map((item, i) => (
                          <li key={i} className="text-foreground leading-relaxed">{item}</li>
                        ))}
                      </ol>
                    </Card>
                  )}

                  {paradox.psychBreakdown.triggers && (
                    <Card className="p-6 border-primary/20">
                      <h3 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
                        <span className="text-2xl">⚡</span>
                        المحفزات
                      </h3>
                      <ol className="space-y-2 list-decimal list-inside">
                        {paradox.psychBreakdown.triggers.map((item, i) => (
                          <li key={i} className="text-foreground leading-relaxed">{item}</li>
                        ))}
                      </ol>
                    </Card>
                  )}

                  {paradox.psychBreakdown.behaviors && (
                    <Card className="p-6 border-primary/20">
                      <h3 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
                        <span className="text-2xl">🎭</span>
                        السلوكيات
                      </h3>
                      <ol className="space-y-2 list-decimal list-inside">
                        {paradox.psychBreakdown.behaviors.map((item, i) => (
                          <li key={i} className="text-foreground leading-relaxed">{item}</li>
                        ))}
                      </ol>
                    </Card>
                  )}

                  {paradox.psychBreakdown.cognitivePatterns && (
                    <Card className="p-6 border-primary/20">
                      <h3 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
                        <span className="text-2xl">🧠</span>
                        الأنماط المعرفية
                      </h3>
                      <ol className="space-y-2 list-decimal list-inside">
                        {paradox.psychBreakdown.cognitivePatterns.map((item, i) => (
                          <li key={i} className="text-foreground leading-relaxed">{item}</li>
                        ))}
                      </ol>
                    </Card>
                  )}

                  {paradox.psychBreakdown.emotionalSignatures && (
                    <Card className="p-6 border-primary/20">
                      <h3 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
                        <span className="text-2xl">💫</span>
                        البصمات العاطفية
                      </h3>
                      <ol className="space-y-2 list-decimal list-inside">
                        {paradox.psychBreakdown.emotionalSignatures.map((item, i) => (
                          <li key={i} className="text-foreground leading-relaxed">{item}</li>
                        ))}
                      </ol>
                    </Card>
                  )}

                  {paradox.psychBreakdown.defenseMechanisms && (
                    <Card className="p-6 border-primary/20">
                      <h3 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
                        <span className="text-2xl">🛡️</span>
                        آليات الدفاع
                      </h3>
                      <ol className="space-y-2 list-decimal list-inside">
                        {paradox.psychBreakdown.defenseMechanisms.map((item, i) => (
                          <li key={i} className="text-foreground leading-relaxed">{item}</li>
                        ))}
                      </ol>
                    </Card>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 4. Transformation Program - 90 Days */}
        {paradox.transformationProgram && (
          <section className="py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground mb-4 text-center">
                  برنامج التحول - 90 يومًا
                </h2>
                <p className="text-center text-muted-foreground mb-12">
                  رحلة منظمة لإعادة بناء الذات عبر ثلاث مراحل متكاملة
                </p>

                <Tabs value={`phase${selectedPhase}`} onValueChange={(v) => setSelectedPhase(parseInt(v.replace('phase', '')))}>
                  <TabsList className="grid w-full grid-cols-3 mb-8">
                    <TabsTrigger value="phase1" className="gap-2">
                      <span className="font-bold">المرحلة 1</span>
                      <Badge variant="outline" className="text-xs">أيام 1-30</Badge>
                    </TabsTrigger>
                    <TabsTrigger value="phase2" className="gap-2">
                      <span className="font-bold">المرحلة 2</span>
                      <Badge variant="outline" className="text-xs">أيام 31-60</Badge>
                    </TabsTrigger>
                    <TabsTrigger value="phase3" className="gap-2">
                      <span className="font-bold">المرحلة 3</span>
                      <Badge variant="outline" className="text-xs">أيام 61-90</Badge>
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="phase1" className="space-y-6">
                    <Card className="p-6 border-primary/20 bg-gradient-to-br from-primary/5 to-background">
                      <h3 className="text-2xl font-bold text-primary mb-3">الوعي والتفكيك</h3>
                      <p className="text-muted-foreground mb-6">
                        في هذه المرحلة، سنبدأ برحلة الوعي الذاتي وفهم جذور التناقض داخلك
                      </p>

                      <Accordion type="single" collapsible className="w-full">
                        {paradox.transformationProgram.phase1?.dailyExercises?.map((exercise, i) => {
                          const isCompleted = completedDays[exercise.day];
                          const isLocked = !hasStartedProgram || currentDay < exercise.day;
                          
                          return (
                            <AccordionItem key={i} value={`day-${exercise.day}`}>
                              <AccordionTrigger className="hover:no-underline">
                                <div className="flex items-center gap-3 text-right w-full">
                                  {isCompleted ? (
                                    <Check className="h-5 w-5 text-green-500" />
                                  ) : isLocked ? (
                                    <Lock className="h-5 w-5 text-muted-foreground" />
                                  ) : (
                                    <Target className="h-5 w-5 text-primary" />
                                  )}
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                      <span className="font-semibold">اليوم {exercise.day}</span>
                                      <span>-</span>
                                      <span>{exercise.title}</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{exercise.duration}</p>
                                  </div>
                                </div>
                              </AccordionTrigger>
                              <AccordionContent>
                                <div className="pt-4 space-y-4">
                                  <p className="text-foreground leading-relaxed">{exercise.description}</p>
                                  
                                  {exercise.checkpoints && (
                                    <div className="space-y-2">
                                      <h4 className="font-semibold text-sm text-primary">نقاط التحقق:</h4>
                                      <ul className="space-y-2">
                                        {exercise.checkpoints.map((checkpoint, j) => (
                                          <li key={j} className="flex items-start gap-2 text-sm">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            <span>{checkpoint}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}

                                  {!isLocked && !isCompleted && (
                                    <Button className="w-full" disabled={!user}>
                                      <Check className="ml-2 h-4 w-4" />
                                      أكملت هذا التمرين
                                    </Button>
                                  )}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          );
                        })}
                      </Accordion>

                      {paradox.transformationProgram.phase1?.weeklyReflections && (
                        <div className="mt-8">
                          <h4 className="text-lg font-semibold text-foreground mb-4">التأملات الأسبوعية</h4>
                          <div className="space-y-4">
                            {paradox.transformationProgram.phase1.weeklyReflections.map((reflection, i) => (
                              <Card key={i} className="p-4 border-primary/10">
                                <h5 className="font-semibold text-primary mb-2">الأسبوع {reflection.week}</h5>
                                <p className="text-sm text-muted-foreground mb-3">{reflection.guidance}</p>
                                <ul className="space-y-1 text-sm">
                                  {reflection.questions.map((q, j) => (
                                    <li key={j} className="text-foreground">• {q}</li>
                                  ))}
                                </ul>
                              </Card>
                            ))}
                          </div>
                        </div>
                      )}
                    </Card>
                  </TabsContent>

                  <TabsContent value="phase2" className="space-y-6">
                    <Card className="p-6 border-primary/20 bg-gradient-to-br from-primary/5 to-background">
                      <h3 className="text-2xl font-bold text-primary mb-3">إعادة البناء</h3>
                      <p className="text-muted-foreground mb-6">
                        الآن بعد أن فككنا الأنماط القديمة، حان وقت بناء ذات جديدة
                      </p>
                      {/* نفس التركيب للمرحلة 2 */}
                    </Card>
                  </TabsContent>

                  <TabsContent value="phase3" className="space-y-6">
                    <Card className="p-6 border-primary/20 bg-gradient-to-br from-primary/5 to-background">
                      <h3 className="text-2xl font-bold text-primary mb-3">التثبيت والنمو</h3>
                      <p className="text-muted-foreground mb-6">
                        المرحلة الأخيرة - تثبيت التحول واستمرارية النمو
                      </p>
                      {/* نفس التركيب للمرحلة 3 */}
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </section>
        )}

        {/* 5. Micro Test */}
        {paradox.microTest && (
          <section className="py-16 bg-card/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
                  الاختبار التفاعلي
                </h2>
                <InteractiveTest 
                  microTest={paradox.microTest} 
                  paradoxId={paradox.id}
                />
              </div>
            </div>
          </section>
        )}

        {/* 6. Resources */}
        {paradox.resources && paradox.resources.length > 0 && (
          <section className="py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
                  الموارد والمراجع
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {paradox.resources.map((resource, i) => (
                    <Card key={i} className="p-6 hover-elevate hover:border-primary/40 transition-all">
                      <div className="flex items-start gap-3">
                        {resource.type === 'book' && <BookOpen className="h-5 w-5 text-primary flex-shrink-0" />}
                        {resource.type === 'audio' && <Music className="h-5 w-5 text-primary flex-shrink-0" />}
                        
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-foreground mb-1 truncate">{resource.title}</h4>
                          {resource.note && (
                            <p className="text-xs text-muted-foreground mb-2">{resource.note}</p>
                          )}
                          {resource.recommendedDay && (
                            <Badge variant="outline" className="text-xs mb-2">
                              اليوم {resource.recommendedDay}
                            </Badge>
                          )}
                          <a 
                            href={resource.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-xs text-primary hover:underline flex items-center gap-1"
                          >
                            <span>عرض</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 7. Related Paradoxes */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <RelatedCards paradoxSlug={slug!} />
          </div>
        </section>
      </article>

      <Footer />
    </div>
  );
}
