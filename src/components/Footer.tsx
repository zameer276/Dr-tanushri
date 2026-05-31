import { Heart, ShieldAlert, ArrowUpCircle } from "lucide-react";

export default function Footer() {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "name": "Dr. Tanushri Talekar",
    "alternateName": "डॉ. तनुश्री तालेकर",
    "medicalSpecialty": "Physiotherapy",
    "description": "Expert Physiotherapy Care for Pain Relief, Recovery & Better Mobility in Marine Lines, Mumbai.",
    "telephone": "+91-98330-77399",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Samarpan Health Counselling Center, Baldota Bhavan, New Marine Lines, Marine Lines",
      "addressLocality": "Mumbai",
      "addressRegion": "Maharashtra",
      "postalCode": "400020",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "18.9400201",
      "longitude": "72.8248108"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        "opens": "09:00",
        "closes": "19:00"
      }
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-98330-77399",
      "contactType": "booking"
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-white font-sans border-t border-slate-800">
      
      {/* Schema Injection in Head */}
      <script type="application/ld+json">
        {JSON.stringify(schemaMarkup)}
      </script>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 text-slate-400">
          
          {/* Logo Brand column */}
          <div className="md:col-span-12 lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-white">
              <span className="h-2.5 w-2.5 rounded-full bg-med-teal animate-pulse" />
              <h3 className="text-xl font-bold font-display tracking-tight text-white">
                Dr. Tanushri Talekar
              </h3>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Helping patients move better, recover faster, and live pain-free. Offering specialized physical rehabilitation, sports training, and manual posture treatments in Mumbai.
            </p>
            
            <div className="flex flex-wrap gap-2 pt-1 font-sans">
              <span className="bg-slate-800 border border-slate-700/50 py-1.5 px-3 rounded-lg text-med-teal text-xs font-semibold select-none">
                ✓ Certified Physiotherapist
              </span>
              <span className="bg-slate-800 border border-slate-700/50 py-1.5 px-3 rounded-lg text-med-teal text-xs font-semibold select-none">
                ✓ Marine Lines Mumbai
              </span>
            </div>
          </div>

          {/* Treatments index columns */}
          <div className="md:col-span-6 lg:col-span-4 space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-widest text-med-teal font-mono">Specialized Therapies</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium">
              <span className="hover:text-white transition-colors cursor-pointer">Back Pain Relief</span>
              <span className="hover:text-white transition-colors cursor-pointer">Neck Pain Correction</span>
              <span className="hover:text-white transition-colors cursor-pointer">Sports Recovery</span>
              <span className="hover:text-white transition-colors cursor-pointer">Frozen Shoulder rehab</span>
              <span className="hover:text-white transition-colors cursor-pointer">Knee Osteoarthritis</span>
              <span className="hover:text-white transition-colors cursor-pointer">Posture Realignment</span>
              <span className="hover:text-white transition-colors cursor-pointer">Senior Stability</span>
              <span className="hover:text-white transition-colors cursor-pointer">Post-Surgery recovery</span>
            </div>
          </div>

          {/* Contact Coordinates */}
          <div className="md:col-span-6 lg:col-span-3 space-y-5">
            <h4 className="text-xs font-bold uppercase tracking-widest text-med-teal font-mono">Reach Our Desk</h4>
            <div className="space-y-3.5 text-xs text-slate-400">
              <p className="leading-relaxed">
                <strong className="text-white font-display">Clinic Address:</strong><br />
                Samarpan Health Centre, Baldota Bhavan, New Marine Lines, Mumbai 400020
              </p>
              <p>
                <strong className="text-white font-display">WhatsApp & Calls:</strong><br />
                +91 98330 77399
              </p>
              <p>
                <strong className="text-white font-display">Timings:</strong><br />
                9:00 AM - 7:00 PM (Monday - Saturday)
              </p>
            </div>
          </div>

        </div>

        {/* Medical disclaimer note */}
        <div className="border-t border-slate-800 mt-12 pt-8 text-[11px] text-slate-500 flex flex-col sm:flex-row gap-4 items-start sm:items-center bg-slate-950/20 p-4 rounded-xl border border-slate-800/60 leading-relaxed">
          <ShieldAlert className="h-6 w-6 text-slate-400 shrink-0" />
          <p>
            <strong>General Medical Disclaimer:</strong> The information provided on this physiotherapy website is for patient general knowledge and awareness purposes only and does not substitute direct physical clinical diagnosis, assessment, or rehabilitation instructions of Dr. Tanushri Talekar or another licensed physician. Seek professional physician assistance in case of medical crisis.
          </p>
        </div>

        {/* Closing details bar */}
        <div className="border-t border-slate-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-medium font-sans">
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            <span>© {new Date().getFullYear()} Dr. Tanushri Talekar. All rights reserved.</span>
            <span>•</span>
            <span>Mumbai, India</span>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 text-med-teal hover:text-teal-300 font-bold transition-colors cursor-pointer"
          >
            <ArrowUpCircle className="h-4.5 w-4.5" />
            <span>Scroll back to top</span>
          </button>
        </div>

      </div>
    </footer>
  );
}
