import { Phone, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-gym.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      {/* Content */}
      <div className="relative container-gym pt-20 pb-16">
        <div className="max-w-3xl">
          <p className="font-heading text-primary text-lg md:text-xl uppercase tracking-widest mb-4 animate-fade-up">
            Manchester's Premier Fitness Destination
          </p>
          
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold uppercase leading-none mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Transform
            <br />
            <span className="text-primary">Your Body</span>
            <br />
            & Mind
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Join Manchester's most results-driven gym. Expert trainers, premium equipment, and a community that pushes you to achieve your best.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <a href="#book" className="btn-hero-primary animate-pulse-glow">
              Book Free Trial
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="tel:+4402079460958" className="btn-hero-outline">
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-border/30 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <div>
              <span className="font-heading text-3xl md:text-4xl font-bold text-foreground">2,500+</span>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Active Members</p>
            </div>
            <div>
              <span className="font-heading text-3xl md:text-4xl font-bold text-foreground">15+</span>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Expert Trainers</p>
            </div>
            <div>
              <span className="font-heading text-3xl md:text-4xl font-bold text-foreground">50+</span>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Weekly Classes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
