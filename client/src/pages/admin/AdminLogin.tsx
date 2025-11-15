import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Shield } from "lucide-react";
import { Link } from "wouter";

export default function AdminLogin() {
  const handleAdminLogin = () => {
    // سيتم التوجيه إلى Replit Auth
    window.location.href = "/api/admin/login";
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <Sparkles className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-3xl font-bold text-primary">Codexx</span>
          </Link>
        </div>

        {/* Card */}
        <Card className="p-8 border-2 border-primary/20 shadow-2xl shadow-primary/10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-primary/10 mb-4">
              <Shield className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">دخول المدير</h1>
            <p className="text-muted-foreground">تسجيل الدخول للوحة إدارة المحتوى</p>
          </div>

          <Button
            onClick={handleAdminLogin}
            className="w-full h-12 text-lg"
            data-testid="button-admin-login"
          >
            <Shield className="ml-2 h-5 w-5" />
            تسجيل الدخول عبر Replit Auth
          </Button>

          <div className="mt-6 text-center">
            <p className="text-xs text-muted-foreground">
              دخول المدير محمي بنظام Replit Auth
            </p>
          </div>
        </Card>

        {/* Back to Home */}
        <div className="mt-6 text-center">
          <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-home">
            ← العودة للصفحة الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}
