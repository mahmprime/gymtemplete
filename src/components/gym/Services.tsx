import { Dumbbell, User, Users, Activity, Apple } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Dumbbell,
      title: "Gym Access",
      description: "24/7 access to our fully-equipped gym floor with cardio, weights, and functional training zones.",
      features: ["Free weights", "Cardio machines", "Functional zone"],
    },
    {
      icon: User,
      title: "Personal Training",
      description: "One-on-one sessions with certified trainers to accelerate your results and perfect your form.",
      features: ["Tailored programs", "Nutrition advice", "Progress tracking"],
    },
    {
      icon: Users,
      title: "Group Classes",
      description: "High-energy group sessions including HIIT, spinning, boxing, and more.",
      features: ["50+ classes weekly", "All levels welcome", "Expert instructors"],
    },
    {
      icon: Activity,
      title: "Yoga & Mobility",
      description: "Improve flexibility, reduce stress, and enhance recovery with our yoga and mobility sessions.",
      features: ["Hatha yoga", "Vinyasa flow", "Recovery sessions"],
    },
    {
      icon: Apple,
      title: "Nutrition Guidance",
      description: "Expert nutritional support to complement your training and maximise your results.",
      features: ["Meal planning", "Macro coaching", "Supplement advice"],
    },
  ];

  return (
    <section id="services" className="section-padding bg-secondary">
      <div className="container-gym">
        <div className="text-center mb-12 md:mb-16">
          <p className="font-heading text-primary text-sm uppercase tracking-widest mb-4">
            What We Offer
          </p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold uppercase">
            Our <span className="text-primary">Services</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="gym-card border border-border hover:border-primary/50 transition-all group"
            >
              <service.icon className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading text-2xl font-bold uppercase mb-4">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
