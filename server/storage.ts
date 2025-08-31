import { type Artwork, type InsertArtwork } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createArtwork(artwork: InsertArtwork): Promise<Artwork>;
  getRecentArtworks(limit?: number): Promise<Artwork[]>;
  getArtworksByMood(mood: string, limit?: number): Promise<Artwork[]>;
  likeArtwork(id: string): Promise<void>;
  getStats(): Promise<{ artworksCreated: number; thoughtsShared: number; countriesReached: number }>;
}

export class MemStorage implements IStorage {
  private artworks: Map<string, Artwork>;

  constructor() {
    this.artworks = new Map();
  }

  async createArtwork(insertArtwork: InsertArtwork): Promise<Artwork> {
    const id = randomUUID();
    const artwork: Artwork = {
      ...insertArtwork,
      id,
      createdAt: new Date(),
      likes: 0,
    };
    this.artworks.set(id, artwork);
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
      artworksCreated: artworksCreated + 12847, // Base number for demo
      thoughtsShared: artworksCreated + 28391,
      countriesReached: 67,
    };
  }
}

export const storage = new MemStorage();
