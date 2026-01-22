import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "David Williams",
      role: "Lost 25kg in 6 months",
      content: "IronFit completely changed my life. The trainers are incredible and the community keeps you motivated. I've never felt stronger or healthier!",
      rating: 5,
    },
    {
      name: "Rebecca Chen",
      role: "Member for 2 years",
      content: "Best gym in Manchester, hands down. The equipment is top-notch, the classes are amazing, and the atmosphere is so welcoming. Worth every penny.",
      rating: 5,
    },
    {
      name: "Michael O'Brien",
      role: "Gained 10kg muscle",
      content: "As a busy professional, I needed a gym that fits my schedule. IronFit's 24/7 access and personal training have helped me achieve results I never thought possible.",
      rating: 5,
    },
  ];

  return (
    <section className="section-padding bg-background">
      <div className="container-gym">
        <div className="text-center mb-12 md:mb-16">
          <p className="font-heading text-primary text-sm uppercase tracking-widest mb-4">
            Success Stories
          </p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold uppercase">
            What Our Members <span className="text-primary">Say</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="gym-card border border-border relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/20" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="border-t border-border pt-4">
                <p className="font-heading font-bold text-foreground">{testimonial.name}</p>
                <p className="text-primary text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
