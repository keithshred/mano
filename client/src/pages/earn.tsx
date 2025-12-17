import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Palette, Wallet, ArrowLeft, TrendingUp, Clock, Coins, Shield, Heart, Sparkles } from "lucide-react";

interface WalletArtwork {
  id: string;
  mood: string;
  sentiment: string;
  colors: string[];
  intensity: number;
  createdAt: string;
  tokensEarned: number;
}

interface WalletStats {
  totalArtworks: number;
  totalTokens: number;
  currentStreak: number;
  emotionalGrowth: string;
}

export default function Earn() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const { data: walletArtworks, isLoading: artworksLoading } = useQuery<WalletArtwork[]>({
    queryKey: ['/api/wallet/artworks', walletAddress],
    queryFn: async () => {
      const res = await fetch(`/api/wallet/artworks?address=${walletAddress}`);
      if (!res.ok) throw new Error('Failed to fetch artworks');
      return res.json();
    },
    enabled: !!walletAddress,
  });

  const { data: walletStats } = useQuery<WalletStats>({
    queryKey: ['/api/wallet/stats', walletAddress],
    queryFn: async () => {
      const res = await fetch(`/api/wallet/stats?address=${walletAddress}`);
      if (!res.ok) throw new Error('Failed to fetch stats');
      return res.json();
    },
    enabled: !!walletAddress,
  });

  const connectWallet = async () => {
    setIsConnecting(true);
    
    try {
      if (typeof window !== 'undefined' && (window as any).ethereum) {
        const accounts = await (window as any).ethereum.request({ 
          method: 'eth_requestAccounts' 
        });
        if (accounts.length > 0) {
          setWalletAddress(accounts[0]);
        }
      } else {
        alert('Please install a Web3 wallet like MetaMask to connect.');
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const createGradientStyle = (colors: string[]) => {
    if (!colors || colors.length === 0) return { background: '#666' };
    return {
      background: `linear-gradient(135deg, ${colors.slice(0, 3).join(', ')})`
    };
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Palette className="text-primary-foreground" size={16} />
            </div>
            <h1 className="text-xl font-semibold text-foreground">Mano: An Anonymous Space for Men</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-home">
              Home
            </Link>
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-gallery">
              Gallery
            </Link>
            <Link href="/earn" className="text-foreground font-medium transition-colors" data-testid="nav-earn">
              Earn
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors mb-4" data-testid="link-back-home">
            <ArrowLeft size={16} className="mr-2" />
            Back to Home
          </Link>
          <h2 className="text-4xl font-serif text-foreground mb-4">Earn Tokens for Your Journey</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Connect your wallet to track your emotional evolution and earn tokens for each expression. 
            Your journey toward strength, purpose, and peace has value.
          </p>
        </div>

        {!walletAddress ? (
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wallet className="text-primary" size={24} />
                  Connect Your Wallet
                </CardTitle>
                <CardDescription>
                  Opt-in to track your emotional journey and earn MANO tokens. 
                  Your wallet address is pseudonymous - no personal information required.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Shield className="text-primary mt-1" size={20} />
                    <div>
                      <p className="font-medium text-foreground">Still Anonymous</p>
                      <p className="text-sm text-muted-foreground">Wallet addresses aren't tied to your name or identity</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Coins className="text-primary mt-1" size={20} />
                    <div>
                      <p className="font-medium text-foreground">Earn MANO Tokens</p>
                      <p className="text-sm text-muted-foreground">Receive tokens for each expression you share</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <TrendingUp className="text-primary mt-1" size={20} />
                    <div>
                      <p className="font-medium text-foreground">Track Your Evolution</p>
                      <p className="text-sm text-muted-foreground">See your emotional journey visualized over time</p>
                    </div>
                  </div>
                </div>
                
                <Button 
                  onClick={connectWallet}
                  disabled={isConnecting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  data-testid="button-connect-wallet"
                >
                  {isConnecting ? 'Connecting...' : 'Connect Wallet'}
                </Button>
                
                <p className="text-xs text-muted-foreground text-center">
                  By connecting, you agree to have your artwork timestamped on-chain. 
                  You can disconnect at any time.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-muted/30 border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="text-accent" size={24} />
                  How It Works
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">1</div>
                    <div>
                      <p className="font-medium text-foreground">Connect Once</p>
                      <p className="text-sm text-muted-foreground">Link your wallet to your Mano experience</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">2</div>
                    <div>
                      <p className="font-medium text-foreground">Share Your Thoughts</p>
                      <p className="text-sm text-muted-foreground">Continue expressing yourself as usual</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">3</div>
                    <div>
                      <p className="font-medium text-foreground">Earn Automatically</p>
                      <p className="text-sm text-muted-foreground">Tokens are credited for each expression</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">4</div>
                    <div>
                      <p className="font-medium text-foreground">Watch Your Growth</p>
                      <p className="text-sm text-muted-foreground">See your emotional evolution unfold</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <>
            <Card className="bg-card border-border mb-8">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Wallet className="text-primary" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Connected Wallet</p>
                      <p className="font-mono text-foreground" data-testid="text-wallet-address">{formatAddress(walletAddress)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">MANO Balance</p>
                      <p className="text-2xl font-bold text-primary" data-testid="text-token-balance">
                        {walletStats?.totalTokens || 0} <span className="text-sm font-normal">MANO</span>
                      </p>
                    </div>
                    <Button 
                      variant="outline" 
                      onClick={disconnectWallet}
                      data-testid="button-disconnect-wallet"
                    >
                      Disconnect
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="bg-muted/30">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <Heart className="text-primary" size={24} />
                  </div>
                  <p className="text-3xl font-bold text-foreground" data-testid="stat-total-artworks">
                    {walletStats?.totalArtworks || 0}
                  </p>
                  <p className="text-sm text-muted-foreground">Expressions Shared</p>
                </CardContent>
              </Card>
              <Card className="bg-muted/30">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                    <Clock className="text-accent" size={24} />
                  </div>
                  <p className="text-3xl font-bold text-foreground" data-testid="stat-current-streak">
                    {walletStats?.currentStreak || 0}
                  </p>
                  <p className="text-sm text-muted-foreground">Day Streak</p>
                </CardContent>
              </Card>
              <Card className="bg-muted/30">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-3">
                    <TrendingUp className="text-secondary-foreground" size={24} />
                  </div>
                  <p className="text-3xl font-bold text-foreground" data-testid="stat-emotional-growth">
                    {walletStats?.emotionalGrowth || 'Growing'}
                  </p>
                  <p className="text-sm text-muted-foreground">Emotional Trend</p>
                </CardContent>
              </Card>
            </div>

            <div className="mb-8">
              <h3 className="text-2xl font-serif text-foreground mb-6">Your Emotional Evolution</h3>
              <p className="text-muted-foreground mb-6">
                Each artwork represents a moment in your journey. Watch how your emotional landscape evolves over time.
              </p>
              
              {artworksLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Card key={i} className="overflow-hidden">
                      <div className="h-32 bg-muted animate-pulse" />
                      <CardContent className="p-3">
                        <div className="h-4 bg-muted animate-pulse rounded w-20" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : walletArtworks && walletArtworks.length > 0 ? (
                <div className="space-y-4">
                  <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
                    {walletArtworks.map((artwork, index) => (
                      <div key={artwork.id} className="relative flex gap-4 pb-8" data-testid={`artwork-timeline-${artwork.id}`}>
                        <div className="relative z-10 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                          <span className="text-xs text-primary-foreground font-medium">{index + 1}</span>
                        </div>
                        <Card className="flex-1 overflow-hidden">
                          <div className="flex">
                            <div 
                              className="w-24 h-24 md:w-32 md:h-32"
                              style={createGradientStyle(artwork.colors)}
                            />
                            <CardContent className="p-4 flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <Badge variant="secondary" className="mb-1">{artwork.mood}</Badge>
                                  <p className="text-xs text-muted-foreground">{getTimeAgo(artwork.createdAt)}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-lg font-bold text-primary">+{artwork.tokensEarned}</p>
                                  <p className="text-xs text-muted-foreground">MANO</p>
                                </div>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                Intensity: {artwork.intensity}% • {artwork.sentiment}
                              </p>
                            </CardContent>
                          </div>
                        </Card>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <Card className="bg-muted/30">
                  <CardContent className="p-12 text-center">
                    <Heart className="text-muted-foreground mx-auto mb-4" size={48} />
                    <h4 className="text-lg font-medium text-foreground mb-2">No expressions yet</h4>
                    <p className="text-muted-foreground mb-6">
                      Share your first thought to start earning MANO tokens and tracking your journey.
                    </p>
                    <Link href="/">
                      <Button className="bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-share-first">
                        Share Your First Expression
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )}
            </div>
          </>
        )}

        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Shield className="text-primary" size={32} />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-xl font-medium text-foreground mb-2">Your Privacy Matters</h4>
                <p className="text-muted-foreground">
                  Wallet connection is entirely optional. The core Mano experience remains completely anonymous. 
                  Token rewards are a bonus for those who choose to participate - not a requirement for healing.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <footer className="border-t border-border bg-muted/30 py-8 px-4 mt-12">
        <div className="container mx-auto max-w-6xl text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Mano. Creating safe spaces for authentic expression.
          </p>
        </div>
      </footer>
    </div>
  );
}
