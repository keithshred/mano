import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { generateArtwork } from "@/lib/artwork-generator";
import { Download, Share2, Palette } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Artwork {
  id: string;
  sentiment: string;
  mood: string;
  colors: string[];
  intensity: number;
  createdAt: string;
  likes: number;
}

export function ArtworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [currentArtwork, setCurrentArtwork] = useState<Artwork | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const handleArtworkCreated = (event: CustomEvent<Artwork>) => {
      setCurrentArtwork(event.detail);
      generateCanvasArtwork(event.detail);
    };

    window.addEventListener('artworkCreated', handleArtworkCreated as EventListener);
    return () => {
      window.removeEventListener('artworkCreated', handleArtworkCreated as EventListener);
    };
  }, []);

  const generateCanvasArtwork = async (artwork: Artwork) => {
    if (!canvasRef.current) return;
    
    setIsGenerating(true);
    try {
      await generateArtwork(canvasRef.current, artwork);
    } catch (error) {
      console.error('Failed to generate artwork:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadArtwork = () => {
    if (!canvasRef.current || !currentArtwork) return;
    
    const link = document.createElement('a');
    link.download = `thoughtscape-${currentArtwork.mood}-${Date.now()}.png`;
    link.href = canvasRef.current.toDataURL();
    link.click();
    
    toast({
      title: "Artwork Downloaded",
      description: "Your artwork has been saved to your device.",
    });
  };

  const shareArtwork = async () => {
    if (!canvasRef.current || !currentArtwork) return;
    
    try {
      if (navigator.share) {
        canvasRef.current.toBlob(async (blob) => {
          if (blob) {
            const file = new File([blob], `thoughtscape-${currentArtwork.mood}.png`, { type: 'image/png' });
            await navigator.share({
              title: 'My Thoughtscape Artwork',
              text: `I created this ${currentArtwork.mood} artwork on Thoughtscape`,
              files: [file],
            });
          }
        });
      } else {
        // Fallback: copy link to clipboard
        await navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Link Copied",
          description: "Share link copied to clipboard.",
        });
      }
    } catch (error) {
      console.error('Failed to share:', error);
      toast({
        title: "Share Failed",
        description: "Unable to share artwork at this time.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="shadow-sm border border-border">
      <CardContent className="p-6">
        <h4 className="text-lg font-medium text-foreground mb-4">Your Artwork</h4>
        <div className="relative">
          <canvas
            ref={canvasRef}
            className={`w-full h-80 rounded-lg bg-muted border border-border ${
              currentArtwork ? 'canvas-glow' : ''
            } ${isGenerating ? 'breathing-animation' : ''}`}
            width={800}
            height={600}
            data-testid="canvas-artwork"
          />
          {!currentArtwork && (
            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <Palette className="mx-auto mb-4 opacity-50" size={48} />
                <p className="text-sm">Your artwork will appear here</p>
              </div>
            </div>
          )}
          {isGenerating && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                <p className="text-sm text-muted-foreground">Creating your artwork...</p>
              </div>
            </div>
          )}
        </div>
        
        {currentArtwork && (
          <div className="mt-4 flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={downloadArtwork}
                className="text-muted-foreground hover:text-foreground"
                data-testid="button-download-artwork"
              >
                <Download size={16} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={shareArtwork}
                className="text-muted-foreground hover:text-foreground"
                data-testid="button-share-artwork"
              >
                <Share2 size={16} />
              </Button>
            </div>
            <span className="text-xs text-muted-foreground">
              Generated {new Date(currentArtwork.createdAt).toLocaleTimeString()}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
