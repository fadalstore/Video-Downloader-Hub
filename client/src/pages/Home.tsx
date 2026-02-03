import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Loader2 } from "lucide-react";

import { useProcessVideo } from "@/hooks/use-downloads";
import { VideoResult } from "@/components/VideoResult";
import { PasteButton } from "@/components/PasteButton";
import { Features } from "@/components/Features";
import { Button } from "@/components/ui/button";

const schema = z.object({
  url: z.string().url("Fadlan geli URL sax ah (Please enter a valid URL)"),
});

type FormValues = z.infer<typeof schema>;

export default function Home() {
  const [urlInput, setUrlInput] = useState("");
  const { mutate: processVideo, isPending, data: result, error } = useProcessVideo();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormValues) => {
    processVideo({ url: data.url });
  };

  const handlePaste = (text: string) => {
    setValue("url", text);
    setUrlInput(text);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="w-full py-6 px-4 md:px-8 border-b border-white/10 bg-black/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-blue-500 flex items-center justify-center font-bold text-white shadow-lg">
              S
            </div>
            <span className="text-2xl font-display font-bold text-white tracking-tight">
              Savett<span className="text-cyan-400">.cc</span>
            </span>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-white/80">
            <a href="#" className="hover:text-white transition-colors">Hoyga</a>
            <a href="#" className="hover:text-white transition-colors">Ku saabsan</a>
            <a href="#" className="hover:text-white transition-colors">Nala soo xiriir</a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow container max-w-7xl mx-auto px-4 py-12 md:py-20 flex flex-col items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center w-full max-w-3xl mx-auto space-y-6 mb-12"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold text-white leading-tight drop-shadow-md">
            Soo dejiyaha <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">TikTok</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100/80 font-medium max-w-2xl mx-auto">
            Soo dejiso oo keydi fiidiyowyada TikTok iyada oo aan lahayn Watermark. 
            Si fudud, dhakhso ah, oo bilaash ah.
          </p>
        </motion.div>

        {/* Input Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-2xl mx-auto"
        >
          <div className="glass-card p-2 md:p-3 rounded-[1.5rem] relative z-10">
            <form onSubmit={handleSubmit(onSubmit)} className="relative flex flex-col md:flex-row gap-2">
              <div className="relative flex-grow">
                <input
                  {...register("url")}
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="Ku dheji URL-ka fiidiyowga TikTok halkan..."
                  className="w-full h-14 md:h-16 pl-6 pr-24 rounded-xl md:rounded-2xl border-2 border-transparent bg-white text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-cyan-500/50 focus:ring-4 focus:ring-cyan-500/20 text-lg shadow-inner transition-all"
                />
                <PasteButton onPaste={handlePaste} />
              </div>
              
              <Button 
                type="submit" 
                disabled={isPending}
                className="h-14 md:h-16 px-8 rounded-xl md:rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-lg shadow-lg hover:shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed min-w-[140px]"
              >
                {isPending ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <>
                    <Search className="w-5 h-5 mr-2" />
                    Raadi
                  </>
                )}
              </Button>
            </form>
          </div>
          
          {errors.url && (
            <motion.p 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="text-red-300 text-sm mt-3 ml-4 font-medium"
            >
              {errors.url.message}
            </motion.p>
          )}

          {error && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-red-500/10 border border-red-500/30 text-red-200 p-4 rounded-xl mt-4 text-center"
            >
              Ma awoodno inaan helno fiidiyowga. Fadlan hubi URL-ka oo isku day mar kale.
            </motion.div>
          )}
        </motion.div>

        {/* Results Area */}
        <AnimatePresence mode="wait">
          {result && (
            <VideoResult key={result.id} data={result} />
          )}
        </AnimatePresence>

        {/* Features Grid */}
        <Features />

        {/* Info Text */}
        <div className="max-w-4xl mx-auto text-center space-y-8 text-white/70 py-12 border-t border-white/5">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white">Sida loo soo dejiyo fiidiyowyada TikTok?</h2>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="space-y-2">
              <span className="text-4xl font-display font-bold text-white/10">01</span>
              <h4 className="font-bold text-white">Raadi Fiidiyowga</h4>
              <p className="text-sm leading-relaxed">Fur app-ka TikTok oo raadi fiidiyowga aad rabto inaad soo dejiso.</p>
            </div>
            <div className="space-y-2">
              <span className="text-4xl font-display font-bold text-white/10">02</span>
              <h4 className="font-bold text-white">Nuqul Link-iga</h4>
              <p className="text-sm leading-relaxed">Guji "Share" oo dooro "Copy Link". Ka dibna ku dheji sanduuqa sare.</p>
            </div>
            <div className="space-y-2">
              <span className="text-4xl font-display font-bold text-white/10">03</span>
              <h4 className="font-bold text-white">Soo Dejiso</h4>
              <p className="text-sm leading-relaxed">Guji badhanka "Raadi" oo sug inta uu ka soo baxayo, kadibna guji "Download".</p>
            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="w-full py-8 bg-black/20 border-t border-white/5 text-center text-white/40 text-sm">
        <p>&copy; {new Date().getFullYear()} Savett.cc Clone. Xuquuqda oo dhan way dhowran tahay.</p>
      </footer>
    </div>
  );
}
