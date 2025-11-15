import { db } from "./db";
import {
  users,
  admins,
  categories,
  paradoxes,
  microTests,
  userResults,
  userProgress,
  type User,
  type InsertUser,
  type Admin,
  type InsertAdmin,
  type Category,
  type InsertCategory,
  type Paradox,
  type InsertParadox,
  type MicroTest,
  type InsertMicroTest,
  type UserResult,
  type InsertUserResult,
  type UserProgress,
  type InsertUserProgress,
} from "@shared/schema";
import { eq, and, desc, sql, ilike, or } from "drizzle-orm";

export interface IStorage {
  // Admins (for Replit Auth)
  getAdmin(id: string): Promise<Admin | undefined>;
  upsertAdmin(admin: InsertAdmin): Promise<Admin>;

  // Users
  getUserById(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>;

  // Categories
  getAllCategories(): Promise<Category[]>;
  getCategoryById(id: string): Promise<Category | undefined>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category>;
  deleteCategory(id: string): Promise<void>;

  // Paradoxes
  getAllParadoxes(filters?: {
    categorySlug?: string;
    filter?: string;
    search?: string;
  }): Promise<Paradox[]>;
  getParadoxById(id: string): Promise<Paradox | undefined>;
  getParadoxBySlug(slug: string): Promise<Paradox | undefined>;
  createParadox(paradox: InsertParadox): Promise<Paradox>;
  updateParadox(id: string, paradox: Partial<InsertParadox>): Promise<Paradox>;
  deleteParadox(id: string): Promise<void>;
  incrementViewCount(paradoxId: string): Promise<void>;
  getRelatedParadoxes(paradoxId: string): Promise<Paradox[]>;
  getPopularParadoxes(limit?: number): Promise<Paradox[]>;
  getNewestParadoxes(limit?: number): Promise<Paradox[]>;

  // Micro Tests
  getMicroTestByParadoxId(paradoxId: string): Promise<MicroTest | undefined>;
  createMicroTest(microTest: InsertMicroTest): Promise<MicroTest>;

  // User Results
  createUserResult(result: InsertUserResult): Promise<UserResult>;
  getUserResults(userId: string): Promise<UserResult[]>;

  // User Progress
  getUserProgress(userId: string): Promise<UserProgress[]>;
  getProgressByUserAndParadox(
    userId: string,
    paradoxId: string
  ): Promise<UserProgress | undefined>;
  createUserProgress(progress: InsertUserProgress & { userId: string; paradoxId: string }): Promise<UserProgress>;
  upsertUserProgress(progress: InsertUserProgress & { userId: string; paradoxId: string }): Promise<UserProgress>;
}

export class DatabaseStorage implements IStorage {
  // Admins (for Replit Auth)
  async getAdmin(id: string): Promise<Admin | undefined> {
    const [admin] = await db.select().from(admins).where(eq(admins.id, id));
    return admin;
  }

  async upsertAdmin(adminData: InsertAdmin): Promise<Admin> {
    const [admin] = await db
      .insert(admins)
      .values(adminData)
      .onConflictDoUpdate({
        target: admins.id,
        set: {
          ...adminData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return admin;
  }

  // Users
  async getUserById(id: string): Promise<User | undefined> {
    const user = await db.query.users.findFirst({
      where: eq(users.id, id),
    });
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const user = await db.query.users.findFirst({
      where: eq(users.email, email),
    });
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.query.users.findMany({
      orderBy: desc(users.createdAt),
    });
  }

  // Categories
  async getAllCategories(): Promise<Category[]> {
    return await db.query.categories.findMany();
  }

  async getCategoryById(id: string): Promise<Category | undefined> {
    return await db.query.categories.findFirst({
      where: eq(categories.id, id),
    });
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return await db.query.categories.findFirst({
      where: eq(categories.slug, slug),
    });
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const [category] = await db.insert(categories).values(insertCategory).returning();
    return category;
  }

  async updateCategory(id: string, updateData: Partial<InsertCategory>): Promise<Category> {
    const [category] = await db
      .update(categories)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(categories.id, id))
      .returning();
    return category;
  }

  async deleteCategory(id: string): Promise<void> {
    await db.delete(categories).where(eq(categories.id, id));
  }

  // Paradoxes
  async getAllParadoxes(filters?: {
    categorySlug?: string;
    filter?: string;
    search?: string;
  }): Promise<Paradox[]> {
    let query = db.query.paradoxes.findMany({
      where: eq(paradoxes.draft, false),
      with: {
        category: true,
      },
      orderBy: desc(paradoxes.createdAt),
    });

    // Apply filters
    const conditions = [eq(paradoxes.draft, false)];

    if (filters?.categorySlug) {
      const category = await this.getCategoryBySlug(filters.categorySlug);
      if (category) {
        conditions.push(eq(paradoxes.categoryId, category.id));
      }
    }

    if (filters?.search) {
      conditions.push(
        or(
          ilike(paradoxes.title, `%${filters.search}%`),
          ilike(paradoxes.subtitle, `%${filters.search}%`)
        )
      );
    }

    if (conditions.length > 0) {
      query = db.query.paradoxes.findMany({
        where: and(...conditions),
        with: {
          category: true,
        },
        orderBy:
          filters?.filter === "popular"
            ? desc(paradoxes.viewCount)
            : filters?.filter === "intensity"
            ? desc(paradoxes.intensity)
            : desc(paradoxes.createdAt),
      });
    }

    return await query;
  }

  async getParadoxById(id: string): Promise<Paradox | undefined> {
    return await db.query.paradoxes.findFirst({
      where: eq(paradoxes.id, id),
      with: {
        category: true,
      },
    });
  }

  async getParadoxBySlug(slug: string): Promise<Paradox | undefined> {
    return await db.query.paradoxes.findFirst({
      where: eq(paradoxes.slug, slug),
      with: {
        category: true,
      },
    });
  }

  async getUserProgressByParadox(userId: string, paradoxId: string): Promise<UserProgress | undefined> {
    return await db.query.userProgress.findFirst({
      where: and(
        eq(userProgress.userId, userId),
        eq(userProgress.paradoxId, paradoxId)
      ),
    });
  }

  async createParadox(insertParadox: InsertParadox): Promise<Paradox> {
    const [paradox] = await db.insert(paradoxes).values(insertParadox).returning();
    return paradox;
  }

  async updateParadox(id: string, updateData: Partial<InsertParadox>): Promise<Paradox> {
    const [paradox] = await db
      .update(paradoxes)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(paradoxes.id, id))
      .returning();
    return paradox;
  }

  async deleteParadox(id: string): Promise<void> {
    await db.delete(paradoxes).where(eq(paradoxes.id, id));
  }

  async incrementViewCount(paradoxId: string): Promise<void> {
    await db
      .update(paradoxes)
      .set({ viewCount: sql`${paradoxes.viewCount} + 1` })
      .where(eq(paradoxes.id, paradoxId));
  }

  // Get related paradoxes (same category + similar tags/keywords)
  async getRelatedParadoxes(paradoxId: string, limit = 6): Promise<Paradox[]> {
    const paradox = await db.query.paradoxes.findFirst({
      where: eq(paradoxes.id, paradoxId),
    });

    if (!paradox) return [];

    const related = await db.query.paradoxes.findMany({
      where: and(
        eq(paradoxes.categoryId, paradox.categoryId),
        sql`${paradoxes.id} != ${paradoxId}`,
        eq(paradoxes.draft, false)
      ),
      with: {
        category: true,
      },
      limit,
      orderBy: desc(paradoxes.viewCount),
    });

    return related;
  }

  // Get popular paradoxes
  async getPopularParadoxes(limit = 10): Promise<Paradox[]> {
    return db.query.paradoxes.findMany({
      where: eq(paradoxes.draft, false),
      with: { category: true },
      orderBy: desc(paradoxes.viewCount),
      limit,
    });
  }

  // Get newest paradoxes
  async getNewestParadoxes(limit = 10): Promise<Paradox[]> {
    return db.query.paradoxes.findMany({
      where: eq(paradoxes.draft, false),
      with: { category: true },
      orderBy: desc(paradoxes.createdAt),
      limit,
    });
  }

  // Micro Tests
  async getMicroTestByParadoxId(paradoxId: string): Promise<MicroTest | undefined> {
    return await db.query.microTests.findFirst({
      where: eq(microTests.paradoxId, paradoxId),
    });
  }

  async createMicroTest(insertMicroTest: InsertMicroTest): Promise<MicroTest> {
    const [microTest] = await db.insert(microTests).values(insertMicroTest).returning();
    return microTest;
  }

  // User Results
  async createUserResult(insertResult: InsertUserResult): Promise<UserResult> {
    const [result] = await db.insert(userResults).values(insertResult).returning();
    return result;
  }

  async getUserResults(userId: string): Promise<UserResult[]> {
    return await db.query.userResults.findMany({
      where: eq(userResults.userId, userId),
      with: {
        paradox: true,
      },
      orderBy: desc(userResults.createdAt),
    });
  }

  // User Progress
  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return await db.query.userProgress.findMany({
      where: eq(userProgress.userId, userId),
      with: {
        paradox: {
          with: {
            category: true,
          },
        },
      },
      orderBy: desc(userProgress.updatedAt),
    });
  }

  async getProgressByUserAndParadox(
    userId: string,
    paradoxId: string
  ): Promise<UserProgress | undefined> {
    return await db.query.userProgress.findFirst({
      where: and(
        eq(userProgress.userId, userId),
        eq(userProgress.paradoxId, paradoxId)
      ),
    });
  }

  async createUserProgress(progressData: InsertUserProgress & { userId: string; paradoxId: string }): Promise<UserProgress> {
    const [progress] = await db.insert(userProgress).values(progressData).returning();
    return progress;
  }

  async upsertUserProgress(
    progressData: InsertUserProgress & { userId: string; paradoxId: string }
  ): Promise<UserProgress> {
    const existing = await this.getProgressByUserAndParadox(
      progressData.userId,
      progressData.paradoxId
    );

    if (existing) {
      const [updated] = await db
        .update(userProgress)
        .set({ ...progressData, updatedAt: new Date() })
        .where(eq(userProgress.id, existing.id))
        .returning();
      return updated;
    } else {
      const [created] = await db.insert(userProgress).values(progressData).returning();
      return created;
    }
  }
}

export const storage = new DatabaseStorage();