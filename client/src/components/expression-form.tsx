import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useWallet } from "@/lib/wallet-context";
import { Shield, Wallet } from "lucide-react";

interface Artwork {
  id: string;
  sentiment: string;
  mood: string;
  colors: string[];
  intensity: number;
  createdAt: string;
  likes: number;
}

export function ExpressionForm() {
  const [thoughts, setThoughts] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { walletAddress } = useWallet();

  const createArtworkMutation = useMutation({
    mutationFn: async (text: string) => {
      const payload: { text: string; walletAddress?: string } = { text };
      if (walletAddress) {
        payload.walletAddress = walletAddress;
      }
      const res = await apiRequest("POST", "/api/artworks", payload);
      return res.json() as Promise<Artwork>;
    },
    onSuccess: (artwork) => {
      const message = walletAddress 
        ? `Your ${artwork.mood} artwork has been created. You earned tokens!`
        : `Your ${artwork.mood} artwork has been created and added to the gallery.`;
      
      toast({
        title: "Artwork Created",
        description: message,
      });
      setThoughts("");
      
      // Trigger artwork canvas update
      window.dispatchEvent(new CustomEvent('artworkCreated', { detail: artwork }));
      
      // Invalidate galleries to show new artwork
      queryClient.invalidateQueries({ queryKey: ["/api/artworks"] });
      
      // Invalidate wallet queries if wallet is connected
      if (walletAddress) {
        queryClient.invalidateQueries({ queryKey: ["/api/wallet/artworks"] });
        queryClient.invalidateQueries({ queryKey: ["/api/wallet/stats"] });
      }
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create artwork. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (thoughts.trim().length < 10) {
      toast({
        title: "Please share more",
        description: "Tell us a bit more about what's on your mind.",
        variant: "destructive",
      });
      return;
    }
    createArtworkMutation.mutate(thoughts.trim());
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setThoughts(e.target.value);
    // Auto-expand textarea
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 200) + 'px';
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-sm border border-border">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="thoughts" className="text-sm font-medium text-foreground mb-3 block">What do you need to share?</Label>
              <Textarea
                id="thoughts"
                value={thoughts}
                onChange={handleTextareaChange}
                placeholder="I've been feeling..."
                className="min-h-32 resize-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all"
                data-testid="textarea-thoughts"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                {walletAddress ? (
                  <>
                    <Wallet size={12} className="text-primary" />
                    <span className="text-primary">Earning tokens</span> • Wallet connected
                  </>
                ) : (
                  <>
                    <Shield size={12} />
                    Completely anonymous • No data stored
                  </>
                )}
              </p>
              <Button
                type="submit"
                disabled={thoughts.trim().length < 10 || createArtworkMutation.isPending}
                className="bg-primary text-primary-foreground font-medium hover:bg-primary/90 disabled:opacity-50"
                data-testid="button-create-art"
              >
                {createArtworkMutation.isPending ? "Sharing..." : "See My Share"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      {/* Supportive Messaging */}
      <Card className="bg-accent/20 border-accent/30">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <div className="text-accent mt-1">❤️</div>
            <div>
              <h4 className="font-medium text-accent-foreground mb-1">The Masculine Core.</h4>
              <p className="text-sm text-accent-foreground/80">Your feelings are valid but sharing them takes a choice. This space is a rare place to return you closer to the masculine core: strength, vision, leadership, and most of all: love.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
