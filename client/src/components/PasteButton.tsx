import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Clipboard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PasteButtonProps {
  onPaste: (text: string) => void;
}

export function PasteButton({ onPaste }: PasteButtonProps) {
  const [isSupported] = useState(() => !!navigator.clipboard?.readText);
  const { toast } = useToast();

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      onPaste(text);
      toast({
        title: "Waa la dhejiyay!",
        description: "URL-ka si guul leh ayaa loo soo qaatay.",
      });
    } catch (error) {
      console.error("Paste failed:", error);
      toast({
        variant: "destructive",
        title: "Khalad",
        description: "Fadlan gacanta ku geli URL-ka.",
      });
    }
  };

  if (!isSupported) return null;

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={handlePaste}
      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors h-8 px-3 rounded-lg flex items-center gap-2"
    >
      <Clipboard className="w-4 h-4" />
      <span className="hidden sm:inline font-medium">Ku dheji</span>
    </Button>
  );
}
