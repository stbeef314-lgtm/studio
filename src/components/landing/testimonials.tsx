import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const testimonials = [
  {
    quote: "Stark AI has become the central nervous system for our entire creative process. The level of automation is simply mind-blowing.",
    name: "Alex Rivera",
    title: "CEO, Quantum Dynamics",
    avatar: "https://picsum.photos/seed/futuristic-ceo/100/100"
  },
  {
    quote: "As a solo creator, I'm now operating with the efficiency of a full team. Stark AI handles the busywork, so I can focus on what matters: creating.",
    name: "Jasmine Lee",
    title: "Digital Artist & Creator",
    avatar: "https://picsum.photos/seed/futuristic-creator/100/100"
  },
  {
    quote: "The ability to build and deploy complex logic without writing a line of code has accelerated our development cycle by 10x. It's a game-changer.",
    name: "Kenji Tanaka",
    title: "Lead Engineer, Nova Systems",
    avatar: "https://picsum.photos/seed/futuristic-dev/100/100"
  },
  {
    quote: "Stark AI's enterprise solution gave us the leverage we needed. The multi-user collaboration and real-time syncing are second to none.",
    name: "Sarah Chen",
    title: "Founder, Nexus Innovations",
    avatar: "https://picsum.photos/seed/futuristic-founder/100/100"
  },
  {
    quote: "The 'Creator Suite' is a beast! From concept art to social media posts, it's like having a dedicated marketing and design team on call 24/7.",
    name: "David Ortega",
    title: "Indie Game Developer",
    avatar: "https://picsum.photos/seed/futuristic-gamer/100/100"
  },
  {
    quote: "The APEX model is otherworldly. Having a fully autonomous agent managing my digital presence has freed up my time to focus on long-term strategy.",
    name: "Emily Rodriguez",
    title: "Tech Visionary",
    avatar: "https://picsum.photos/seed/futuristic-visionary/100/100"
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
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="bg-background/50 backdrop-blur-md border border-white/10 flex flex-col h-full transition-all duration-300 hover:bg-background/70 hover:scale-105">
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
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default Testimonials;
