import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    preferredTime: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to a backend
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (isSubmitted) {
    return (
      <section id="book" className="section-padding bg-background">
        <div className="container-gym">
          <div className="max-w-2xl mx-auto text-center gym-card border border-primary py-16">
            <CheckCircle className="w-20 h-20 text-primary mx-auto mb-6" />
            <h3 className="font-heading text-3xl md:text-4xl font-bold uppercase mb-4">
              Booking Received!
            </h3>
            <p className="text-muted-foreground text-lg">
              Thanks for your interest! One of our team members will call you within 24 hours to confirm your free trial session.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="book" className="section-padding bg-background">
      <div className="container-gym">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Content */}
            <div>
              <p className="font-heading text-primary text-sm uppercase tracking-widest mb-4">
                Limited Offer
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase mb-6">
                Book Your
                <br />
                <span className="text-primary">Free Trial</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                Experience everything IronFit has to offer with a completely free trial session. 
                No commitment, no pressure – just results.
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Full gym access for your trial",
                  "Free fitness assessment",
                  "Tour of all facilities",
                  "Meet our expert trainers",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-foreground">
                    <span className="w-2 h-2 bg-primary rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Form */}
            <div className="gym-card border border-border">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="07XXX XXXXXX"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="preferredTime" className="block text-sm font-medium text-foreground mb-2">
                    Preferred Time
                  </label>
                  <select
                    id="preferredTime"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="">Select a time slot</option>
                    <option value="morning">Morning (6am - 12pm)</option>
                    <option value="afternoon">Afternoon (12pm - 5pm)</option>
                    <option value="evening">Evening (5pm - 10pm)</option>
                    <option value="weekend">Weekend</option>
                  </select>
                </div>

                <button type="submit" className="btn-hero-primary w-full animate-pulse-glow">
                  Book My Free Trial
                  <Send className="w-5 h-5" />
                </button>

                <p className="text-xs text-muted-foreground text-center">
                  By submitting, you agree to our Privacy Policy. We'll only contact you about your trial.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
