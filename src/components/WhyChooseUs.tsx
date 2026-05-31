import { motion } from "motion/react";
import { UserCheck, Heart, Cpu, FileText, MapPin, MessageSquare, ShieldCheck } from "lucide-react";

export default function WhyChooseUs() {
  const advantages = [
    {
      id: 1,
      title: "Experienced Physiotherapist",
      description: "Dr. Tanushri Talekar has extensive practical training in musculoskeletal and sports rehabilitation, ensuring professional clinical expertise.",
      icon: <UserCheck className="h-6 w-6 text-med-blue" />,
      isAlt: false
    },
    {
      id: 2,
      title: "Personalized Care Plans",
      description: "No templated treatments. We perform custom patient assessments of load bearing, flexibility, and muscle tone before designing your roadmaps.",
      icon: <Heart className="h-6 w-6 text-med-teal" />,
      isAlt: true
    },
    {
      id: 3,
      title: "Modern Therapy Techniques",
      description: "Incorporating advanced muscle release, joint mobilization, neuromuscular core correction, and targeted resistance retraining.",
      icon: <Cpu className="h-6 w-6 text-med-blue" />,
      isAlt: false
    },
    {
      id: 4,
      title: "Evidence-Based Treatment",
      description: "Treatments are rooted in proven orthopedic and neurological research to optimize physical safety and accelerate overall tissues healing.",
      icon: <FileText className="h-6 w-6 text-med-teal" />,
      isAlt: true
    },
    {
      id: 5,
      title: "Convenient Marine Lines Location",
      description: "Centrally located at Baldota Bhavan, New Marine Lines, Mumbai—making it highly accessible by train and public transit for residents.",
      icon: <MapPin className="h-6 w-6 text-med-blue" />,
      isAlt: false
    },
    {
      id: 6,
      title: "Easy WhatsApp Booking",
      description: "Book seamlessly in seconds! Submit our quick form or click to message us on WhatsApp and receive instant session confirmations.",
      icon: <MessageSquare className="h-6 w-6 text-med-teal" />,
      isAlt: true
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-white font-sans border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold tracking-widest uppercase text-med-blue font-mono">Clinic Standards & Trust</span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
              Setting the Gold Standard for Physical Rehabilitation
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              We look beyond just temporary symptoms to resolve the true root cause of persistent body aches and postural imbalances. Dr. Tanushri Talekar is dedicated to helping you live a pain-free life and return to maximum everyday vitality.
            </p>
          </div>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((adv, idx) => {
            const hoverBorder = adv.isAlt ? "hover:border-med-teal" : "hover:border-med-blue";
            return (
              <motion.div
                key={adv.id}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`rounded-2xl border border-slate-200 bg-white p-6 flex flex-col items-start gap-4 hover:shadow-md transition-all ${hoverBorder}`}
              >
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-slate-50 border border-slate-100 shadow-sm shrink-0">
                  {adv.icon}
                </div>
                
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-slate-800 font-display">
                    {adv.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {adv.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Fun stats bar */}
        <div className="mt-16 medical-gradient rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row justify-between items-center gap-8 shadow-lg shadow-teal-500/10 border border-white/10">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4 text-teal-200" />
              <span>Safety & Hygiene Guarantee</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">Need Urgent Pain Consultation?</h3>
            <p className="text-blue-100 text-xs sm:text-sm max-w-xl opacity-90">
              We prioritize acute cases of locked shoulders, severe spasms, and sports muscular injuries. Let us help you start recovering today.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full md:w-auto">
            <a
              href="https://wa.me/919833077399?text=Hello%20Dr.%20Tanushri%2C%20I%2520need%252520urgent%25252520physiotherpy%25252520assistance%25252520for%25252520my%25252520pain."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center rounded-xl bg-white hover:bg-slate-50 text-med-dark py-3 px-6 text-sm font-extrabold shadow-md transform hover:-translate-y-px transition-all"
            >
              Instant WhatsApp
            </a>
            
            <a
              href="tel:+919833077399"
              className="w-full sm:w-auto text-center rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 text-white py-3 px-6 text-sm font-bold shadow-md transform hover:-translate-y-px transition-all"
            >
              Call Clinic Now
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
