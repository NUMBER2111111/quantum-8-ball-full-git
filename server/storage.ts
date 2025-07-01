import { 
  users, 
  subscriptions, 
  usageTracking,
  type User, 
  type InsertUser,
  type Subscription,
  type InsertSubscription,
  type Usage,
  type InsertUsage
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Subscription management
  createSubscription(subscription: InsertSubscription): Promise<Subscription>;
  getActiveSubscription(userId: number): Promise<Subscription | undefined>;
  updateSubscriptionStatus(squareSubscriptionId: string, status: string): Promise<void>;
  
  // Usage tracking
  trackUsage(usage: InsertUsage): Promise<Usage>;
  getTodayUsage(userId: number, date: Date): Promise<Usage | undefined>;
  incrementQuestionCount(userId: number, isPremium: boolean): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createSubscription(insertSubscription: InsertSubscription): Promise<Subscription> {
    const [subscription] = await db
      .insert(subscriptions)
      .values(insertSubscription)
      .returning();
    return subscription;
  }

  async getActiveSubscription(userId: number): Promise<Subscription | undefined> {
    const [subscription] = await db
      .select()
      .from(subscriptions)
      .where(
        and(
          eq(subscriptions.userId, userId),
          eq(subscriptions.status, 'active')
        )
      );
    
    // Check if subscription is still valid (not expired)
    if (subscription && new Date(subscription.endDate) > new Date()) {
      return subscription;
    }
    
    return undefined;
  }

  async updateSubscriptionStatus(squareSubscriptionId: string, status: string): Promise<void> {
    await db
      .update(subscriptions)
      .set({ status })
      .where(eq(subscriptions.squareSubscriptionId, squareSubscriptionId));
  }

  async trackUsage(insertUsage: InsertUsage): Promise<Usage> {
    const [usage] = await db
      .insert(usageTracking)
      .values(insertUsage)
      .returning();
    return usage;
  }

  async getTodayUsage(userId: number, date: Date): Promise<Usage | undefined> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const [usage] = await db
      .select()
      .from(usageTracking)
      .where(
        and(
          eq(usageTracking.userId, userId),
          eq(usageTracking.date, startOfDay)
        )
      );
    
    return usage || undefined;
  }

  async incrementQuestionCount(userId: number, isPremium: boolean): Promise<void> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const existingUsage = await this.getTodayUsage(userId, today);
    
    if (existingUsage) {
      // Update existing usage
      await db
        .update(usageTracking)
        .set({ 
          questionsUsed: existingUsage.questionsUsed + 1,
          isPremium 
        })
        .where(eq(usageTracking.id, existingUsage.id));
    } else {
      // Create new usage record for today
      await db
        .insert(usageTracking)
        .values({
          userId,
          date: today,
          questionsUsed: 1,
          isPremium
        });
    }
  }
}

export const storage = new DatabaseStorage();
