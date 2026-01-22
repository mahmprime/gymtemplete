import { Dumbbell, Users, Heart, Trophy } from "lucide-react";

const About = () => {
  const benefits = [
    {
      icon: Dumbbell,
      title: "Premium Equipment",
      description: "State-of-the-art machines and free weights for every goal",
    },
    {
      icon: Users,
      title: "Expert Trainers",
      description: "Certified professionals dedicated to your success",
    },
    {
      icon: Heart,
      title: "Friendly Community",
      description: "A supportive environment where everyone belongs",
    },
    {
      icon: Trophy,
      title: "Proven Results",
      description: "Thousands of members achieving their fitness goals",
    },
  ];

  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-gym">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <p className="font-heading text-primary text-sm uppercase tracking-widest mb-4">
              About IronFit
            </p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold uppercase mb-6">
              More Than Just
              <br />
              <span className="text-primary">A Gym</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              At IronFit, we believe fitness is a journey, not a destination. Since 2015, 
              we've helped thousands of members across Manchester transform their lives 
              through personalised training, expert guidance, and an unbeatable community spirit.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Whether you're a complete beginner or a seasoned athlete, our doors are open 
              7 days a week with flexible hours to fit your lifestyle. Join us and discover 
              why we're rated the #1 gym in Manchester.
            </p>
            <a href="#book" className="btn-hero-primary inline-flex">
              Start Your Journey
            </a>
          </div>

          {/* Benefits Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="gym-card border border-border hover:border-primary/50 transition-colors"
              >
                <benefit.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-heading text-xl font-bold uppercase mb-2">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
