import { ShieldCheck, Heart, User, Award, CheckCircle, Smile } from "lucide-react";
import doctorImage from "../assets/images/doctor_portrait_1780213992813.png";

export default function About() {
  const clinicalFocus = [
    "Personalized treatment plans matching patient movement limits",
    "Evidence-based pain management and joint mobilization therapy",
    "Posture correction, spinal alignment, and ergonomic guidance",
    "Sports injuries rehabilitation and injury prevention exercises",
    "In-depth recovery programs for chronic back, neck, and joint pain",
    "Compassionate neurological and geriatric mobility conditioning"
  ];

  return (
    <section id="about" className="py-20 bg-white overflow-hidden border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Doctor Clinical Portrait */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none">
              
              {/* Decorative Frame backing */}
              <div className="absolute -inset-4 bg-med-blue/10 rounded-2xl -rotate-2" />
              <div className="absolute -inset-4 border-2 border-dashed border-med-blue/20 rounded-2xl rotate-1" />

              {/* Character Image */}
              <img
                src={doctorImage}
                alt="Dr. Tanushri Talekar - Professional Physiotherapist in Mumbai"
                className="relative z-10 w-full h-[480px] rounded-2xl object-cover shadow-xl border-4 border-white"
                referrerPolicy="no-referrer"
              />

              {/* Absolute clinical stat badge */}
              <div className="absolute bottom-6 left-6 z-20 bg-white p-4 rounded-xl shadow-lg border border-slate-100 flex items-center gap-3">
                <div className="bg-blue-50 text-med-blue p-2 rounded-lg">
                  <Award className="h-6 w-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Specialization</span>
                  <span className="text-sm font-extrabold text-slate-800 font-display mt-0.5">Physiotherapist</span>
                </div>
              </div>

              {/* Location Badge top right */}
              <div className="absolute top-6 right-6 z-20 bg-med-teal text-white py-1.5 px-3 rounded-full text-xs font-bold shadow-md flex items-center gap-1">
                <Smile className="h-3.5 w-3.5" />
                <span>Patient-Centered Care</span>
              </div>
            </div>
          </div>

          {/* Right Column: Doctor Professional profile info */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            
            <div className="space-y-2">
              <span className="text-xs font-bold tracking-widest uppercase text-med-blue font-mono">Meet the Doctor</span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
                Dr. Tanushri Talekar <br />
                <span className="text-med-teal font-medium font-sans text-2xl lg:text-3xl">डॉ. तनुश्री तालेकर (Physiotherapist)</span>
              </h2>
            </div>

            <p className="font-sans text-slate-600 text-base leading-relaxed">
              Dr. Tanushri Talekar is an experienced and highly dedicated professional physiotherapist based in Marine Lines, Mumbai. She operates her premium clinical services from Samarpan Health Counselling Center, specializing in helping patients overcome pain, rebuild mobility, and regain core physical functioning safely.
            </p>

            <p className="font-sans text-slate-600 text-base leading-relaxed">
              Dr. Talekar adopts a highly evidence-based approach to patient rehabilitation, making sure to design an individual recovery plan for every patient she assesses rather than taking a one-size-fits-all route. With an emphasis on joint mobility, neuromuscular retraining, posture rebalancing, and functional strength, she enables long-term health improvements.
            </p>

            {/* List of Doctor specialties & core areas */}
            <div className="space-y-4 pt-2">
              <h3 className="font-display text-xs font-bold tracking-wider text-slate-450 uppercase">Core Specialties & Recovery Focus</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {clinicalFocus.map((focus, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm text-slate-755 leading-snug">
                    <CheckCircle className="h-4 w-4 text-med-teal shrink-0 mt-0.5" />
                    <span>{focus}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick booking guarantee banner */}
            <div className="flex items-center gap-3.5 bg-slate-50 border border-slate-200 p-4 rounded-xl rounded-bl-none">
              <ShieldCheck className="h-10 w-10 text-med-blue shrink-0" />
              <div>
                <h4 className="font-display text-sm font-bold text-slate-800">Patient-Centric Treatment Roadmap</h4>
                <p className="font-sans text-xs text-slate-600">Every treatment starts with a thorough physical mobility assessment, identifying pain trigger points and tailoring home-care guidelines.</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
