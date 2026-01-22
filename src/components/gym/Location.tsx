import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Location = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      lines: ["123 Deansgate", "Manchester M3 2BQ", "United Kingdom"],
    },
    {
      icon: Phone,
      title: "Phone",
      lines: ["020 7946 0958"],
      link: "tel:+4402079460958",
    },
    {
      icon: Mail,
      title: "Email",
      lines: ["info@ironfitgym.co.uk"],
      link: "mailto:info@ironfitgym.co.uk",
    },
    {
      icon: Clock,
      title: "Opening Hours",
      lines: ["Mon - Fri: 5am - 11pm", "Sat - Sun: 7am - 9pm"],
    },
  ];

  return (
    <section id="contact" className="section-padding bg-secondary">
      <div className="container-gym">
        <div className="text-center mb-12 md:mb-16">
          <p className="font-heading text-primary text-sm uppercase tracking-widest mb-4">
            Find Us
          </p>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold uppercase">
            Location & <span className="text-primary">Contact</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <div className="aspect-video lg:aspect-auto lg:min-h-[400px] rounded-lg overflow-hidden border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2374.1234567890123!2d-2.2467!3d53.4808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTPCsDI4JzUwLjkiTiAywrAxNCc0OC4xIlc!5e0!3m2!1sen!2suk!4v1234567890123"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "300px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="IronFit Gym Location"
            />
          </div>

          {/* Contact Info */}
          <div className="grid sm:grid-cols-2 gap-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="gym-card border border-border">
                <info.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-heading text-lg font-bold uppercase mb-3">{info.title}</h3>
                {info.lines.map((line, i) => (
                  <p key={i} className="text-muted-foreground">
                    {info.link && i === 0 ? (
                      <a href={info.link} className="hover:text-primary transition-colors">
                        {line}
                      </a>
                    ) : (
                      line
                    )}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
