import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { MessageSquare, Phone, Calendar, Heart, Shield, Star, Users } from "lucide-react";
import heroBg from "../assets/images/hero_physio_clinic_1780213975913.png";

export default function Hero() {
  const [patientCount, setPatientCount] = useState(1700);

  useEffect(() => {
    let start = 1700;
    const end = 2000;
    const duration = 1600; // ms
    const increment = 4;
    const steps = (end - start) / increment;
    const stepTime = duration / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setPatientCount(end);
        clearInterval(timer);
      } else {
        setPatientCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const handleScrollToForm = () => {
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const whatsappLink = "https://wa.me/919833077399?text=Hello%20Dr.%20Tanushri%2C%20I%20would%20like%20to%20book%20a%20physiotherapy%20appointment%20at%20your%20Mumbai%20clinic.";

  return (
    <section id="hero" className="relative overflow-hidden medical-gradient py-20 lg:py-28 text-white">
      {/* Background Image with elegant overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Premium Physiotherapy Clinic Interior"
          className="h-full w-full object-cover opacity-15"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Info */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-200 border border-white/20"
            >
              <Heart className="h-3.5 w-3.5" />
              <span>Leading Physiotherapy Specialist in Mumbai</span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-5xl"
            >
              Expert Physiotherapy Care for <span className="text-teal-200 drop-shadow-sm">Pain Relief</span>, Recovery & Better Mobility
            </motion.h2>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-base sm:text-lg text-blue-100 max-w-xl opacity-90"
            >
              Personalized physiotherapy treatments to help you move better, recover faster, and live pain-free under expert care of <span className="text-white font-semibold">Dr. Tanushri Talekar (डॉ. तनुश्री तालेकर)</span>.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2"
            >
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white hover:bg-slate-50 text-med-dark font-sans font-extrabold px-6 py-3.5 text-sm sm:text-base shadow-xl transform hover:-translate-y-0.5 transition-all w-full sm:w-auto"
              >
                <MessageSquare className="h-5 w-5 text-med-dark fill-teal-100" />
                <span>WhatsApp Booking</span>
              </a>

              <a
                href="tel:+919833077399"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 text-white font-sans font-bold px-6 py-3.5 text-sm sm:text-base backdrop-blur-sm transform hover:-translate-y-0.5 transition-all w-full sm:w-auto"
              >
                <Phone className="h-5 w-5 text-teal-200" />
                <span>Call Now (+91 98330 77399)</span>
              </a>
            </motion.div>

            {/* Secondary Form CTA text link */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="font-sans text-xs sm:text-sm text-slate-400"
            >
              Prefer a quick callback?{" "}
              <button
                onClick={handleScrollToForm}
                className="text-teal-400 hover:text-teal-300 underline font-semibold transition-colors cursor-pointer"
              >
                Fill our 30-Second Booking form below
              </button>
            </motion.p>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-6 w-full"
            >
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-amber-400 fill-amber-400 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white">5.0 / 5.0</span>
                  <span className="text-xs text-slate-400">Google Patient Rating</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-teal-400 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white font-mono">100%</span>
                  <span className="text-xs text-slate-400">Certified Treatments</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-sky-400 shrink-0" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-white font-mono">{patientCount.toLocaleString()}+</span>
                  <span className="text-xs text-slate-400">Happy Patients</span>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right visual accent / trust block */}
          <div className="hidden lg:col-span-5 lg:flex justify-center select-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative w-full max-w-sm rounded-2xl bg-white/10 backdrop-blur-md p-6 border border-white/25"
            >
              <div className="absolute -top-3.5 -right-3.5 bg-med-teal rounded-full p-2 shadow-lg shadow-teal-500/20">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2">Clinic Location</h3>
              <p className="font-sans text-sm text-slate-100 leading-relaxed mb-4">
                Samarpan Health Counselling Center, Baldota Bhavan, New Marine Lines, Mumbai
              </p>
              
              <div className="border-t border-white/20 pt-4 mb-4">
                <h4 className="font-sans text-[11px] font-bold tracking-wider uppercase text-teal-200 mb-1">Clinic Timings</h4>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-100 font-medium">Mon - Sat</span>
                  <span className="text-teal-300 font-bold font-mono">09:00 AM - 07:00 PM</span>
                </div>
                <div className="flex justify-between items-center text-sm pt-1">
                  <span className="text-slate-200 opacity-80">Sunday</span>
                  <span className="text-rose-300 font-medium font-mono text-xs">Closed</span>
                </div>
              </div>

              <button
                onClick={handleScrollToForm}
                className="w-full rounded-xl bg-med-teal hover:bg-opacity-95 py-2.5 text-center text-sm font-bold transition-all text-white cursor-pointer shadow-lg shadow-teal-950/20"
              >
                Inquire Online Now
              </button>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
