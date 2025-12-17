import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const artworks = pgTable("artworks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sentiment: text("sentiment").notNull(),
  mood: text("mood").notNull(),
  colors: text("colors").array().notNull(),
  intensity: integer("intensity").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  likes: integer("likes").default(0).notNull(),
  walletAddress: text("wallet_address"),
  tokensEarned: integer("tokens_earned").default(0),
});

export const insertArtworkSchema = createInsertSchema(artworks).omit({
  id: true,
  createdAt: true,
  likes: true,
  tokensEarned: true,
});

export type InsertArtwork = z.infer<typeof insertArtworkSchema>;
export type Artwork = typeof artworks.$inferSelect;

export const wallets = pgTable("wallets", {
  address: varchar("address").primaryKey(),
  totalTokens: integer("total_tokens").default(0).notNull(),
  currentStreak: integer("current_streak").default(0).notNull(),
  lastExpressionDate: timestamp("last_expression_date"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertWalletSchema = createInsertSchema(wallets).omit({
  createdAt: true,
});

export type InsertWallet = z.infer<typeof insertWalletSchema>;
export type Wallet = typeof wallets.$inferSelect;
