import { Phone, MessageCircle, ArrowRight } from "lucide-react";

const StickyElements = () => {
  const whatsappNumber = "447946095800"; // UK format for WhatsApp
  const whatsappMessage = encodeURIComponent("Hi! I'm interested in a free trial at IronFit Gym.");

  return (
    <>
      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white fill-white" />
      </a>

      {/* Mobile Sticky CTA */}
      <div className="sticky-cta">
        <div className="flex gap-3">
          <a
            href="tel:+4402079460958"
            className="flex-1 flex items-center justify-center gap-2 bg-secondary text-foreground py-3 rounded-lg font-heading uppercase tracking-wider text-sm"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
          <a
            href="#book"
            className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-heading uppercase tracking-wider text-sm"
          >
            Free Trial
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </>
  );
};

export default StickyElements;
