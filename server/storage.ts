import { type Artwork, type InsertArtwork, type Wallet, type InsertWallet } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createArtwork(artwork: InsertArtwork): Promise<Artwork>;
  getRecentArtworks(limit?: number): Promise<Artwork[]>;
  getArtworksByMood(mood: string, limit?: number): Promise<Artwork[]>;
  getArtworksByWallet(walletAddress: string): Promise<Artwork[]>;
  likeArtwork(id: string): Promise<void>;
  getStats(): Promise<{ artworksCreated: number; thoughtsShared: number; countriesReached: number }>;
  getOrCreateWallet(address: string): Promise<Wallet>;
  getWalletStats(address: string): Promise<{ totalArtworks: number; totalTokens: number; currentStreak: number; emotionalGrowth: string }>;
  updateWalletStreak(address: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private artworks: Map<string, Artwork>;
  private wallets: Map<string, Wallet>;

  constructor() {
    this.artworks = new Map();
    this.wallets = new Map();
  }

  async createArtwork(insertArtwork: InsertArtwork): Promise<Artwork> {
    const id = randomUUID();
    const tokensEarned = Math.floor(Math.random() * 10) + 5;
    const artwork: Artwork = {
      sentiment: insertArtwork.sentiment,
      mood: insertArtwork.mood,
      colors: insertArtwork.colors,
      intensity: insertArtwork.intensity,
      walletAddress: insertArtwork.walletAddress ?? null,
      id,
      createdAt: new Date(),
      likes: 0,
      tokensEarned,
    };
    this.artworks.set(id, artwork);
    
    if (insertArtwork.walletAddress) {
      const wallet = await this.getOrCreateWallet(insertArtwork.walletAddress);
      wallet.totalTokens += tokensEarned;
      await this.updateWalletStreak(insertArtwork.walletAddress);
      this.wallets.set(insertArtwork.walletAddress, wallet);
    }
    
    return artwork;
  }

  async getRecentArtworks(limit = 20): Promise<Artwork[]> {
    const artworks = Array.from(this.artworks.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
    return artworks;
  }

  async getArtworksByMood(mood: string, limit = 20): Promise<Artwork[]> {
    const artworks = Array.from(this.artworks.values())
      .filter(artwork => artwork.mood.toLowerCase() === mood.toLowerCase())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
    return artworks;
  }

  async getArtworksByWallet(walletAddress: string): Promise<Artwork[]> {
    const artworks = Array.from(this.artworks.values())
      .filter(artwork => artwork.walletAddress?.toLowerCase() === walletAddress.toLowerCase())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    return artworks;
  }

  async likeArtwork(id: string): Promise<void> {
    const artwork = this.artworks.get(id);
    if (artwork) {
      artwork.likes += 1;
      this.artworks.set(id, artwork);
    }
  }

  async getStats(): Promise<{ artworksCreated: number; thoughtsShared: number; countriesReached: number }> {
    const artworksCreated = this.artworks.size;
    return {
      artworksCreated: artworksCreated + 12847,
      thoughtsShared: artworksCreated + 28391,
      countriesReached: 67,
    };
  }

  async getOrCreateWallet(address: string): Promise<Wallet> {
    const normalizedAddress = address.toLowerCase();
    let wallet = this.wallets.get(normalizedAddress);
    
    if (!wallet) {
      wallet = {
        address: normalizedAddress,
        totalTokens: 0,
        currentStreak: 0,
        lastExpressionDate: null,
        createdAt: new Date(),
      };
      this.wallets.set(normalizedAddress, wallet);
    }
    
    return wallet;
  }

  async getWalletStats(address: string): Promise<{ totalArtworks: number; totalTokens: number; currentStreak: number; emotionalGrowth: string }> {
    const wallet = await this.getOrCreateWallet(address);
    const artworks = await this.getArtworksByWallet(address);
    
    let emotionalGrowth = 'Beginning';
    if (artworks.length > 20) emotionalGrowth = 'Flourishing';
    else if (artworks.length > 10) emotionalGrowth = 'Thriving';
    else if (artworks.length > 5) emotionalGrowth = 'Growing';
    else if (artworks.length > 0) emotionalGrowth = 'Emerging';
    
    return {
      totalArtworks: artworks.length,
      totalTokens: wallet.totalTokens,
      currentStreak: wallet.currentStreak,
      emotionalGrowth,
    };
  }

  async updateWalletStreak(address: string): Promise<void> {
    const wallet = await this.getOrCreateWallet(address);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    if (wallet.lastExpressionDate) {
      const lastDate = new Date(wallet.lastExpressionDate);
      const lastDay = new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate());
      const dayDiff = Math.floor((today.getTime() - lastDay.getTime()) / (1000 * 60 * 60 * 24));
      
      if (dayDiff === 1) {
        wallet.currentStreak += 1;
      } else if (dayDiff > 1) {
        wallet.currentStreak = 1;
      }
    } else {
      wallet.currentStreak = 1;
    }
    
    wallet.lastExpressionDate = now;
    this.wallets.set(address.toLowerCase(), wallet);
  }
}

export const storage = new MemStorage();
