
import { useQuery } from "@tanstack/react-query";
import { ParadoxCard } from "./ParadoxCard";
import { Skeleton } from "./ui/skeleton";
import type { Paradox, Category } from "@shared/schema";

interface RelatedCardsProps {
  paradoxSlug: string;
  title?: string;
}

export function RelatedCards({ paradoxSlug, title = "تناقضات مرتبطة" }: RelatedCardsProps) {
  const { data: relatedParadoxes, isLoading } = useQuery<(Paradox & { category: Category })[]>({
    queryKey: ["/api/paradoxes", paradoxSlug, "related"],
    queryFn: async () => {
      const res = await fetch(`/api/paradoxes/${paradoxSlug}/related`);
      if (!res.ok) throw new Error("Failed to fetch related paradoxes");
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">{title}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-64 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (!relatedParadoxes || relatedParadoxes.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-foreground text-center">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {relatedParadoxes.map((paradox) => (
          <ParadoxCard key={paradox.id} paradox={paradox} />
        ))}
      </div>
    </div>
  );
}
