import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ParadoxCard } from "@/components/ParadoxCard";
import { CategoryIcon } from "@/components/CategoryIcon";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import type { Category, Paradox } from "@shared/schema";

export default function CategoryPage() {
  const { user } = useAuth();
  const [, params] = useRoute("/category/:slug");
  const slug = params?.slug;
  const [filter, setFilter] = useState("all");

  const { data: category, isLoading: categoryLoading } = useQuery<Category>({
    queryKey: ["/api/categories", slug],
    enabled: !!slug,
  });

  const { data: allParadoxes, isLoading: paradoxesLoading } = useQuery<(Paradox & { category: Category })[]>({
    queryKey: ["/api/paradoxes", { categorySlug: slug }],
    enabled: !!slug,
  });

  // Apply client-side filtering
  const paradoxes = allParadoxes ? (() => {
    let filtered = [...allParadoxes];
    
    if (filter === "popular") {
      filtered.sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0));
    } else if (filter === "new") {
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (filter === "intensity") {
      filtered.sort((a, b) => (b.intensity || 0) - (a.intensity || 0));
    }
    
    return filtered;
  })() : [];

  const isLoading = categoryLoading || paradoxesLoading;

  if (categoryLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header user={user} />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Skeleton className="h-48 w-full mb-8" />
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-background">
        <Header user={user} />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">الفئة غير موجودة</h1>
          <p className="text-muted-foreground">عذرًا، لم نتمكن من العثور على هذه الفئة</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} />

      {/* Category Hero */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            {/* Icon */}
            <div className="inline-flex items-center justify-center p-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/30 mb-6 shadow-xl shadow-primary/10">
              <CategoryIcon icon={category.icon || 'self'} className="h-20 w-20 text-primary" />
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              {category.name}
            </h1>

            {/* Description */}
            {category.description && (
              <p className="text-xl text-muted-foreground mb-6 leading-relaxed">
                {category.description}
              </p>
            )}

            {/* Tone */}
            {category.tone && (
              <p className="text-sm text-primary font-semibold">
                النغمة: {category.tone}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                {paradoxes?.length || 0} تناقض
              </h2>
            </div>

            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-full sm:w-48 border-primary/30" data-testid="select-filter">
                <SelectValue placeholder="ترتيب حسب" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">الكل</SelectItem>
                <SelectItem value="popular">الأكثر شهرة</SelectItem>
                <SelectItem value="new">الجديد</SelectItem>
                <SelectItem value="intensity">الكثافة</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Loading State */}
          {paradoxesLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-64 w-full" />
              ))}
            </div>
          )}

          {/* Paradoxes Grid */}
          {!paradoxesLoading && paradoxes && paradoxes.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paradoxes.map((paradox) => (
                <ParadoxCard key={paradox.id} paradox={paradox} />
              ))}
            </div>
          )}

          {/* Empty State */}
          {!paradoxesLoading && (!paradoxes || paradoxes.length === 0) && (
            <div className="text-center py-24">
              <CategoryIcon icon={category.icon || 'self'} className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground text-lg">
                لا توجد تناقضات في هذه الفئة حاليًا
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
