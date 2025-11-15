import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Calendar, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "فهم التناقض: لماذا نحن أكثر تعقيدًا مما نظن",
    excerpt: "نستكشف في هذا المقال الطبيعة المعقدة للتناقضات النفسية وكيف تشكل جزءًا أساسيًا من الطبيعة البشرية...",
    category: "علم النفس",
    date: "2025-11-10",
    readTime: "8 دقائق"
  },
  {
    id: "2",
    title: "التناقضات في الحب: بين الخوف والرغبة",
    excerpt: "كيف تؤثر التناقضات النفسية على علاقاتنا العاطفية ولماذا نجد أنفسنا أحيانًا نبتعد عمن نحب؟",
    category: "العلاقات",
    date: "2025-11-08",
    readTime: "10 دقائق"
  },
  {
    id: "3",
    title: "الوعي الذاتي: أول خطوة نحو التحرر",
    excerpt: "رحلة استكشاف كيف يساعدنا الوعي بتناقضاتنا الداخلية على تحقيق نمو شخصي حقيقي ومستدام...",
    category: "التطوير الذاتي",
    date: "2025-11-05",
    readTime: "7 دقائق"
  },
  {
    id: "4",
    title: "التناقضات الوجودية: البحث عن المعنى",
    excerpt: "نظرة عميقة في التناقضات التي نواجهها في بحثنا عن معنى الحياة والهدف من وجودنا...",
    category: "الفلسفة",
    date: "2025-11-02",
    readTime: "12 دقيقة"
  }
];

export default function Blog() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-4 border-primary mb-6">
              <BookOpen className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
              المدونة <span className="text-primary">التحليلية</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              مقالات معمقة حول علم النفس، التناقضات الداخلية، والنمو الشخصي
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {blogPosts.map((post) => (
              <Card 
                key={post.id} 
                className="border-primary/20 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <Badge variant="outline" className="border-primary/50 text-primary">
                      {post.category}
                    </Badge>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground flex-row-reverse">
                      <span>{post.readTime}</span>
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-medium",
                        {
                          "bg-primary/20 text-primary": post.category === "علم النفس",
                          "bg-chart-2/20 text-chart-2": post.category === "العلاقات",
                          "bg-chart-3/20 text-chart-3": post.category === "التطوير الذاتي",
                          "bg-chart-4/20 text-chart-4": post.category === "الفلسفة",
                        })}
                      >
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl hover:text-primary transition-colors cursor-pointer">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                  <Button variant="ghost" className="gap-2 text-primary hover:text-primary hover:bg-primary/10">
                    اقرأ المزيد
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-card border border-primary/20 rounded-lg p-12">
              <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-3">
                المزيد قريبًا
              </h3>
              <p className="text-muted-foreground max-w-lg mx-auto">
                نعمل على إضافة المزيد من المقالات التحليلية العميقة. تابع المنصة لتكون أول من يطلع على المحتوى الجديد.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}