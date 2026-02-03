import { pgTable, text, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const downloads = pgTable("downloads", {
  id: serial("id").primaryKey(),
  url: text("url").notNull(),
  videoTitle: text("video_title"),
  author: text("author"),
  downloadedAt: timestamp("downloaded_at").defaultNow(),
});

// === BASE SCHEMAS ===
export const insertDownloadSchema = createInsertSchema(downloads).omit({ id: true, downloadedAt: true });

// === EXPLICIT API CONTRACT TYPES ===
export type Download = typeof downloads.$inferSelect;
export type InsertDownload = z.infer<typeof insertDownloadSchema>;

export type ProcessVideoRequest = { url: string };

export interface ProcessedVideoResponse {
  id: string;
  title: string;
  cover: string;
  play: string; // URL to download/play
  wmplay: string; // Watermarked URL
  music: string;
  author: {
    nickname: string;
    avatar: string;
  };
  stats: {
    plays: number;
    likes: number;
    comments: number;
    shares: number;
  };
}
