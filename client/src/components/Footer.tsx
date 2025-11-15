import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-primary/20 bg-card/30 mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="text-2xl font-bold text-primary mb-3">Codexx</div>
            <p className="text-muted-foreground max-w-md leading-relaxed">
              منصة عربية فريدة لاستكشاف التناقضات النفسية الداخلية مع اختبارات تفاعلية وتحليلات معمقة تساعدك على فهم نفسك بشكل أعمق.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-about">
                  عن المشروع
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-categories">
                  الفئات
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-blog">
                  المدونة
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h3 className="font-semibold text-foreground mb-3">الدعم والمساعدة</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-privacy">
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-terms">
                  شروط الاستخدام
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="text-muted-foreground hover:text-primary transition-colors">
                  سياسة ملفات تعريف الارتباط
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-contact">
                  تواصل معنا
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors">
                  الأسئلة الشائعة
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary/10 mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>© 2025 Codexx. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
