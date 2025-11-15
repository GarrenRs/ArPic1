import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ParadoxCard } from "@/components/ParadoxCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowDown, Sparkles, TrendingUp, Star } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import type { Paradox, Category } from "@shared/schema";

function PopularSection() {
  const { data: popular, isLoading } = useQuery<(Paradox & { category: Category })[]>({
    queryKey: ["/api/paradoxes/recommendations/popular"],
    queryFn: async () => {
      const res = await fetch("/api/paradoxes/recommendations/popular?limit=6");
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2 flex items-center justify-center gap-2">
              <TrendingUp className="h-8 w-8 text-primary" />
              الأكثر شهرة
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-64 w-full" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!popular || popular.length === 0) return null;

  return (
    <section className="py-16 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2 flex items-center justify-center gap-2">
            <TrendingUp className="h-8 w-8 text-primary" />
            الأكثر شهرة
          </h2>
          <p className="text-muted-foreground">التناقضات الأكثر استكشافًا من المستخدمين</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popular.map((paradox) => (
            <ParadoxCard key={paradox.id} paradox={paradox} />
          ))}
        </div>
      </div>
    </section>
  );
}

function NewestSection() {
  const { data: newest, isLoading } = useQuery<(Paradox & { category: Category })[]>({
    queryKey: ["/api/paradoxes/recommendations/newest"],
    queryFn: async () => {
      const res = await fetch("/api/paradoxes/recommendations/newest?limit=6");
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2 flex items-center justify-center gap-2">
              <Star className="h-8 w-8 text-primary" />
              الأحدث
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-64 w-full" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!newest || newest.length === 0) return null;

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2 flex items-center justify-center gap-2">
            <Star className="h-8 w-8 text-primary" />
            الأحدث
          </h2>
          <p className="text-muted-foreground">آخر التناقضات المضافة للمنصة</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newest.map((paradox) => (
            <ParadoxCard key={paradox.id} paradox={paradox} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { user } = useAuth();
  const { data: paradoxes, isLoading } = useQuery<(Paradox & { category: Category })[]>({
    queryKey: ["/api/paradoxes"],
  });

  const scrollToGrid = () => {
    document.getElementById("paradoxes-grid")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} />

      {/* Hero Section - 100vh */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Content */}
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Golden Frame with Video/Image Placeholder */}
          <div className="mb-12 mx-auto max-w-4xl">
            <div className="relative rounded-lg border-4 border-primary shadow-2xl shadow-primary/20 overflow-hidden aspect-video bg-gradient-to-br from-primary/5 to-background">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <Sparkles className="h-16 w-16 text-primary mx-auto animate-pulse" />
                  <p className="text-muted-foreground">مساحة لفيديو تعريفي أو صورة رئيسية</p>
                </div>
              </div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            اكتشف <span className="text-primary">تناقضاتك النفسية</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            استكشف 90 تناقضًا نفسيًا عميقًا عبر 6 فئات، مع اختبارات تفاعلية وتحليلات شخصية تساعدك على فهم ذاتك بشكل أعمق
          </p>

          {/* CTA Button */}
          <Button 
            size="lg" 
            className="text-lg px-8 py-6 h-auto"
            onClick={scrollToGrid}
            data-testid="button-start-test"
          >
            ابدأ الاختبار الآن
          </Button>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 right-1/2 translate-x-1/2 animate-bounce">
            <Button
              variant="ghost"
              size="icon"
              onClick={scrollToGrid}
              className="rounded-full"
              data-testid="button-scroll-down"
            >
              <ArrowDown className="h-6 w-6 text-primary" />
            </Button>
          </div>
        </div>
      </section>

      {/* Paradoxes Grid Section */}
      <section id="paradoxes-grid" className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              مكتبة التناقضات
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              90 تناقضًا نفسيًا تم تصنيفها بعناية لمساعدتك على اكتشاف أبعاد جديدة من شخصيتك
            </p>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-48 w-full rounded-lg" />
                </div>
              ))}
            </div>
          )}

          {/* Paradoxes Grid */}
          {!isLoading && paradoxes && paradoxes.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {paradoxes.map((paradox) => (
                <ParadoxCard key={paradox.id} paradox={paradox} />
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && (!paradoxes || paradoxes.length === 0) && (
            <div className="text-center py-24">
              <Sparkles className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground text-lg">
                لا توجد تناقضات متاحة حاليًا
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Popular Paradoxes Section */}
      <PopularSection />

      {/* Newest Paradoxes Section */}
      <NewestSection />

      <Footer />
    </div>
  );
}
