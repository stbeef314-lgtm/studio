import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Stark AI has become the central nervous system for our entire creative process. The level of automation is simply mind-blowing.",
    name: "Alex Rivera",
    title: "CEO, Quantum Dynamics",
    avatar: PlaceHolderImages.find(p => p.id === "testimonial1")?.imageUrl || "https://picsum.photos/seed/futuristic-ceo/100/100"
  },
  {
    quote: "As a solo creator, I'm now operating with the efficiency of a full team. Stark AI handles the busywork, so I can focus on what matters: creating.",
    name: "Jasmine Lee",
    title: "Digital Artist & Creator",
    avatar: PlaceHolderImages.find(p => p.id === "testimonial2")?.imageUrl || "https://picsum.photos/seed/futuristic-creator/100/100"
  },
  {
    quote: "The ability to build and deploy complex logic without writing a line of code has accelerated our development cycle by 10x. It's a game-changer.",
    name: "Kenji Tanaka",
    title: "Lead Engineer, Nova Systems",
    avatar: PlaceHolderImages.find(p => p.id === "testimonial3")?.imageUrl || "https://picsum.photos/seed/futuristic-dev/100/100"
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 md:py-28">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">From the Visionaries</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Hear from leaders and creators who have upgraded their intelligence.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-background/50 backdrop-blur-md border border-white/10 flex flex-col h-full transition-all duration-300 hover:bg-background/70 hover:scale-105">
              <CardContent className="pt-8 flex-grow flex flex-col">
                <Quote className="w-10 h-10 text-accent/50 mb-4" />
                <p className="italic text-muted-foreground text-lg flex-grow">"{testimonial.quote}"</p>
                <div className="flex items-center mt-6 pt-6 border-t border-white/10">
                  <Avatar className="h-12 w-12 border-2 border-accent">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4">
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
