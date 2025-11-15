import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Brain, Heart, Users, Target } from "lucide-react";

export default function About() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-4 border-primary mb-6">
              <Sparkles className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              عن منصة <span className="text-primary">Codexx</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              رحلة نحو فهم أعمق للذات من خلال استكشاف التناقضات النفسية
            </p>
          </div>

          <div className="prose prose-invert max-w-none mb-16">
            <div className="bg-card border border-primary/20 rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">ما هي Codexx؟</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Codexx هي منصة عربية فريدة مصممة لمساعدتك على اكتشاف وفهم التناقضات النفسية الداخلية التي تشكل شخصيتك وسلوكياتك. من خلال مكتبة شاملة تضم 90 تناقضًا نفسيًا موزعة على 6 فئات رئيسية، نقدم لك رحلة تفاعلية نحو الوعي الذاتي.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                كل تناقض مصحوب باختبارات تفاعلية، تحليلات نفسية عميقة، وخطط تحول عملية تساعدك على النمو الشخصي والتطور المستمر.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Brain className="h-6 w-6 text-primary" />
                    <span>الفئات الست</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• الذات (Self)</li>
                    <li>• الحب (Love)</li>
                    <li>• المجتمع (Society)</li>
                    <li>• العمل (Work)</li>
                    <li>• الوجود (Existential)</li>
                    <li>• الروحانية (Spiritual)</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Target className="h-6 w-6 text-primary" />
                    <span>المميزات الرئيسية</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• 90 تناقضًا نفسيًا معمقًا</li>
                    <li>• اختبارات تفاعلية مخصصة</li>
                    <li>• خطط تحول عملية</li>
                    <li>• تحليلات نفسية شاملة</li>
                    <li>• موارد تعليمية منتقاة</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Heart className="h-6 w-6 text-primary" />
                    <span>رؤيتنا</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    نؤمن بأن فهم التناقضات الداخلية هو المفتاح الأول نحو النمو الشخصي الحقيقي والتحرر من الأنماط السلبية المتكررة.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Users className="h-6 w-6 text-primary" />
                    <span>لمن هذه المنصة؟</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    لكل من يسعى لفهم نفسه بشكل أعمق، سواء كنت مهتمًا بعلم النفس، تبحث عن النمو الشخصي، أو ترغب في استكشاف جوانب جديدة من شخصيتك.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-background border border-primary/30 rounded-lg p-8 text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                ابدأ رحلتك الآن
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                انضم إلى آلاف المستخدمين الذين يستكشفون تناقضاتهم النفسية ويحققون نموًا شخصيًا حقيقيًا
              </p>
              <a 
                href="/"
                className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
              >
                استكشف المنصة
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
