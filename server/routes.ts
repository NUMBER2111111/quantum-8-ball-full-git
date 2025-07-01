import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSubscriptionSchema, insertUsageSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Subscription management routes
  app.post("/api/subscriptions", async (req, res) => {
    try {
      const subscriptionData = insertSubscriptionSchema.parse(req.body);
      const subscription = await storage.createSubscription(subscriptionData);
      res.json(subscription);
    } catch (error) {
      res.status(400).json({ error: "Invalid subscription data" });
    }
  });

  app.get("/api/subscriptions/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const subscription = await storage.getActiveSubscription(userId);
      res.json(subscription);
    } catch (error) {
      res.status(404).json({ error: "Subscription not found" });
    }
  });

  // Usage tracking routes
  app.post("/api/usage", async (req, res) => {
    try {
      const usageData = insertUsageSchema.parse(req.body);
      const usage = await storage.trackUsage(usageData);
      res.json(usage);
    } catch (error) {
      res.status(400).json({ error: "Invalid usage data" });
    }
  });

  app.get("/api/usage/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const usage = await storage.getTodayUsage(userId, today);
      res.json(usage);
    } catch (error) {
      res.status(404).json({ error: "Usage data not found" });
    }
  });

  // Square payment webhook (for production use)
  app.post("/api/webhooks/square", async (req, res) => {
    try {
      // In production, verify Square webhook signature here
      const { event_type, data } = req.body;
      
      if (event_type === "subscription.updated") {
        // Handle subscription updates from Square
        const subscriptionId = data.object.subscription.id;
        const status = data.object.subscription.status;
        
        await storage.updateSubscriptionStatus(subscriptionId, status);
      }
      
      res.status(200).json({ success: true });
    } catch (error) {
      res.status(400).json({ error: "Webhook processing failed" });
    }
  });

  // Premium status check endpoint
  app.get("/api/premium-status/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const subscription = await storage.getActiveSubscription(userId);
      const isPremium = subscription && 
        subscription.status === 'active' && 
        new Date(subscription.endDate) > new Date();
      
      res.json({ isPremium, subscription });
    } catch (error) {
      res.json({ isPremium: false, subscription: null });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
