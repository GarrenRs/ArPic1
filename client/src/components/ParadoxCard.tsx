
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import { CategoryIcon } from "@/components/CategoryIcon";
import type { Paradox, Category } from "@shared/schema";

interface ParadoxCardProps {
  paradox: Paradox & { category?: Category };
}

export function ParadoxCard({ paradox }: ParadoxCardProps) {
  return (
    <Link href={`/paradox/${paradox.slug}`}>
      <Card className="group overflow-hidden border-primary/20 hover:border-primary/40 transition-all hover:-translate-y-1 hover-elevate cursor-pointer" data-testid={`card-paradox-${paradox.id}`}>
        <div className="relative h-48 bg-gradient-to-br from-primary/5 to-primary/10 overflow-hidden flex items-center justify-center">
          {/* الأيقونة الكبيرة */}
          <CategoryIcon 
            icon={paradox.heroAssetUrl || 'brain'} 
            className="h-24 w-24 text-primary/30 group-hover:text-primary/50 group-hover:scale-110 transition-all duration-300"
          />
          
          {/* Category Badge */}
          {paradox.category && (
            <div className="absolute top-3 right-3">
              <Badge variant="secondary" className="text-xs backdrop-blur-sm bg-background/80 border-primary/30 text-primary flex items-center gap-1">
                <CategoryIcon icon={paradox.category.icon || 'brain'} className="h-3 w-3" />
                {paradox.category.name}
              </Badge>
            </div>
          )}
        </div>

        <div className="p-6">
          {/* Title */}
          <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {paradox.title}
          </h3>

          {/* Subtitle/Description */}
          {paradox.subtitle && (
            <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
              {paradox.subtitle}
            </p>
          )}

          {/* Action Button */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-primary/10">
            <div className="flex items-center gap-2 text-primary">
              <span>اكتشف التناقض</span>
              <ArrowLeft className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
            
            {paradox.intensity && (
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 w-4 rounded-full transition-all ${
                      i < (paradox.intensity || 0) ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
