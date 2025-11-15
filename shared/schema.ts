import { sql } from "drizzle-orm";
import { 
  pgTable, 
  text, 
  varchar, 
  timestamp, 
  jsonb, 
  boolean, 
  integer,
  index 
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (required for Replit Auth admin sessions)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Admin users table (for Replit Auth - admins only)
export const admins = pgTable("admins", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Regular users table (custom auth for normal users)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: varchar("name").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Categories table (6 categories: self, love, society, work, existential, spiritual)
export const categories = pgTable("categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  slug: varchar("slug").notNull().unique(),
  name: varchar("name").notNull(),
  tone: varchar("tone"), // نبرة الفئة
  description: text("description"),
  icon: varchar("icon"), // اسم الأيقونة
  createdAt: timestamp("created_at").defaultNow(),
});

// Paradoxes table (90 paradoxes)
export const paradoxes = pgTable("paradoxes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  slug: varchar("slug").notNull().unique(),
  title: varchar("title").notNull(),
  subtitle: varchar("subtitle"),
  categoryId: varchar("category_id").notNull().references(() => categories.id),
  
  // المحتوى
  narrative: text("narrative"), // النص الروائي/التأملي
  
  // التحليل النفسي المعمق
  psychBreakdown: jsonb("psych_breakdown").$type<{
    origins: string[]; // الجذور
    triggers: string[]; // المحفزات
    behaviors: string[]; // السلوكيات
    cognitivePatterns: string[]; // الأنماط المعرفية
    emotionalSignatures: string[]; // البصمات العاطفية
    defenseMechanisms: string[]; // آليات الدفاع
  }>(),
  
  // برنامج التحول 90 يوم
  transformationProgram: jsonb("transformation_program").$type<{
    phase1: { // أيام 1-30: الوعي والتفكيك
      dailyExercises: Array<{
        day: number;
        title: string;
        description: string;
        duration: string;
        checkpoints: string[];
      }>;
      weeklyReflections: Array<{
        week: number;
        questions: string[];
        guidance: string;
      }>;
    };
    phase2: { // أيام 31-60: إعادة البناء
      dailyExercises: Array<{
        day: number;
        title: string;
        description: string;
        duration: string;
        checkpoints: string[];
      }>;
      weeklyReflections: Array<{
        week: number;
        questions: string[];
        guidance: string;
      }>;
    };
    phase3: { // أيام 61-90: التثبيت والنمو
      dailyExercises: Array<{
        day: number;
        title: string;
        description: string;
        duration: string;
        checkpoints: string[];
      }>;
      weeklyReflections: Array<{
        week: number;
        questions: string[];
        guidance: string;
      }>;
    };
  }>(),
  
  // موارد إضافية
  resources: jsonb("resources").$type<Array<{
    type: 'book' | 'audio' | 'video' | 'article';
    title: string;
    url: string;
    note?: string;
    recommendedDay?: number; // اليوم الموصى به للاطلاع
  }>>(),
  
  // الميديا
  heroAssetUrl: varchar("hero_asset_url"),
  illustrationUrl: varchar("illustration_url"), // صورة كاريكاتيرية للتناقض
  
  // النشر
  draft: boolean("draft").default(true),
  publishedAt: timestamp("published_at"),
  
  // للترتيب والفلترة
  intensity: integer("intensity").default(3), // 1-5
  viewCount: integer("view_count").default(0), // عدد المشاهدات
  relatedParadoxIds: jsonb("related_paradox_ids").$type<string[]>().default([]), // التناقضات المرتبطة
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Micro tests table
export const microTests = pgTable("micro_tests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  paradoxId: varchar("paradox_id").notNull().references(() => paradoxes.id, { onDelete: 'cascade' }),
  questions: jsonb("questions").$type<Array<{
    q: string;
    type: 'scale' | 'choice';
    scale?: [number, number];
    choices?: string[];
  }>>().notNull(),
  scoringRules: jsonb("scoring_rules").$type<{
    min: number;
    max: number;
    ranges: Array<{
      min: number;
      max: number;
      label: string;
      description: string;
    }>;
  }>(),
  createdAt: timestamp("created_at").defaultNow(),
});

// User test results table
export const userResults = pgTable("user_results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  paradoxId: varchar("paradox_id").notNull().references(() => paradoxes.id, { onDelete: 'cascade' }),
  microTestId: varchar("micro_test_id").notNull().references(() => microTests.id, { onDelete: 'cascade' }),
  answers: jsonb("answers").$type<number[]>().notNull(),
  score: integer("score").notNull(),
  result: jsonb("result").$type<{
    label: string;
    description: string;
  }>(),
  createdAt: timestamp("created_at").defaultNow(),
});

// User progress table
export const userProgress = pgTable("user_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  paradoxId: varchar("paradox_id").notNull().references(() => paradoxes.id, { onDelete: 'cascade' }),
  
  // البرنامج 90 يوم
  startDate: timestamp("start_date"),
  currentDay: integer("current_day").default(1),
  currentPhase: integer("current_phase").default(1), // 1, 2, 3
  
  // تتبع التمارين اليومية
  completedDays: jsonb("completed_days").$type<{
    [day: number]: {
      completedAt: string;
      checkpoints: boolean[];
      notes?: string;
      mood?: number; // 1-5
    };
  }>().default({}),
  
  // تتبع التأملات الأسبوعية
  weeklyReflections: jsonb("weekly_reflections").$type<{
    [week: number]: {
      completedAt: string;
      answers: string[];
      insights?: string;
    };
  }>().default({}),
  
  // التحليل الشخصي
  personalAnalysis: jsonb("personal_analysis").$type<{
    initialAssessment?: {
      completedAt: string;
      score: number;
      insights: string[];
    };
    midpointAssessment?: {
      completedAt: string;
      score: number;
      insights: string[];
      progress: string[];
    };
    finalAssessment?: {
      completedAt: string;
      score: number;
      insights: string[];
      transformation: string[];
    };
  }>(),
  
  points: integer("points").default(0),
  streakDays: integer("streak_days").default(0),
  savedAt: timestamp("saved_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Relations
export const categoriesRelations = relations(categories, ({ many }) => ({
  paradoxes: many(paradoxes),
}));

export const paradoxesRelations = relations(paradoxes, ({ one, many }) => ({
  category: one(categories, {
    fields: [paradoxes.categoryId],
    references: [categories.id],
  }),
  microTests: many(microTests),
  userResults: many(userResults),
  userProgress: many(userProgress),
}));

export const microTestsRelations = relations(microTests, ({ one, many }) => ({
  paradox: one(paradoxes, {
    fields: [microTests.paradoxId],
    references: [paradoxes.id],
  }),
  userResults: many(userResults),
}));

export const usersRelations = relations(users, ({ many }) => ({
  results: many(userResults),
  progress: many(userProgress),
}));

export const userResultsRelations = relations(userResults, ({ one }) => ({
  user: one(users, {
    fields: [userResults.userId],
    references: [users.id],
  }),
  paradox: one(paradoxes, {
    fields: [userResults.paradoxId],
    references: [paradoxes.id],
  }),
  microTest: one(microTests, {
    fields: [userResults.microTestId],
    references: [microTests.id],
  }),
}));

export const userProgressRelations = relations(userProgress, ({ one }) => ({
  user: one(users, {
    fields: [userProgress.userId],
    references: [users.id],
  }),
  paradox: one(paradoxes, {
    fields: [userProgress.paradoxId],
    references: [paradoxes.id],
  }),
}));

// Insert & Select Schemas
export const insertAdminSchema = createInsertSchema(admins).pick({
  email: true,
  firstName: true,
  lastName: true,
  profileImageUrl: true,
});

export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  passwordHash: true,
  name: true,
});

export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
  createdAt: true,
});

export const insertParadoxSchema = createInsertSchema(paradoxes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  viewCount: true,
});

export const insertMicroTestSchema = createInsertSchema(microTests).omit({
  id: true,
  createdAt: true,
});

export const insertUserResultSchema = createInsertSchema(userResults).omit({
  id: true,
  createdAt: true,
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
  savedAt: true,
  updatedAt: true,
});

// Exported Types
export type Admin = typeof admins.$inferSelect;
export type InsertAdmin = typeof admins.$inferInsert;
export type UpsertAdmin = typeof admins.$inferInsert;

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Category = typeof categories.$inferSelect;
export type InsertCategory = z.infer<typeof insertCategorySchema>;

export type Paradox = typeof paradoxes.$inferSelect;
export type InsertParadox = z.infer<typeof insertParadoxSchema>;

export type MicroTest = typeof microTests.$inferSelect;
export type InsertMicroTest = z.infer<typeof insertMicroTestSchema>;

export type UserResult = typeof userResults.$inferSelect;
export type InsertUserResult = z.infer<typeof insertUserResultSchema>;

export type UserProgress = typeof userProgress.$inferSelect;
export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;

// Auth schemas for frontend validation
export const registerSchema = z.object({
  email: z.string().email({ message: "البريد الإلكتروني غير صحيح" }),
  password: z.string().min(8, { message: "كلمة المرور يجب أن تكون 8 أحرف على الأقل" }),
  name: z.string().min(2, { message: "الاسم يجب أن يكون حرفين على الأقل" }),
});

export const loginSchema = z.object({
  email: z.string().email({ message: "البريد الإلكتروني غير صحيح" }),
  password: z.string().min(1, { message: "كلمة المرور مطلوبة" }),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
