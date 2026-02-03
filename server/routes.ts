import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.downloads.process.path, async (req, res) => {
    try {
      const input = api.downloads.process.input.parse(req.body);
      
      // Call external API
      const tikUrl = `https://tikwm.com/api/?url=${encodeURIComponent(input.url)}`;
      const response = await fetch(tikUrl);
      const data = await response.json();

      if (data.code !== 0) {
        return res.status(400).json({ 
          message: data.msg || "Waa la waayay fiidiyowga. Fadlan hubi URL-ka. (Video not found. Please check URL.)" 
        });
      }

      const videoData = data.data;

      // Construct response object
      const processedResponse = {
        id: videoData.id,
        title: videoData.title || "No Title",
        cover: videoData.cover,
        play: videoData.play, // Clean URL
        wmplay: videoData.wmplay, // Watermarked
        music: videoData.music,
        author: {
          nickname: videoData.author.nickname,
          avatar: videoData.author.avatar,
        },
        stats: {
          plays: videoData.play_count,
          likes: videoData.digg_count,
          comments: videoData.comment_count,
          shares: videoData.share_count,
        }
      };

      // Log the download (fire and forget)
      storage.createDownload({
        url: input.url,
        videoTitle: processedResponse.title.substring(0, 255), // truncate if needed
        author: processedResponse.author.nickname,
      }).catch(console.error);

      res.json(processedResponse);
      
    } catch (err) {
      console.error("Video processing error:", err);
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ 
        message: "Khalad ayaa dhacay. Fadlan isku day mar kale. (An error occurred. Please try again.)" 
      });
    }
  });

  app.get(api.downloads.list.path, async (req, res) => {
    try {
      const recents = await storage.getRecentDownloads();
      res.json(recents);
    } catch (err) {
      console.error("List error:", err);
      res.status(500).json({ message: "Error fetching history" });
    }
  });

  return httpServer;
}
