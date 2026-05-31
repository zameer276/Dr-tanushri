import { Phone, HeartPulse } from "lucide-react";

export default function Header() {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        
        {/* Logo and Clinical Name - Left Aligned column */}
        <div className="flex flex-1 justify-start">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleScroll("hero")}>
            <div className="w-11 h-11 bg-gradient-to-br from-med-blue to-med-teal rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-500/10 shrink-0">
              <HeartPulse className="h-5.5 w-5.5 text-white animate-pulse" />
            </div>
            <div className="flex flex-col items-start select-none">
              <h1 className="font-display text-base font-bold tracking-tight text-slate-800 leading-tight">
                Dr. Tanushri Talekar
              </h1>
              <span className="font-sans text-[10px] font-semibold text-med-blue tracking-wider uppercase">
                डॉ. तनुश्री तालेकर • <span className="text-slate-500 font-bold lowercase">Physiotherapist</span>
              </span>
            </div>
          </div>
        </div>

        {/* Navigation links for Desktop - Absolutely Centered */}
        <nav className="hidden md:flex items-center justify-center gap-8 text-xs font-bold uppercase tracking-widest text-slate-550 flex-initial">
          <button 
            onClick={() => handleScroll("about")} 
            className="hover:text-med-blue transition-all pointer-events-auto cursor-pointer py-1 relative group"
          >
            <span>About</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-med-blue transition-all duration-300 group-hover:w-full"></span>
          </button>
          <button 
            onClick={() => handleScroll("services")} 
            className="hover:text-med-blue transition-all pointer-events-auto cursor-pointer py-1 relative group"
          >
            <span>Treatments</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-med-blue transition-all duration-300 group-hover:w-full"></span>
          </button>
          <button 
            onClick={() => handleScroll("why-us")} 
            className="hover:text-med-blue transition-all pointer-events-auto cursor-pointer py-1 relative group"
          >
            <span>Why Choose Us</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-med-blue transition-all duration-300 group-hover:w-full"></span>
          </button>
          <button 
            onClick={() => handleScroll("reviews")} 
            className="hover:text-med-blue transition-all pointer-events-auto cursor-pointer py-1 relative group"
          >
            <span>Reviews</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-med-blue transition-all duration-300 group-hover:w-full"></span>
          </button>
          <button 
            onClick={() => handleScroll("contact")} 
            className="hover:text-med-blue transition-all pointer-events-auto cursor-pointer py-1 relative group"
          >
            <span>Location</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-med-blue transition-all duration-300 group-hover:w-full"></span>
          </button>
        </nav>

        {/* Header CTAs - Right Aligned column */}
        <div className="flex flex-1 items-center justify-end gap-5">
          <a
            href="tel:+919833077399"
            className="hidden lg:flex flex-col text-right pointer-events-auto hover:opacity-80 transition-opacity"
          >
            <span className="text-[10px] text-slate-400 uppercase font-extrabold tracking-widest">Call Now</span>
            <span className="text-sm font-extrabold text-slate-800 font-display">+91 98330 77399</span>
          </a>
          <button
            onClick={() => handleScroll("booking")}
            className="btn-teal px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg shadow-teal-500/10 hover:brightness-110 transform hover:-translate-y-px transition-all cursor-pointer"
          >
            Book Appointment
          </button>
        </div>

      </div>
    </header>
  );
}
