import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type ProcessVideoInput, type ProcessVideoResponse } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useProcessVideo() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ProcessVideoInput) => {
      // Validate locally first using the shared schema if needed, but api.process handles it
      const res = await fetch(api.downloads.process.path, {
        method: api.downloads.process.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to process video");
      }

      // We manually parse the response with Zod to ensure type safety
      return api.downloads.process.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      // Invalidate the downloads list so the new download (if tracked) shows up
      queryClient.invalidateQueries({ queryKey: [api.downloads.list.path] });
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Khalad ayaa dhacay (Error)",
        description: error.message,
      });
    },
  });
}

export function useDownloads() {
  return useQuery({
    queryKey: [api.downloads.list.path],
    queryFn: async () => {
      const res = await fetch(api.downloads.list.path);
      if (!res.ok) throw new Error("Failed to fetch history");
      return api.downloads.list.responses[200].parse(await res.json());
    },
  });
}
