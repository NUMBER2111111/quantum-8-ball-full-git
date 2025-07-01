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

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private subscriptions: Map<number, Subscription>;
  private usage: Map<string, Usage>; // key: `${userId}-${dateString}`
  private currentUserId: number;
  private currentSubscriptionId: number;
  private currentUsageId: number;

  constructor() {
    this.users = new Map();
    this.subscriptions = new Map();
    this.usage = new Map();
    this.currentUserId = 1;
    this.currentSubscriptionId = 1;
    this.currentUsageId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createSubscription(insertSubscription: InsertSubscription): Promise<Subscription> {
    const id = this.currentSubscriptionId++;
    const subscription: Subscription = { ...insertSubscription, id };
    this.subscriptions.set(id, subscription);
    return subscription;
  }

  async getActiveSubscription(userId: number): Promise<Subscription | undefined> {
    return Array.from(this.subscriptions.values()).find(
      (sub) => sub.userId === userId && sub.status === 'active' && 
      new Date(sub.endDate) > new Date()
    );
  }

  async updateSubscriptionStatus(squareSubscriptionId: string, status: string): Promise<void> {
    const subscription = Array.from(this.subscriptions.values()).find(
      (sub) => sub.squareSubscriptionId === squareSubscriptionId
    );
    
    if (subscription) {
      subscription.status = status;
      this.subscriptions.set(subscription.id, subscription);
    }
  }

  async trackUsage(insertUsage: InsertUsage): Promise<Usage> {
    const id = this.currentUsageId++;
    const usage: Usage = { ...insertUsage, id };
    const key = `${usage.userId}-${usage.date.toDateString()}`;
    this.usage.set(key, usage);
    return usage;
  }

  async getTodayUsage(userId: number, date: Date): Promise<Usage | undefined> {
    const key = `${userId}-${date.toDateString()}`;
    return this.usage.get(key);
  }

  async incrementQuestionCount(userId: number, isPremium: boolean): Promise<void> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const key = `${userId}-${today.toDateString()}`;
    
    let usage = this.usage.get(key);
    
    if (!usage) {
      // Create new usage record for today
      const id = this.currentUsageId++;
      usage = {
        id,
        userId,
        date: today,
        questionsUsed: 1,
        isPremium
      };
    } else {
      // Increment existing usage
      usage.questionsUsed++;
      usage.isPremium = isPremium;
    }
    
    this.usage.set(key, usage);
  }
}

export const storage = new MemStorage();
