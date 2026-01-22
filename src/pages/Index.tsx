import Header from "@/components/gym/Header";
import Hero from "@/components/gym/Hero";
import TrustBar from "@/components/gym/TrustBar";
import About from "@/components/gym/About";
import Services from "@/components/gym/Services";
import Pricing from "@/components/gym/Pricing";
import Trainers from "@/components/gym/Trainers";
import Testimonials from "@/components/gym/Testimonials";
import Schedule from "@/components/gym/Schedule";
import BookingForm from "@/components/gym/BookingForm";
import Location from "@/components/gym/Location";
import Footer from "@/components/gym/Footer";
import StickyElements from "@/components/gym/StickyElements";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Pricing />
        <Trainers />
        <Testimonials />
        <Schedule />
        <BookingForm />
        <Location />
      </main>
      <Footer />
      <StickyElements />
    </div>
  );
};

export default Index;
