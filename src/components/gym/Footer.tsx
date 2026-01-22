import { Instagram, Facebook, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  const footerLinks = [
    {
      title: "Quick Links",
      links: [
        { label: "About Us", href: "#about" },
        { label: "Services", href: "#services" },
        { label: "Pricing", href: "#pricing" },
        { label: "Trainers", href: "#trainers" },
      ],
    },
    {
      title: "Classes",
      links: [
        { label: "HIIT Training", href: "#schedule" },
        { label: "Yoga & Mobility", href: "#schedule" },
        { label: "Spin Classes", href: "#schedule" },
        { label: "Boxing", href: "#schedule" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Cookie Policy", href: "#" },
        { label: "Accessibility", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-background border-t border-border">
      <div className="container-gym py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="inline-block mb-4">
              <span className="font-heading text-3xl font-bold tracking-tight text-foreground">
                IRON<span className="text-primary">FIT</span>
              </span>
            </a>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Manchester's premier fitness destination. Transform your body, elevate your mind, and join a community dedicated to results.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h4 className="font-heading font-bold uppercase text-foreground mb-4">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} IronFit Gym. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            123 Deansgate, Manchester M3 2BQ
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
