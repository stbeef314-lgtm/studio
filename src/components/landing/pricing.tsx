'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/hooks/use-toast";

const tiers = [
  {
    name: "Stark Lite",
    price: "R270",
    priceSuffix: "/ month",
    features: ["50 daily requests", "Standard model", "Basic workflow actions", "Email support"],
    highlighted: false,
  },
  {
    name: "Stark Core",
    price: "R360",
    priceSuffix: "/ month",
    features: ["150 daily requests", "Faster model", "Simple workflow builder", "Simple API actions", "Starter templates"],
    highlighted: false,
  },
  {
    name: "Stark Pro",
    price: "R750",
    priceSuffix: "/ month",
    features: ["Unlimited requests", "Advanced workflow automation", "Multi-step logic & conditionals", "API integrations", "Database actions", "Personal workspace"],
    highlighted: true,
  },
  {
    name: "Stark Creator Suite",
    price: "R1500",
    priceSuffix: "/ month",
    features: ["Everything in Pro", "AI content generation", "Social media autopilot", "Image generation", "SEO workflow builder", "Brand kits & templates"],
    highlighted: false,
  },
  {
    name: "Stark Website",
    price: "R3200",
    priceSuffix: " once-off",
    features: ["Full website design", "AI-powered content", "Deployment & hosting setup", "Mobile responsive", "SEO optimized", "30-day support"],
    highlighted: false,
  },
  {
    name: "Stark APEX",
    price: "R5000",
    priceSuffix: "/ month",
    features: ["Unlimited everything", "Highest intelligence model", "Fully autonomous agent mode", "Custom-built workflows", "Real-time voice assistant", "Priority human support"],
    highlighted: false,
  },
];

const Pricing = () => {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (tier: typeof tiers[0]) => {
    addToCart({ ...tier, quantity: 1 });
    toast({
      title: "Added to Cart",
      description: `${tier.name} has been added to your cart.`,
      action: (
        <Button variant="ghost" size="sm" asChild>
          <a href="/checkout">View Cart</a>
        </Button>
      )
    });
  };

  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Choose Your Intelligence Level</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Scalable plans designed for everyone, from individuals to enterprise teams.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => (
            <div 
              key={tier.name} 
              className={cn(
                "rounded-2xl transition-all duration-300",
                tier.highlighted ? "p-1 bg-gradient-to-br from-primary to-accent shadow-2xl" : "shadow-lg"
              )}
            >
              <Card 
                className={cn(
                  "h-full flex flex-col bg-background/50 backdrop-blur-md border border-white/10 transition-all duration-300",
                  tier.highlighted ? "bg-background/80" : "hover:bg-background/70 hover:scale-105"
                )}
              >
                <CardHeader className="border-b border-white/10">
                  <CardTitle className="text-2xl font-bold tracking-tight bg-gradient-to-br from-white to-zinc-400 bg-clip-text text-transparent">
                    {tier.name}
                  </CardTitle>
                  <CardDescription className="pt-2">
                    <span className="text-4xl font-black text-white">{tier.price}</span>
                    {tier.priceSuffix && <span className="text-muted-foreground text-base font-normal">{tier.priceSuffix}</span>}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow pt-6">
                  <ul className="space-y-4">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <Check className="w-5 h-5 mr-3 text-accent flex-shrink-0 mt-1" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="p-6 mt-auto">
                  <Button 
                    className="w-full text-lg py-6" 
                    variant={tier.highlighted ? "default" : "outline"}
                    size="lg"
                    onClick={() => handleAddToCart(tier)}
                  >
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Add to Cart
                  </Button>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
