import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  LogOut, 
  FileText, 
  FolderTree, 
  Users, 
  BarChart3,
  Plus,
  Eye,
  Edit,
  Trash2,
  TrendingUp,
  Activity
} from "lucide-react";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

export default function AdminDashboard() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();

  const [paradoxDialogOpen, setParadoxDialogOpen] = useState(false);
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [editingParadox, setEditingParadox] = useState<any>(null);
  const [editingCategory, setEditingCategory] = useState<any>(null);

  const { data: admin, isLoading: adminLoading, error } = useQuery<{
    id: string;
    email: string;
    firstName: string | null;
    lastName: string | null;
    profileImageUrl: string | null;
  }>({
    queryKey: ["/api/admin/me"],
    retry: false,
  });

  if (!adminLoading && error) {
    setTimeout(() => {
      setLocation("/admin/login");
    }, 500);
  }

  const { data: stats } = useQuery({
    queryKey: ["/api/admin/stats"],
  });

  const { data: paradoxes } = useQuery({
    queryKey: ["/api/admin/paradoxes"],
  });

  const { data: categories } = useQuery({
    queryKey: ["/api/admin/categories"],
  });

  const { data: users } = useQuery({
    queryKey: ["/api/admin/users"],
  });

  const deleteParadoxMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/paradoxes/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "فشل الحذف");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/paradoxes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({ title: "تم حذف التناقض بنجاح" });
    },
    onError: (error: any) => {
      toast({ 
        title: "خطأ",
        description: error.message || "حدث خطأ أثناء الحذف",
        variant: "destructive"
      });
    },
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "فشل الحذف");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/categories"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({ title: "تم حذف الفئة بنجاح" });
    },
    onError: (error: any) => {
      toast({ 
        title: "خطأ",
        description: error.message || "حدث خطأ أثناء الحذف",
        variant: "destructive"
      });
    },
  });

  const handleLogout = () => {
    window.location.href = "/api/admin/logout";
  };

  const handleDeleteParadox = (id: string) => {
    if (confirm("هل أنت متأكد من حذف هذا التناقض؟")) {
      deleteParadoxMutation.mutate(id);
    }
  };

  const handleDeleteCategory = (id: string) => {
    if (confirm("هل أنت متأكد من حذف هذه الفئة؟")) {
      deleteCategoryMutation.mutate(id);
    }
  };

  const handleEditParadox = (paradox: any) => {
    setEditingParadox(paradox);
    setParadoxDialogOpen(true);
  };

  const handleEditCategory = (category: any) => {
    setEditingCategory(category);
    setCategoryDialogOpen(true);
  };

  if (adminLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  if (!admin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold text-primary">لوحة إدارة Codexx</h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-left">
                <p className="text-sm font-medium text-foreground">
                  {admin.firstName || admin.email}
                </p>
                <p className="text-xs text-muted-foreground">مدير النظام</p>
              </div>
              {admin.profileImageUrl && (
                <img 
                  src={admin.profileImageUrl} 
                  alt="Admin" 
                  className="h-10 w-10 rounded-full border-2 border-primary/30"
                  style={{ objectFit: 'cover' }}
                />
              )}
              <Button variant="ghost" size="icon" onClick={handleLogout} title="تسجيل الخروج">
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" dir="rtl">
          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                إجمالي التناقضات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {stats?.totalParadoxes || 0}
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                الفئات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {stats?.totalCategories || 6}
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                المستخدمون
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {users?.length || 0}
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                الاختبارات المكتملة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {stats?.totalResults || 0}
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="paradoxes" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-4 bg-card/50">
            <TabsTrigger value="paradoxes" className="gap-2">
              <FileText className="h-4 w-4" />
              التناقضات
            </TabsTrigger>
            <TabsTrigger value="categories" className="gap-2">
              <FolderTree className="h-4 w-4" />
              الفئات
            </TabsTrigger>
            <TabsTrigger value="users" className="gap-2">
              <Users className="h-4 w-4" />
              المستخدمون
            </TabsTrigger>
            <TabsTrigger value="analytics" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              التحليلات
            </TabsTrigger>
          </TabsList>

          <TabsContent value="paradoxes" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">إدارة التناقضات</h2>
              <Button 
                className="gap-2"
                onClick={() => {
                  setEditingParadox(null);
                  setParadoxDialogOpen(true);
                }}
              >
                <Plus className="h-4 w-4" />
                إضافة تناقض جديد
              </Button>
            </div>

            <Card className="border-primary/20">
              <CardContent className="p-0">
                <Table dir="rtl">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">العنوان</TableHead>
                      <TableHead className="text-right">الفئة</TableHead>
                      <TableHead className="text-right">الحالة</TableHead>
                      <TableHead className="text-right">المشاهدات</TableHead>
                      <TableHead className="text-right">الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paradoxes && paradoxes.length > 0 ? (
                      paradoxes.map((paradox: any) => (
                        <TableRow key={paradox.id}>
                          <TableCell className="font-medium">{paradox.title}</TableCell>
                          <TableCell>{paradox.category?.name}</TableCell>
                          <TableCell>
                            <Badge variant={paradox.draft ? "secondary" : "default"}>
                              {paradox.draft ? "مسودة" : "منشور"}
                            </Badge>
                          </TableCell>
                          <TableCell>{paradox.viewCount || 0}</TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8"
                                onClick={() => setLocation(`/paradox/${paradox.slug}`)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8"
                                onClick={() => handleEditParadox(paradox)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 text-destructive"
                                onClick={() => handleDeleteParadox(paradox.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                          لا توجد تناقضات متاحة
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">إدارة الفئات</h2>
              <Button 
                className="gap-2"
                onClick={() => {
                  setEditingCategory(null);
                  setCategoryDialogOpen(true);
                }}
              >
                <Plus className="h-4 w-4" />
                إضافة فئة جديدة
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" dir="rtl">
              {categories && categories.map((category: any) => (
                <Card key={category.id} className="border-primary/20">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{category.name}</span>
                      <div className="flex gap-1">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8"
                          onClick={() => handleEditCategory(category)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-destructive"
                          onClick={() => handleDeleteCategory(category.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-2">
                      {category.description || "لا يوجد وصف"}
                    </p>
                    <Badge variant="outline">{category.slug}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">المستخدمون المسجلون</h2>
            <Card className="border-primary/20">
              <CardContent className="p-0">
                <Table dir="rtl">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-right">الاسم</TableHead>
                      <TableHead className="text-right">البريد الإلكتروني</TableHead>
                      <TableHead className="text-right">تاريخ التسجيل</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users && users.length > 0 ? (
                      users.map((user: any) => (
                        <TableRow key={user.id}>
                          <TableCell className="font-medium">{user.name}</TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>
                            {format(new Date(user.createdAt), "PPP", { locale: ar })}
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={3} className="text-center text-muted-foreground py-8">
                          لا يوجد مستخدمون مسجلون بعد
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground">التحليلات والإحصائيات</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    نشاط المنصة
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">التناقضات المنشورة</span>
                    <span className="text-2xl font-bold text-foreground">
                      {paradoxes?.filter((p: any) => !p.draft).length || 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">المسودات</span>
                    <span className="text-2xl font-bold text-muted-foreground">
                      {paradoxes?.filter((p: any) => p.draft).length || 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">إجمالي المشاهدات</span>
                    <span className="text-2xl font-bold text-primary">
                      {paradoxes?.reduce((sum: number, p: any) => sum + (p.viewCount || 0), 0) || 0}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    إحصائيات المحتوى
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">متوسط المشاهدات</span>
                    <span className="text-2xl font-bold text-foreground">
                      {paradoxes && paradoxes.length > 0 
                        ? Math.round(paradoxes.reduce((sum: number, p: any) => sum + (p.viewCount || 0), 0) / paradoxes.length)
                        : 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">عدد الفئات</span>
                    <span className="text-2xl font-bold text-foreground">
                      {categories?.length || 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">المستخدمون النشطون</span>
                    <span className="text-2xl font-bold text-primary">
                      {users?.length || 0}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <ParadoxDialog 
        open={paradoxDialogOpen}
        onOpenChange={setParadoxDialogOpen}
        paradox={editingParadox}
        categories={categories || []}
      />

      <CategoryDialog 
        open={categoryDialogOpen}
        onOpenChange={setCategoryDialogOpen}
        category={editingCategory}
      />
    </div>
  );
}

function ParadoxDialog({ 
  open, 
  onOpenChange, 
  paradox,
  categories 
}: { 
  open: boolean; 
  onOpenChange: (open: boolean) => void;
  paradox: any;
  categories: any[];
}) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    subtitle: "",
    categoryId: "",
    draft: true,
  });

  useEffect(() => {
    if (open) {
      if (paradox) {
        setFormData({
          title: paradox.title || "",
          slug: paradox.slug || "",
          subtitle: paradox.subtitle || "",
          categoryId: paradox.categoryId || "",
          draft: paradox.draft ?? true,
        });
      } else {
        setFormData({
          title: "",
          slug: "",
          subtitle: "",
          categoryId: "",
          draft: true,
        });
      }
    }
  }, [open, paradox]);

  const saveMutation = useMutation({
    mutationFn: async (data: any) => {
      const url = paradox 
        ? `/api/admin/paradoxes/${paradox.id}`
        : "/api/admin/paradoxes";
      const method = paradox ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "فشل الحفظ");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/paradoxes"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({ title: paradox ? "تم تحديث التناقض" : "تم إضافة تناقض جديد" });
      onOpenChange(false);
    },
    onError: (error: any) => {
      toast({ 
        title: "خطأ",
        description: error.message || "حدث خطأ أثناء الحفظ",
        variant: "destructive"
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveMutation.mutate(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{paradox ? "تعديل التناقض" : "إضافة تناقض جديد"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>العنوان</Label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>
          <div>
            <Label>الرابط (slug)</Label>
            <Input
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              required
            />
          </div>
          <div>
            <Label>العنوان الفرعي</Label>
            <Input
              value={formData.subtitle}
              onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
            />
          </div>
          <div>
            <Label>الفئة</Label>
            <select
              className="w-full px-3 py-2 rounded-md border border-input bg-background"
              value={formData.categoryId}
              onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
              required
            >
              <option value="">اختر الفئة</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <Switch
              checked={formData.draft}
              onCheckedChange={(checked) => setFormData({ ...formData, draft: checked })}
            />
            <Label>مسودة</Label>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={saveMutation.isPending}>
              {saveMutation.isPending ? "جاري الحفظ..." : "حفظ"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function CategoryDialog({ 
  open, 
  onOpenChange, 
  category 
}: { 
  open: boolean; 
  onOpenChange: (open: boolean) => void;
  category: any;
}) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
  });

  useEffect(() => {
    if (open) {
      if (category) {
        setFormData({
          name: category.name || "",
          slug: category.slug || "",
          description: category.description || "",
        });
      } else {
        setFormData({
          name: "",
          slug: "",
          description: "",
        });
      }
    }
  }, [open, category]);

  const saveMutation = useMutation({
    mutationFn: async (data: any) => {
      const url = category 
        ? `/api/admin/categories/${category.id}`
        : "/api/admin/categories";
      const method = category ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "فشل الحفظ");
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/categories"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      toast({ title: category ? "تم تحديث الفئة" : "تم إضافة فئة جديدة" });
      onOpenChange(false);
    },
    onError: (error: any) => {
      toast({ 
        title: "خطأ",
        description: error.message || "حدث خطأ أثناء الحفظ",
        variant: "destructive"
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveMutation.mutate(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{category ? "تعديل الفئة" : "إضافة فئة جديدة"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>الاسم</Label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          <div>
            <Label>الرابط (slug)</Label>
            <Input
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              required
            />
          </div>
          <div>
            <Label>الوصف</Label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
            />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={saveMutation.isPending}>
              {saveMutation.isPending ? "جاري الحفظ..." : "حفظ"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}