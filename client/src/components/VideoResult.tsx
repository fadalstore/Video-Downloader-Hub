import { motion } from "framer-motion";
import { Download, Music, Share2, ExternalLink, Play } from "lucide-react";
import type { ProcessVideoResponse } from "@shared/routes";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface VideoResultProps {
  data: ProcessVideoResponse;
}

export function VideoResult({ data }: VideoResultProps) {
  const handleDownload = (url: string, filename: string) => {
    // Create a temporary anchor to trigger download
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto mt-8"
    >
      <Card className="overflow-hidden border-0 bg-white/95 shadow-2xl rounded-2xl">
        <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start">
          {/* Thumbnail Section */}
          <div className="relative group w-full md:w-1/3 aspect-[9/16] md:aspect-square rounded-xl overflow-hidden shadow-lg shrink-0 bg-black/5">
            <img 
              src={data.cover} 
              alt={data.title} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Play className="w-12 h-12 text-white drop-shadow-lg" fill="white" />
            </div>
          </div>

          {/* Info Section */}
          <div className="flex-1 w-full space-y-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <img 
                  src={data.author.avatar} 
                  alt={data.author.nickname}
                  className="w-8 h-8 rounded-full border border-gray-200"
                />
                <span className="font-semibold text-gray-700">@{data.author.nickname}</span>
              </div>
              <h3 className="font-display font-bold text-xl md:text-2xl text-gray-900 leading-tight line-clamp-2 mb-2">
                {data.title || "No Title"}
              </h3>
              
              <div className="flex gap-4 text-sm text-gray-500 mb-6">
                <span className="flex items-center gap-1">
                  <Play className="w-4 h-4" /> {data.stats.plays.toLocaleString()}
                </span>
                <span className="flex items-center gap-1">
                  <Share2 className="w-4 h-4" /> {data.stats.shares.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button 
                onClick={() => handleDownload(data.play, `tiktok-video-${data.id}.mp4`)}
                className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-lg shadow-blue-500/20 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Download className="mr-2 h-5 w-5" />
                Soo dejiso Video (No Watermark)
              </Button>
              
              <div className="flex gap-3">
                <Button 
                  variant="outline"
                  onClick={() => handleDownload(data.music, `tiktok-music-${data.id}.mp3`)}
                  className="flex-1 h-11 border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl"
                >
                  <Music className="mr-2 h-4 w-4" />
                  Soo dejiso MP3
                </Button>
                
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="h-11 w-11 rounded-xl border border-gray-200 text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                  onClick={() => window.open(data.play, '_blank')}
                >
                  <ExternalLink className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
