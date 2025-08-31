import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Heart, Download } from "lucide-react";

interface Artwork {
  id: string;
  sentiment: string;
  mood: string;
  colors: string[];
  intensity: number;
  createdAt: string;
  likes: number;
}

const MOOD_FILTERS = ['all', 'peaceful', 'contemplative', 'hopeful', 'reflective', 'grateful', 'determined'];

export function GallerySection() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: artworks = [], isLoading } = useQuery<Artwork[]>({
    queryKey: ["/api/artworks", selectedFilter === 'all' ? undefined : selectedFilter],
    queryKey: selectedFilter === 'all' 
      ? ["/api/artworks"] 
      : ["/api/artworks", { mood: selectedFilter }],
  });

  const likeMutation = useMutation({
    mutationFn: async (artworkId: string) => {
      await apiRequest("POST", `/api/artworks/${artworkId}/like`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/artworks"] });
      toast({
        title: "Support Sent",
        description: "Your support has been sent to this artwork creator.",
      });
    },
  });

  const openArtworkModal = (artwork: Artwork) => {
    setSelectedArtwork(artwork);
    setIsModalOpen(true);
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hour${Math.floor(diffInMinutes / 60) > 1 ? 's' : ''} ago`;
    return `${Math.floor(diffInMinutes / 1440)} day${Math.floor(diffInMinutes / 1440) > 1 ? 's' : ''} ago`;
  };

  const createGradientStyle = (colors: string[]) => {
    if (colors.length < 2) return { backgroundColor: colors[0] || '#ccc' };
    return {
      background: `linear-gradient(135deg, ${colors.join(', ')})`,
    };
  };

  return (
    <section className="py-16 px-4 bg-muted/20">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-serif text-foreground mb-4">Community Gallery</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore the collective emotional landscape. Each piece represents someone's authentic moment of vulnerability and strength.
          </p>
        </div>

        {/* Gallery Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {MOOD_FILTERS.map((filter) => (
            <Button
              key={filter}
              variant={selectedFilter === filter ? "default" : "secondary"}
              size="sm"
              onClick={() => setSelectedFilter(filter)}
              className={selectedFilter === filter 
                ? "bg-primary text-primary-foreground" 
                : "bg-muted text-muted-foreground hover:bg-muted/80"
              }
              data-testid={`filter-${filter}`}
            >
              {filter === 'all' ? 'All Moods' : filter.charAt(0).toUpperCase() + filter.slice(1)}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        {isLoading ? (
          <div className="artwork-grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <div className="h-48 bg-muted animate-pulse" />
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="h-4 bg-muted animate-pulse rounded w-20" />
                    <div className="h-4 bg-muted animate-pulse rounded w-8" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : artworks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No artworks found for this mood. Be the first to create one!</p>
          </div>
        ) : (
          <div className="artwork-grid">
            {artworks.map((artwork) => (
              <Card
                key={artwork.id}
                className="group cursor-pointer overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-border"
                onClick={() => openArtworkModal(artwork)}
                data-testid={`artwork-card-${artwork.id}`}
              >
                <div
                  className="h-48 relative overflow-hidden"
                  style={createGradientStyle(artwork.colors)}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white text-xs bg-black/30 px-2 py-1 rounded">
                    {getTimeAgo(artwork.createdAt)}
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {artwork.mood}
                    </Badge>
                    <div className="flex items-center space-x-1 text-muted-foreground">
                      <Heart size={12} />
                      <span className="text-xs">{artwork.likes}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Button
            variant="outline"
            className="border-border text-foreground font-medium hover:bg-muted"
            data-testid="button-load-more"
          >
            Load More Artworks
          </Button>
        </div>
      </div>

      {/* Artwork Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle>Community Artwork</DialogTitle>
          </DialogHeader>
          
          {selectedArtwork && (
            <div className="space-y-4">
              <div
                className="h-80 rounded-lg canvas-glow"
                style={createGradientStyle(selectedArtwork.colors)}
              />
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Shared {getTimeAgo(selectedArtwork.createdAt)}
                  </span>
                  <Badge className="bg-primary/10 text-primary">
                    {selectedArtwork.mood}
                  </Badge>
                </div>
                
                <p className="text-sm text-muted-foreground leading-relaxed">
                  This artwork reflects themes of {selectedArtwork.sentiment} and emotional {selectedArtwork.mood}. 
                  The flowing patterns and color choices suggest a journey through complex feelings toward understanding.
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center space-x-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => likeMutation.mutate(selectedArtwork.id)}
                      disabled={likeMutation.isPending}
                      className="flex items-center space-x-2 text-muted-foreground hover:text-primary"
                      data-testid="button-like-artwork"
                    >
                      <Heart size={16} />
                      <span>{selectedArtwork.likes}</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-muted-foreground hover:text-foreground"
                      data-testid="button-download-modal"
                    >
                      <Download size={16} />
                    </Button>
                  </div>
                  <Button
                    onClick={() => likeMutation.mutate(selectedArtwork.id)}
                    disabled={likeMutation.isPending}
                    className="bg-primary text-primary-foreground font-medium hover:bg-primary/90"
                    data-testid="button-send-support"
                  >
                    Send Support <Heart className="ml-1" size={16} />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
