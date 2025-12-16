import { useState, useRef, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ExpressionForm } from "@/components/expression-form";
import { ArtworkCanvas } from "@/components/artwork-canvas";
import { GallerySection } from "@/components/gallery-section";
import { SupportWidget } from "@/components/support-widget";
import { useToast } from "@/hooks/use-toast";
import { Palette, Heart, Shield, Brain, Phone, MessageCircle, Book, Download, Share, Users } from "lucide-react";

interface Stats {
  artworksCreated: number;
  thoughtsShared: number;
  countriesReached: number;
}

export default function Home() {
  const { toast } = useToast();
  const expressRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);

  const { data: stats } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  const scrollToSection = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Palette className="text-primary-foreground" size={16} />
            </div>
            <h1 className="text-xl font-semibold text-foreground">Doug: An Anonymous Space for Men</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => scrollToSection(expressRef)}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-express"
            >
              Express
            </button>
            <button
              onClick={() => scrollToSection(galleryRef)}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-gallery"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection(aboutRef)}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-about"
            >
              About
            </button>
          </nav>
        </div>
      </header>
      {/* Hero Section */}
      <section className="py-16 px-4 text-center gentle-fade">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl md:text-6xl font-light text-foreground mb-6 font-serif">
            Transform Your <span className="text-primary">Thoughts</span> Into Art
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            A safe, anonymous space to express your inner world. Share what's on your mind and watch it become something beautiful.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              onClick={() => scrollToSection(expressRef)}
              className="bg-primary text-primary-foreground px-8 py-3 font-medium hover:bg-primary/90"
              data-testid="button-start-expressing"
            >
              Start Expressing
            </Button>
            <Button
              variant="outline"
              onClick={() => scrollToSection(galleryRef)}
              className="border-border text-foreground px-8 py-3 font-medium hover:bg-muted"
              data-testid="button-view-gallery"
            >
              View Gallery
            </Button>
          </div>
        </div>
      </section>
      {/* Expression Section */}
      <section ref={expressRef} className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-serif text-foreground mb-4">Express Yourself</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Share what's on your mind. Your thoughts are safe here and will be transformed into unique artwork that reflects your inner experience.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <ExpressionForm />
            <div className="space-y-6">
              <ArtworkCanvas />
              <Card className="bg-muted">
                <CardContent className="p-4">
                  <h5 className="font-medium text-foreground mb-2">About Your Artwork</h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Your artwork will reflect the emotional depth and complexity of your thoughts through carefully chosen colors, forms, and patterns.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      {/* Stats Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary" data-testid="stat-artworks">
                {stats?.artworksCreated.toLocaleString() || "Loading..."}
              </div>
              <p className="text-sm text-muted-foreground">Artworks Created</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-accent" data-testid="stat-thoughts">
                {stats?.thoughtsShared.toLocaleString() || "Loading..."}
              </div>
              <p className="text-sm text-muted-foreground">Thoughts Shared</p>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-secondary-foreground" data-testid="stat-countries">
                {stats?.countriesReached || "Loading..."}
              </div>
              <p className="text-sm text-muted-foreground">Countries Reached</p>
            </div>
          </div>
        </div>
      </section>
      {/* Gallery Section */}
      <section ref={galleryRef}>
        <GallerySection />
      </section>
      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-serif text-foreground mb-4">A Safe Space for Expression</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Designed specifically to support authentic emotional expression without judgment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Shield className="text-primary" size={32} />
              </div>
              <h4 className="text-lg font-medium text-foreground">Completely Anonymous</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                No accounts, no tracking, no judgment. Share your thoughts freely without any digital footprint.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto">
                <Brain className="text-accent" size={32} />
              </div>
              <h4 className="text-lg font-medium text-foreground">Thoughtful Analysis</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Advanced sentiment analysis honors the complexity of male emotional expression with nuanced understanding.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto">
                <Heart className="text-secondary-foreground" size={32} />
              </div>
              <h4 className="text-lg font-medium text-foreground">Validation Through Art</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Every feeling creates something beautiful, reinforcing that your emotional experience has value.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* About Section */}
      <section ref={aboutRef} className="py-16 px-4 bg-card">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-serif text-foreground mb-6">Why Thoughtscape Exists</h3>
            <div className="prose prose-lg mx-auto text-muted-foreground">
              <p className="mb-6 leading-relaxed">
                Society often expects men to bottle up emotions, but authentic expression is essential for mental health. 
                Thoughtscape creates a judgment-free environment where vulnerability becomes visual beauty.
              </p>
              <p className="leading-relaxed">
                Every thought you share contributes to a larger understanding of the human experience, 
                helping break down barriers around emotional expression while maintaining complete privacy.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h4 className="text-xl font-medium text-foreground">How It Works</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">1</div>
                  <div>
                    <p className="font-medium text-foreground">Share Your Thoughts</p>
                    <p className="text-sm text-muted-foreground">Write about what's on your mind in our secure, private input.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs font-medium">2</div>
                  <div>
                    <p className="font-medium text-foreground">AI Creates Art</p>
                    <p className="text-sm text-muted-foreground">Our system analyzes emotional nuance and generates unique visual artwork.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-xs font-medium">3</div>
                  <div>
                    <p className="font-medium text-foreground">Join the Gallery</p>
                    <p className="text-sm text-muted-foreground">Your anonymous artwork joins our collective emotional landscape.</p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="bg-muted/50">
              <CardContent className="p-8">
                <div className="text-center space-y-4">
                  <MessageCircle className="text-3xl text-accent mx-auto" size={48} />
                  <blockquote className="text-lg font-serif text-foreground italic">
                    "Finally, a place where I can be honest about how I'm feeling without worrying about how others will react."
                  </blockquote>
                  <div className="text-sm text-muted-foreground">- Anonymous User</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary/5">
        <div className="container mx-auto max-w-4xl text-center">
          <h3 className="text-3xl font-serif text-foreground mb-4">Ready to Express Yourself?</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of others who have found peace in authentic expression. Your thoughts matter, and they're beautiful.
          </p>
          <Button
            onClick={() => scrollToSection(expressRef)}
            className="bg-primary text-primary-foreground px-8 py-4 text-lg font-medium hover:bg-primary/90"
            data-testid="button-create-first-artwork"
          >
            Create Your First Artwork
          </Button>
        </div>
      </section>
      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                  <Palette className="text-primary-foreground" size={12} />
                </div>
                <span className="font-semibold text-foreground">Thoughtscape</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Transforming thoughts into art, one expression at a time.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-medium text-foreground">Resources</h5>
              <div className="space-y-2">
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Mental Health Support</a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Crisis Resources</a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Community Guidelines</a>
              </div>
            </div>

            <div className="space-y-3">
              <h5 className="font-medium text-foreground">About</h5>
              <div className="space-y-2">
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Our Mission</a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Terms of Service</a>
              </div>
            </div>

            <div className="space-y-3">
              <h5 className="font-medium text-foreground">Connect</h5>
              <div className="space-y-2">
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Contact Support</a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Feedback</a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Newsletter</a>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2024 Thoughtscape. Creating safe spaces for authentic expression.
            </p>
          </div>
        </div>
      </footer>
      <SupportWidget />
    </div>
  );
}
