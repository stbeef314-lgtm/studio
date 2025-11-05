import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Stark Lite",
    price: "Free",
    features: ["Basic chat", "20 daily requests", "Starter automations", "Basic AI workflows", "No custom logic", "Community support"],
    highlighted: false,
  },
  {
    name: "Stark Core",
    price: "R520",
    priceSuffix: "/ month",
    features: ["100 daily requests", "Faster model", "Basic workflow builder", "Simple API actions", "Starter templates", "Email support"],
    highlighted: false,
  },
  {
    name: "Stark Pro",
    price: "R1800",
    priceSuffix: "/ month",
    features: ["Unlimited requests", "Advanced workflow automation", "Multi-step logic & conditionals", "API integrations", "Database actions", "Personal workspace"],
    highlighted: true,
  },
  {
    name: "Stark Creator Suite",
    price: "R3600",
    priceSuffix: "/ month",
    features: ["Everything in Pro", "AI content generation", "Social media autopilot", "Image generation", "SEO workflow builder", "Brand kits & templates"],
    highlighted: false,
  },
  {
    name: "Stark Enterprise",
    price: "Custom",
    features: ["Everything in Creator", "Multi-user teams", "Full API access & database builder", "Advanced logic flows", "Real-time syncing", "Business-grade optimization"],
    highlighted: false,
  },
  {
    name: "Stark APEX",
    price: "Ultimate",
    features: ["Unlimited everything", "Highest intelligence model", "Fully autonomous agent mode", "Custom-built workflows", "Real-time voice assistant", "Priority human support"],
    highlighted: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Choose Your Intelligence Level</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Scalable plans designed for everyone, from individuals to enterprise teams.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <div key={tier.name} className={cn("rounded-2xl", tier.highlighted && "p-1 bg-gradient-to-br from-primary to-accent")}>
              <Card className={cn("h-full flex flex-col bg-card/95 transition-colors hover:bg-black", tier.highlighted && "bg-background")}>
                <CardHeader>
                  <CardTitle>{tier.name}</CardTitle>
                  <CardDescription>
                    <span className="text-3xl font-bold text-foreground">{tier.price}</span>
                    {tier.priceSuffix && <span className="text-muted-foreground">{tier.priceSuffix}</span>}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <ul className="space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <Check className="w-4 h-4 mr-2 text-accent" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" variant={tier.highlighted ? "default" : "outline"}>
                    Choose Plan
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
