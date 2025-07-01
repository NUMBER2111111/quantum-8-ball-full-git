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
      
      // Validate userId is a positive integer
      if (isNaN(userId) || userId <= 0) {
        return res.status(400).json({ error: "Invalid user ID" });
      }
      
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
      
      // Validate userId is a positive integer
      if (isNaN(userId) || userId <= 0) {
        return res.status(400).json({ error: "Invalid user ID" });
      }
      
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
      // Validate webhook payload structure
      const { event_type, data } = req.body;
      
      if (!event_type || !data) {
        return res.status(400).json({ error: "Invalid webhook payload" });
      }
      
      // TODO: In production, verify Square webhook signature here
      // const signature = req.headers['x-square-signature'];
      // if (!verifySquareSignature(JSON.stringify(req.body), signature)) {
      //   return res.status(401).json({ error: "Invalid signature" });
      // }
      
      if (event_type === "subscription.updated") {
        // Validate subscription data structure
        const subscription = data?.object?.subscription;
        if (!subscription?.id || !subscription?.status) {
          return res.status(400).json({ error: "Invalid subscription data" });
        }
        
        await storage.updateSubscriptionStatus(subscription.id, subscription.status);
      }
      
      res.status(200).json({ success: true });
    } catch (error) {
      console.error("Webhook processing error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Premium status check endpoint
  app.get("/api/premium-status/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      
      // Validate userId is a positive integer
      if (isNaN(userId) || userId <= 0) {
        return res.status(400).json({ error: "Invalid user ID" });
      }
      
      const subscription = await storage.getActiveSubscription(userId);
      const isPremium = subscription && 
        subscription.status === 'active' && 
        new Date(subscription.endDate) > new Date();
      
      // Don't expose subscription details to prevent data leakage
      res.json({ isPremium: Boolean(isPremium) });
    } catch (error) {
      console.error("Premium status check error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
