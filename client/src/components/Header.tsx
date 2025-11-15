import { Link, useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, User, LogOut, LayoutDashboard } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface HeaderProps {
  user?: {
    id: string;
    name: string;
    email: string;
  } | null;
  onLogout?: () => void;
}

export function Header({ user: userProp, onLogout }: HeaderProps) {
  const [location, setLocation] = useLocation();
  const { user: authUser } = useAuth();
  const { toast } = useToast();
  const user = userProp || authUser;

  const logoutMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/auth/logout", {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({
        title: "تم تسجيل الخروج",
        description: "نراك قريباً!",
      });
      setLocation("/");
    },
  });

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      logoutMutation.mutate();
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/98 backdrop-blur-md supports-[backdrop-filter]:bg-background/95 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo - على اليمين في RTL */}
          <Link href="/">
            <div className="flex items-center gap-2 hover-elevate px-3 py-2 rounded-md transition-all cursor-pointer" data-testid="link-home">
              <div className="text-2xl font-bold text-primary">Codexx</div>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            <Button variant="ghost" size="sm" className={location === "/about" ? "text-primary" : ""} asChild>
              <Link href="/about">عن المنصة</Link>
            </Button>
            <Button variant="ghost" size="sm" className={location === "/blog" ? "text-primary" : ""} asChild>
              <Link href="/blog">المدونة</Link>
            </Button>
          </nav>

          {/* Search Bar - وسط */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="ابحث عن تناقض..."
                className="w-full pr-10 border-primary/30 focus:border-primary bg-card/50"
                data-testid="input-search"
              />
            </div>
          </div>

          {/* Navigation & Auth - على اليسار في RTL */}
          <div className="flex items-center gap-2">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full" data-testid="button-user-menu">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  <div className="px-2 py-1.5 text-sm">
                    <div className="font-semibold">{user.name}</div>
                    <div className="text-xs text-muted-foreground">{user.email}</div>
                  </div>
                  <DropdownMenuItem onClick={() => setLocation("/dashboard")} data-testid="link-dashboard">
                    <LayoutDashboard className="h-4 w-4" />
                    <span>لوحة التحكم</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout} data-testid="button-logout">
                    <LogOut className="ml-2 h-4 w-4" />
                    <span>تسجيل الخروج</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/auth/login">
                  <Button variant="ghost" data-testid="button-login">
                    تسجيل الدخول
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button variant="default" data-testid="button-register">
                    إنشاء حساب
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-3">
          <div className="relative w-full">
            <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="ابحث عن تناقض..."
              className="w-full pr-10 border-primary/30 focus:border-primary bg-card/50"
              data-testid="input-search-mobile"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
