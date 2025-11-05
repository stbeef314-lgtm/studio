import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bot, Workflow, AppWindow, Plug, Palette, BrainCircuit, Mic, Database } from "lucide-react";

const features = [
  {
    icon: <Bot className="w-8 h-8 text-accent" />,
    title: "Autonomous Automation",
    description: "Execute complex, multi-step tasks and workflows with full autonomy."
  },
  {
    icon: <Workflow className="w-8 h-8 text-accent" />,
    title: "Instant Workflow Builder",
    description: "Visually design and deploy powerful automations in seconds."
  },
  {
    icon: <AppWindow className="w-8 h-8 text-accent" />,
    title: "AI App Creation",
    description: "Generate functional backends and AI-powered applications with no code."
  },
  {
    icon: <Plug className="w-8 h-8 text-accent" />,
    title: "Seamless API Integrations",
    description: "Connect to any service or platform with a comprehensive integration layer."
  },
  {
    icon: <Palette className="w-8 h-8 text-accent" />,
    title: "Content Studio",
    description: "Leverage AI for high-impact design, copy, and content strategy."
  },
  {
    icon: <BrainCircuit className="w-8 h-8 text-accent" />,
    title: "Smart Logic Builder",
    description: "Implement sophisticated business logic with an intuitive, visual interface."
  },
  {
    icon: <Mic className="w-8 h-8 text-accent" />,
    title: "Voice + Text Interaction",
    description: "Interact with your digital intelligence through natural language, spoken or written."
  },
  {
    icon: <Database className="w-8 h-8 text-accent" />,
    title: "Advanced Memory Engine",
    description: "Benefit from a system that learns, remembers, and adapts to your needs."
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 md:py-28">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Limitless Capability</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore the core features that make Stark AI the ultimate personal intelligence.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-background/50 backdrop-blur-sm border-border/10 transition-all duration-300 hover:border-accent/50 hover:scale-105 hover:bg-background/70">
              <CardHeader>
                <div className="mb-4">{feature.icon}</div>
                <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
                <CardDescription className="pt-2">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
