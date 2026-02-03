import { db } from "./db";
import { downloads, type Download, type InsertDownload } from "@shared/schema";
import { desc } from "drizzle-orm";

export interface IStorage {
  createDownload(download: InsertDownload): Promise<Download>;
  getRecentDownloads(limit?: number): Promise<Download[]>;
}

export class DatabaseStorage implements IStorage {
  async createDownload(download: InsertDownload): Promise<Download> {
    const [newDownload] = await db
      .insert(downloads)
      .values(download)
      .returning();
    return newDownload;
  }

  async getRecentDownloads(limit = 10): Promise<Download[]> {
    return await db
      .select()
      .from(downloads)
      .orderBy(desc(downloads.downloadedAt))
      .limit(limit);
  }
}

export const storage = new DatabaseStorage();
