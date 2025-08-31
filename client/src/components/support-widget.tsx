import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Book, HelpCircle } from "lucide-react";

export function SupportWidget() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSupportClick = (type: string) => {
    // In a real app, these would link to actual support resources
    console.log(`Support clicked: ${type}`);
    setIsMenuOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <div className="relative">
        {/* Support Menu */}
        {isMenuOpen && (
          <div className="absolute bottom-16 right-0 mb-2">
            <Card className="shadow-xl border border-border w-64">
              <CardContent className="p-4">
                <h5 className="font-medium text-foreground mb-3">Need Support?</h5>
                <div className="space-y-2">
                  <button
                    onClick={() => handleSupportClick('crisis')}
                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted transition-colors w-full text-left"
                    data-testid="support-crisis-hotline"
                  >
                    <Phone className="text-primary" size={16} />
                    <span className="text-sm text-foreground">Crisis Hotline</span>
                  </button>
                  <button
                    onClick={() => handleSupportClick('chat')}
                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted transition-colors w-full text-left"
                    data-testid="support-chat"
                  >
                    <MessageCircle className="text-accent" size={16} />
                    <span className="text-sm text-foreground">Chat Support</span>
                  </button>
                  <button
                    onClick={() => handleSupportClick('resources')}
                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted transition-colors w-full text-left"
                    data-testid="support-resources"
                  >
                    <Book className="text-secondary-foreground" size={16} />
                    <span className="text-sm text-foreground">Resources</span>
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Support Button */}
        <Button
          onClick={toggleMenu}
          className="w-14 h-14 rounded-full bg-accent text-accent-foreground shadow-lg hover:shadow-xl transition-all duration-300 breathing-animation"
          data-testid="support-toggle"
        >
          <HelpCircle size={24} />
        </Button>
      </div>
    </div>
  );
}
