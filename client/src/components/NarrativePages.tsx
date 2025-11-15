
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, SkipForward } from "lucide-react";

interface NarrativePagesProps {
  narrative: string;
}

export function NarrativePages({ narrative }: NarrativePagesProps) {
  const pages = narrative.split('\n\n').filter(p => p.trim());
  const [currentPage, setCurrentPage] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    setDisplayedText("");
    setIsTyping(true);
    
    const text = pages[currentPage];
    let charIndex = 0;

    const typingInterval = setInterval(() => {
      if (charIndex < text.length) {
        setDisplayedText(text.substring(0, charIndex + 1));
        charIndex++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
      }
    }, 25); // سرعة الكتابة

    return () => clearInterval(typingInterval);
  }, [currentPage, pages]);

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const skipTyping = () => {
    setDisplayedText(pages[currentPage]);
    setIsTyping(false);
  };

  return (
    <div className="relative min-h-[600px] flex flex-col bg-gradient-to-br from-black via-gray-900 to-black">
      {/* تأثير الخلفية */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      {/* محتوى الصفحة */}
      <div 
        className="flex-1 flex items-center justify-center p-12 sm:p-16 cursor-pointer relative z-10"
        onClick={isTyping ? skipTyping : undefined}
      >
        <div className="max-w-3xl w-full">
          <p className="text-white leading-relaxed text-2xl sm:text-3xl text-center font-arabic font-light tracking-wide">
            {displayedText}
            {isTyping && <span className="animate-pulse text-primary">|</span>}
          </p>
          
          {isTyping && (
            <div className="mt-8 text-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={skipTyping}
                className="text-primary/60 hover:text-primary gap-2"
              >
                <SkipForward className="h-4 w-4" />
                تخطي الكتابة
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* شريط التنقل السفلي */}
      <div className="relative z-10 border-t border-primary/20 bg-black/50 backdrop-blur-sm">
        <div className="flex items-center justify-between px-6 sm:px-8 py-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={prevPage}
            disabled={currentPage === 0}
            className="gap-2 text-white hover:text-primary disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
            <span className="hidden sm:inline">السابق</span>
          </Button>

          {/* مؤشرات الصفحات */}
          <div className="flex gap-1.5 overflow-x-auto max-w-xs sm:max-w-md scrollbar-hide">
            {pages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`h-2 rounded-full transition-all flex-shrink-0 ${
                  index === currentPage 
                    ? 'w-8 bg-primary' 
                    : index < currentPage
                    ? 'w-2 bg-primary/50'
                    : 'w-2 bg-primary/20 hover:bg-primary/40'
                }`}
                aria-label={`الصفحة ${index + 1}`}
              />
            ))}
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={nextPage}
            disabled={currentPage === pages.length - 1}
            className="gap-2 text-white hover:text-primary disabled:opacity-30"
          >
            <span className="hidden sm:inline">التالي</span>
            <ChevronLeft className="h-5 w-5" />
          </Button>
        </div>

        {/* عداد الصفحات */}
        <div className="text-center pb-4">
          <span className="text-sm text-primary/60">
            صفحة {currentPage + 1} من {pages.length}
          </span>
        </div>
      </div>

      {/* تأثير الضوء على الحواف */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-primary/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary/10 to-transparent" />
      </div>
    </div>
  );
}
