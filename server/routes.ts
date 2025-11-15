import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { registerSchema, loginSchema } from "@shared/schema";
import bcrypt from "bcrypt";
import { setupAuth, isAdminAuthenticated } from "./replitAuth";
import session from "express-session";

// Session middleware to get user from session
declare module "express-session" {
  interface SessionData {
    userId?: string;
    adminId?: string;
  }
}

// Middleware to require auth
function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
}

// Middleware to require admin
function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!req.session.adminId) {
    return res.status(401).json({ message: "Admin access required" });
  }
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // ============= Admin Auth Setup (Replit Auth) =============
  await setupAuth(app);
  
  // ============= Custom Session for Regular Users =============
  // We use a separate session system for regular users (not Replit Auth)
  app.use("/api/auth", session({
    secret: process.env.SESSION_SECRET || "codexx-user-session-secret",
    name: "user.sid",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    },
  }));
  
  // ============= Auth Routes (Users) =============
  
  // Register new user
  app.post("/api/auth/register", async (req, res) => {
    try {
      const result = registerSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ 
          message: "بيانات غير صحيحة",
          errors: result.error.errors 
        });
      }

      const { email, password, name } = result.data;

      // Check if user exists
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "البريد الإلكتروني مستخدم بالفعل" });
      }

      // Hash password
      const passwordHash = await bcrypt.hash(password, 10);

      // Create user
      const user = await storage.createUser({
        email,
        passwordHash,
        name,
      });

      res.json({ 
        message: "تم إنشاء الحساب بنجاح",
        user: { id: user.id, email: user.email, name: user.name } 
      });
    } catch (error: any) {
      console.error("Register error:", error);
      res.status(500).json({ message: "حدث خطأ أثناء التسجيل" });
    }
  });

  // Login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const result = loginSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ 
          message: "بيانات غير صحيحة",
          errors: result.error.errors 
        });
      }

      const { email, password } = result.data;

      // Find user
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "البريد الإلكتروني أو كلمة المرور غير صحيحة" });
      }

      // Verify password
      const validPassword = await bcrypt.compare(password, user.passwordHash);
      if (!validPassword) {
        return res.status(401).json({ message: "البريد الإلكتروني أو كلمة المرور غير صحيحة" });
      }

      // Set session
      req.session.userId = user.id;

      res.json({ 
        message: "تم تسجيل الدخول بنجاح",
        user: { id: user.id, email: user.email, name: user.name } 
      });
    } catch (error: any) {
      console.error("Login error:", error);
      res.status(500).json({ message: "حدث خطأ أثناء تسجيل الدخول" });
    }
  });

  // Get current user
  app.get("/api/auth/user", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const user = await storage.getUserById(req.session.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json({ id: user.id, email: user.email, name: user.name });
    } catch (error: any) {
      console.error("Get user error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Logout
  app.post("/api/auth/logout", async (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "خطأ في تسجيل الخروج" });
      }
      res.json({ message: "تم تسجيل الخروج بنجاح" });
    });
  });

  // ============= Categories =============
  
  // Get all categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getAllCategories();
      res.json(categories);
    } catch (error: any) {
      console.error("Get categories error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Get category by slug
  app.get("/api/categories/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const category = await storage.getCategoryBySlug(slug);
      
      if (!category) {
        return res.status(404).json({ message: "الفئة غير موجودة" });
      }

      res.json(category);
    } catch (error: any) {
      console.error("Get category error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // ============= Paradoxes =============
  
  // Get all paradoxes (with optional filters)
  app.get("/api/paradoxes", async (req, res) => {
    try {
      const { categorySlug, filter, search } = req.query;
      
      const paradoxes = await storage.getAllParadoxes({
        categorySlug: categorySlug as string | undefined,
        filter: filter as string | undefined,
        search: search as string | undefined,
      });

      res.json(paradoxes);
    } catch (error: any) {
      console.error("Get paradoxes error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Get paradox by slug
  app.get("/api/paradoxes/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const paradox = await storage.getParadoxBySlug(slug);
      
      if (!paradox) {
        return res.status(404).json({ message: "التناقض غير موجود" });
      }

      // Get micro test if available
      const microTest = await storage.getMicroTestByParadoxId(paradox.id);

      res.json({ ...paradox, microTest });
    } catch (error: any) {
      console.error("Get paradox error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Increment paradox view count
  app.post("/api/paradoxes/:slug/increment-view", async (req, res) => {
    try {
      const { slug } = req.params;
      const paradox = await storage.getParadoxBySlug(slug);
      
      if (!paradox) {
        return res.status(404).json({ message: "التناقض غير موجود" });
      }

      await storage.incrementViewCount(paradox.id);
      res.json({ message: "تم تحديث عدد المشاهدات" });
    } catch (error: any) {
      console.error("Increment view error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Get related paradoxes
  app.get("/api/paradoxes/:slug/related", async (req, res) => {
    try {
      const { slug } = req.params;
      const paradox = await storage.getParadoxBySlug(slug);
      
      if (!paradox) {
        return res.status(404).json({ message: "التناقض غير موجود" });
      }

      const related = await storage.getRelatedParadoxes(paradox.id);
      res.json(related);
    } catch (error: any) {
      console.error("Get related paradoxes error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Get popular paradoxes
  app.get("/api/paradoxes/recommendations/popular", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const popular = await storage.getPopularParadoxes(limit);
      res.json(popular);
    } catch (error: any) {
      console.error("Get popular paradoxes error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Get newest paradoxes
  app.get("/api/paradoxes/recommendations/newest", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const newest = await storage.getNewestParadoxes(limit);
      res.json(newest);
    } catch (error: any) {
      console.error("Get newest paradoxes error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // ============= User Results =============
  
  // Submit test result
  app.post("/api/results", requireAuth, async (req, res) => {
    try {
      const { paradoxId, microTestId, answers, score, result } = req.body;
      
      if (!paradoxId || !microTestId || !answers || score === undefined) {
        return res.status(400).json({ message: "بيانات ناقصة" });
      }

      const userResult = await storage.createUserResult({
        userId: req.session.userId!,
        paradoxId,
        microTestId,
        answers,
        score,
        result,
      });

      res.json(userResult);
    } catch (error: any) {
      console.error("Submit result error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Submit micro test result (alternative endpoint)
  app.post("/api/micro-tests/submit", requireAuth, async (req, res) => {
    try {
      const { paradoxId, microTestId, answers, score, result } = req.body;
      
      if (!paradoxId || !microTestId || !answers || score === undefined) {
        return res.status(400).json({ message: "بيانات ناقصة" });
      }

      const userResult = await storage.createUserResult({
        userId: req.session.userId!,
        paradoxId,
        microTestId,
        answers,
        score,
        result,
      });

      res.json(userResult);
    } catch (error: any) {
      console.error("Submit micro test error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Start 90-day transformation program
  app.post("/api/user/start-program", requireAuth, async (req, res) => {
    try {
      const { paradoxId } = req.body;
      
      if (!paradoxId) {
        return res.status(400).json({ message: "معرّف التناقض مطلوب" });
      }

      // Check if user already started this program
      const existing = await storage.getUserProgressByParadox(req.session.userId!, paradoxId);
      
      if (existing && existing.startDate) {
        return res.status(400).json({ message: "لقد بدأت هذا البرنامج مسبقًا" });
      }

      // Create or update progress
      const progress = await storage.createUserProgress({
        userId: req.session.userId!,
        paradoxId,
        startDate: new Date(),
        currentDay: 1,
        currentPhase: 1,
        completedDays: {},
        weeklyReflections: {},
        personalAnalysis: {},
        points: 0,
        streakDays: 0,
      });

      res.json(progress);
    } catch (error: any) {
      console.error("Start program error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Get user results
  app.get("/api/user/results", requireAuth, async (req, res) => {
    try {
      const results = await storage.getUserResults(req.session.userId!);
      res.json(results);
    } catch (error: any) {
      console.error("Get results error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // ============= User Progress =============
  
  // Get user progress
  app.get("/api/user/progress", requireAuth, async (req, res) => {
    try {
      const progress = await storage.getUserProgress(req.session.userId!);
      res.json(progress);
    } catch (error: any) {
      console.error("Get progress error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Update user progress
  app.post("/api/user/progress", requireAuth, async (req, res) => {
    try {
      const { paradoxId, completedTasks, points } = req.body;
      
      if (!paradoxId) {
        return res.status(400).json({ message: "بيانات ناقصة" });
      }

      const progress = await storage.upsertUserProgress({
        userId: req.session.userId!,
        paradoxId,
        completedTasks: completedTasks || { daily: false, weekly: false, monthly: false },
        points: points || 0,
      });

      res.json(progress);
    } catch (error: any) {
      console.error("Update progress error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // ============= Admin Routes (Protected with Replit Auth) =============
  
  // Get admin info from Replit Auth session
  app.get("/api/admin/me", isAdminAuthenticated, async (req: any, res) => {
    try {
      const adminId = req.user?.claims?.sub;
      if (!adminId) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      
      const admin = await storage.getAdmin(adminId);
      if (!admin) {
        return res.status(404).json({ message: "Admin not found" });
      }
      
      res.json(admin);
    } catch (error: any) {
      console.error("Get admin error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Get admin stats
  app.get("/api/admin/stats", isAdminAuthenticated, async (req, res) => {
    try {
      const paradoxes = await storage.getAllParadoxes();
      const categories = await storage.getAllCategories();
      
      res.json({
        totalParadoxes: paradoxes.length,
        totalCategories: categories.length,
        totalUsers: 0, // TODO: implement user count
        totalResults: 0, // TODO: implement results count
      });
    } catch (error: any) {
      console.error("Get stats error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Get all paradoxes for admin (includes drafts)
  app.get("/api/admin/paradoxes", isAdminAuthenticated, async (req, res) => {
    try {
      const paradoxes = await storage.getAllParadoxes();
      res.json(paradoxes);
    } catch (error: any) {
      console.error("Get paradoxes error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Get all categories
  app.get("/api/admin/categories", isAdminAuthenticated, async (req, res) => {
    try {
      const categories = await storage.getAllCategories();
      res.json(categories);
    } catch (error: any) {
      console.error("Get categories error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });
  
  // Create paradox (admin only)
  app.post("/api/admin/paradoxes", isAdminAuthenticated, async (req, res) => {
    try {
      const paradox = await storage.createParadox(req.body);
      res.json(paradox);
    } catch (error: any) {
      console.error("Create paradox error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Update paradox (admin only)
  app.put("/api/admin/paradoxes/:id", isAdminAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const paradox = await storage.updateParadox(id, req.body);
      res.json(paradox);
    } catch (error: any) {
      console.error("Update paradox error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Delete paradox (admin only)
  app.delete("/api/admin/paradoxes/:id", isAdminAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteParadox(id);
      res.json({ message: "تم حذف التناقض بنجاح" });
    } catch (error: any) {
      console.error("Delete paradox error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Create category (admin only)
  app.post("/api/admin/categories", isAdminAuthenticated, async (req, res) => {
    try {
      const category = await storage.createCategory(req.body);
      res.json(category);
    } catch (error: any) {
      console.error("Create category error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Update category (admin only)
  app.put("/api/admin/categories/:id", isAdminAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const category = await storage.updateCategory(id, req.body);
      res.json(category);
    } catch (error: any) {
      console.error("Update category error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Delete category (admin only)
  app.delete("/api/admin/categories/:id", isAdminAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteCategory(id);
      res.json({ message: "تم حذف الفئة بنجاح" });
    } catch (error: any) {
      console.error("Delete category error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  // Get all users (admin only)
  app.get("/api/admin/users", isAdminAuthenticated, async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      const sanitizedUsers = users.map(({ passwordHash, ...user }: any) => ({
        id: user.id,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      }));
      res.json(sanitizedUsers);
    } catch (error: any) {
      console.error("Get users error:", error);
      res.status(500).json({ message: "حدث خطأ" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
