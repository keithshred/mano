import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertArtworkSchema } from "@shared/schema";
import { z } from "zod";

// Sentiment analysis for text
function analyzeSentiment(text: string): { sentiment: string; mood: string; intensity: number } {
  const words = text.toLowerCase().split(/\s+/);
  
  const positiveWords = ['happy', 'joy', 'love', 'peace', 'hope', 'grateful', 'good', 'better', 'amazing', 'wonderful', 'beautiful', 'excited', 'proud', 'calm', 'serene', 'content'];
  const negativeWords = ['sad', 'angry', 'frustrated', 'worried', 'anxious', 'depressed', 'lonely', 'hurt', 'pain', 'difficult', 'hard', 'struggle', 'overwhelmed', 'lost', 'confused'];
  const contemplativeWords = ['thinking', 'wondering', 'reflecting', 'considering', 'pondering', 'questioning', 'unsure', 'maybe', 'perhaps', 'thoughts', 'mind', 'reflection'];
  const determinedWords = ['will', 'can', 'strong', 'determined', 'fight', 'overcome', 'push', 'forward', 'growth', 'change', 'better', 'improve'];

  let positiveCount = 0;
  let negativeCount = 0;
  let contemplativeCount = 0;
  let determinedCount = 0;

  words.forEach(word => {
    if (positiveWords.includes(word)) positiveCount++;
    if (negativeWords.includes(word)) negativeCount++;
    if (contemplativeWords.includes(word)) contemplativeCount++;
    if (determinedWords.includes(word)) determinedCount++;
  });

  // Determine dominant sentiment
  const scores = {
    positive: positiveCount,
    negative: negativeCount,
    contemplative: contemplativeCount,
    determined: determinedCount
  };

  const dominant = Object.entries(scores).reduce((a, b) => scores[a[0]] > scores[b[0]] ? a : b)[0];
  
  // Map to moods
  const moodMap = {
    positive: ['peaceful', 'hopeful', 'grateful', 'joyful'][Math.floor(Math.random() * 4)],
    negative: ['reflective', 'processing', 'vulnerable', 'searching'][Math.floor(Math.random() * 4)],
    contemplative: ['contemplative', 'thoughtful', 'introspective'][Math.floor(Math.random() * 3)],
    determined: ['determined', 'resolute', 'focused'][Math.floor(Math.random() * 3)]
  };

  const totalWords = words.length;
  const intensity = Math.min(100, Math.max(20, (positiveCount + negativeCount + contemplativeCount + determinedCount) / totalWords * 100));

  return {
    sentiment: dominant,
    mood: moodMap[dominant as keyof typeof moodMap],
    intensity: Math.round(intensity)
  };
}

// Generate colors based on sentiment
function generateColors(sentiment: string, mood: string): string[] {
  const colorPalettes = {
    positive: {
      peaceful: ['hsl(156, 25%, 65%)', 'hsl(200, 30%, 75%)', 'hsl(45, 40%, 85%)'],
      hopeful: ['hsl(156, 25%, 55%)', 'hsl(200, 35%, 70%)', 'hsl(60, 45%, 80%)'],
      grateful: ['hsl(156, 30%, 60%)', 'hsl(260, 25%, 75%)', 'hsl(45, 50%, 85%)'],
      joyful: ['hsl(156, 35%, 55%)', 'hsl(260, 30%, 70%)', 'hsl(45, 55%, 80%)']
    },
    negative: {
      reflective: ['hsl(200, 15%, 60%)', 'hsl(260, 20%, 65%)', 'hsl(220, 15%, 75%)'],
      processing: ['hsl(200, 20%, 55%)', 'hsl(260, 25%, 60%)', 'hsl(45, 25%, 80%)'],
      vulnerable: ['hsl(260, 25%, 70%)', 'hsl(200, 25%, 65%)', 'hsl(45, 30%, 85%)'],
      searching: ['hsl(200, 25%, 65%)', 'hsl(156, 15%, 70%)', 'hsl(260, 20%, 75%)']
    },
    contemplative: {
      contemplative: ['hsl(200, 25%, 65%)', 'hsl(260, 25%, 70%)', 'hsl(156, 20%, 75%)'],
      thoughtful: ['hsl(260, 20%, 70%)', 'hsl(200, 20%, 70%)', 'hsl(45, 35%, 80%)'],
      introspective: ['hsl(200, 20%, 70%)', 'hsl(156, 20%, 70%)', 'hsl(260, 25%, 75%)']
    },
    determined: {
      determined: ['hsl(156, 30%, 55%)', 'hsl(200, 35%, 60%)', 'hsl(260, 30%, 65%)'],
      resolute: ['hsl(156, 35%, 50%)', 'hsl(260, 35%, 60%)', 'hsl(200, 30%, 65%)'],
      focused: ['hsl(200, 30%, 60%)', 'hsl(156, 25%, 60%)', 'hsl(260, 25%, 70%)']
    }
  };

  const palette = colorPalettes[sentiment as keyof typeof colorPalettes]?.[mood as keyof any] || 
                 ['hsl(200, 25%, 65%)', 'hsl(260, 25%, 70%)', 'hsl(156, 20%, 75%)'];
  
  return palette;
}

const thoughtSchema = z.object({
  text: z.string().min(10, "Please share at least a few words about your thoughts"),
  walletAddress: z.string().optional(),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Create artwork from thoughts
  app.post("/api/artworks", async (req, res) => {
    try {
      const { text, walletAddress } = thoughtSchema.parse(req.body);
      
      const analysis = analyzeSentiment(text);
      const colors = generateColors(analysis.sentiment, analysis.mood);
      
      const artworkData = {
        sentiment: analysis.sentiment,
        mood: analysis.mood,
        colors,
        intensity: analysis.intensity,
        walletAddress: walletAddress || null,
      };

      const artwork = await storage.createArtwork(artworkData);
      res.json(artwork);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: error.errors[0].message });
      } else {
        res.status(500).json({ message: "Failed to create artwork" });
      }
    }
  });

  // Get recent artworks
  app.get("/api/artworks", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 20;
      const mood = req.query.mood as string;
      
      const artworks = mood 
        ? await storage.getArtworksByMood(mood, limit)
        : await storage.getRecentArtworks(limit);
      
      res.json(artworks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch artworks" });
    }
  });

  // Like an artwork
  app.post("/api/artworks/:id/like", async (req, res) => {
    try {
      await storage.likeArtwork(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to like artwork" });
    }
  });

  // Get stats
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Get artworks by wallet address
  app.get("/api/wallet/artworks", async (req, res) => {
    try {
      const walletAddress = req.query.address as string;
      if (!walletAddress) {
        return res.status(400).json({ message: "Wallet address required" });
      }
      const artworks = await storage.getArtworksByWallet(walletAddress);
      res.json(artworks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch wallet artworks" });
    }
  });

  // Get wallet stats
  app.get("/api/wallet/stats", async (req, res) => {
    try {
      const walletAddress = req.query.address as string;
      if (!walletAddress) {
        return res.status(400).json({ message: "Wallet address required" });
      }
      const stats = await storage.getWalletStats(walletAddress);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch wallet stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
