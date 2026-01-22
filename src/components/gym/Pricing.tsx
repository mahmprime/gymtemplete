import { Check } from "lucide-react";

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: 29,
      period: "per month",
      description: "Perfect for those just starting out",
      features: [
        "Full gym access",
        "Locker room access",
        "Basic fitness assessment",
        "Mobile app access",
      ],
      popular: false,
    },
    {
      name: "Standard",
      price: 49,
      period: "per month",
      description: "Our most popular membership",
      features: [
        "Everything in Basic",
        "Unlimited group classes",
        "1 PT session per month",
        "Nutrition consultation",
        "Guest passes (2/month)",
        "Sauna & steam room",
      ],
      popular: true,
    },
    {
      name: "Premium",
      price: 79,
      period: "per month",
      description: "For serious fitness enthusiasts",
      features: [
        "Everything in Standard",
        "4 PT sessions per month",
        "Priority class booking",
        "Personalised meal plan",
        "Recovery zone access",
        "Free parking",
        "Towel service",
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="section-padding bg-background">
      <div className="container-gym">
        <div className="text-center mb-12 md:mb-16">
          <p className="font-heading text-primary text-sm uppercase tracking-widest mb-4">
            Membership Options
          </p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold uppercase mb-4">
            Choose Your <span className="text-primary">Plan</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            No contracts, no hidden fees. Cancel anytime. All memberships include a free trial session.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`pricing-card ${plan.popular ? "pricing-card-popular" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground font-heading text-sm uppercase tracking-wider px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="font-heading text-2xl font-bold uppercase mb-2">
                  {plan.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="font-heading text-5xl font-bold text-foreground">£{plan.price}</span>
                  <span className="text-muted-foreground">/{plan.period.split(" ")[1]}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-foreground">
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#book"
                className={`w-full text-center ${
                  plan.popular ? "btn-hero-primary" : "btn-hero-outline"
                } py-3`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
