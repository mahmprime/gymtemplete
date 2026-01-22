import { Star, Users, Clock, MapPin } from "lucide-react";

const TrustBar = () => {
  const trustItems = [
    {
      icon: Star,
      value: "4.9",
      label: "Google Reviews",
      sublabel: "500+ Reviews",
    },
    {
      icon: Users,
      value: "2,500+",
      label: "Active Members",
      sublabel: "Growing Daily",
    },
    {
      icon: Clock,
      value: "7 Days",
      label: "Open Weekly",
      sublabel: "5am - 11pm",
    },
    {
      icon: MapPin,
      value: "Manchester",
      label: "City Centre",
      sublabel: "Easy Access",
    },
  ];

  return (
    <section className="bg-secondary py-8 border-y border-border">
      <div className="container-gym">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {trustItems.map((item, index) => (
            <div key={index} className="trust-item">
              <item.icon className="w-6 h-6 text-primary mb-2" />
              <span className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                {item.value}
              </span>
              <span className="text-sm text-foreground font-medium">{item.label}</span>
              <span className="text-xs text-muted-foreground">{item.sublabel}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
