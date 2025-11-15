import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Trophy, Target, CheckCircle2, TrendingUp } from "lucide-react";
import type { User, UserProgress, Paradox } from "@shared/schema";

export default function Dashboard() {
  const { data: user } = useQuery<User>({
    queryKey: ["/api/auth/user"],
  });

  const { data: progress, isLoading } = useQuery<(UserProgress & { paradox: Paradox })[]>({
    queryKey: ["/api/user/progress"],
  });

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-2">
            مرحباً، {user.name}
          </h1>
          <p className="text-muted-foreground text-lg">
            تابع رحلتك في استكشاف تناقضاتك النفسية
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 border-primary/20">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">التناقضات المكتشفة</p>
                <p className="text-2xl font-bold text-foreground">{progress?.length || 0}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-primary/20">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">التمارين المكتملة</p>
                <p className="text-2xl font-bold text-foreground">
                  {progress?.reduce((sum, p) => {
                    const tasks = p.completedTasks as any;
                    return sum + (tasks?.daily ? 1 : 0) + (tasks?.weekly ? 1 : 0) + (tasks?.monthly ? 1 : 0);
                  }, 0) || 0}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-primary/20">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Trophy className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">النقاط المكتسبة</p>
                <p className="text-2xl font-bold text-foreground">
                  {progress?.reduce((sum, p) => sum + (p.points || 0), 0) || 0}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-primary/20">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">التقدم الإجمالي</p>
                <p className="text-2xl font-bold text-foreground">
                  {progress?.length ? Math.round((progress.length / 90) * 100) : 0}%
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Progress Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">تقدمك في التناقضات</h2>

          {isLoading && (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-32 w-full" />
              ))}
            </div>
          )}

          {!isLoading && progress && progress.length > 0 && (
            <div className="space-y-4">
              {progress.map((item) => {
                const tasks = item.completedTasks as any;
                const totalTasks = 3;
                const completedCount = (tasks?.daily ? 1 : 0) + (tasks?.weekly ? 1 : 0) + (tasks?.monthly ? 1 : 0);
                const progressPercent = (completedCount / totalTasks) * 100;

                return (
                  <Card key={item.id} className="p-6 border-primary/20 hover:border-primary/40 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground mb-1">
                          {item.paradox.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {item.paradox.subtitle}
                        </p>
                      </div>
                      <Badge variant="outline" className="border-primary/30 text-primary">
                        {item.points || 0} نقطة
                      </Badge>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-muted-foreground">التقدم</span>
                          <span className="text-sm font-semibold text-foreground">
                            {completedCount} / {totalTasks}
                          </span>
                        </div>
                        <Progress value={progressPercent} className="h-2" />
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <Badge variant={tasks?.daily ? "default" : "outline"} className="text-xs">
                          {tasks?.daily ? "✓" : "○"} تمرين يومي
                        </Badge>
                        <Badge variant={tasks?.weekly ? "default" : "outline"} className="text-xs">
                          {tasks?.weekly ? "✓" : "○"} عادة أسبوعية
                        </Badge>
                        <Badge variant={tasks?.monthly ? "default" : "outline"} className="text-xs">
                          {tasks?.monthly ? "✓" : "○"} إجراء شهري
                        </Badge>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}

          {!isLoading && (!progress || progress.length === 0) && (
            <Card className="p-12 text-center border-primary/20">
              <Target className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                لم تبدأ بعد
              </h3>
              <p className="text-muted-foreground mb-6">
                ابدأ باستكشاف التناقضات وإجراء الاختبارات لتتبع تقدمك
              </p>
            </Card>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
