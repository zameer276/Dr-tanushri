import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Reviews from "./components/Reviews";
import BookingForm from "./components/BookingForm";
import FAQs from "./components/FAQs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import { Phone, MessageSquare, ShieldCheck } from "lucide-react";

export default function App() {
  const [showStickyBar, setShowStickyBar] = useState(false);

  // Monitor scrolling to show the mobile conversion bar after the user moves past the Hero section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 450) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappLink = "https://wa.me/919833077399?text=Hello%20Dr.%20Tanushri%2C%20I%20would%20like%20to%20book%20a%20physiotherapy%20appointment%20at%20your%20Mumbai%20clinic.";

  return (
    <div className="min-h-screen bg-white text-slate-900 scroll-smooth antialiased">
      
      {/* Clinic Header Area */}
      <Header />

      {/* Main Structural Layout Sections */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* About Dr. Tanushri Talekar */}
        <About />

        {/* Service Core Treatments Grid */}
        <Services />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Patient Review Testimonials */}
        <Reviews />

        {/* Interactive Booking Form */}
        <BookingForm />

        {/* Frequently Asked Questions */}
        <FAQs />

        {/* Geographic Maps & Contacts */}
        <Contact />
      </main>

      {/* Professional Footer & JSON Schema */}
      <Footer />

      {/* Floating AI Therapist Assistant Chatbot */}
      <Chatbot />

      {/* Sticky Bottom Actions Bar for Mobile (Conversion Optimization) */}
      {showStickyBar && (
        <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-sky-100 p-3 flex items-center justify-between gap-3 sm:hidden shadow-2xl animate-in fade-in slide-in-from-bottom duration-300">
          
          <a
            href="tel:+919833077399"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-3 text-xs tracking-tight border border-slate-800 transition-all shadow-sm"
          >
            <Phone className="h-4 w-4 text-teal-400 shrink-0" />
            <span>Call Clinic</span>
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-green-500 hover:bg-green-600 text-white font-bold py-2.5 px-3 text-xs tracking-tight border border-green-400 transition-all shadow-md shadow-green-500/10"
          >
            <MessageSquare className="h-4 w-4 fill-white text-green-500 shrink-0" />
            <span>WhatsApp Booking</span>
          </a>

        </div>
      )}
    </div>
  );
}
