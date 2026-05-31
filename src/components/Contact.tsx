import { MapPin, Phone, MessageSquare, Clock, Globe, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const addressQuery = "Samarpan Health Counselling Center, Baldota Bhavan, New Marine Lines, Mumbai";
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(addressQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  
  const days = [
    { name: "Monday", hours: "9:00 AM - 7:00 PM", active: true },
    { name: "Tuesday", hours: "9:00 AM - 7:00 PM", active: true },
    { name: "Wednesday", hours: "9:00 AM - 7:00 PM", active: true },
    { name: "Thursday", hours: "9:00 AM - 7:00 PM", active: true },
    { name: "Friday", hours: "9:00 AM - 7:00 PM", active: true },
    { name: "Saturday", hours: "9:00 AM - 7:00 PM", active: true },
    { name: "Sunday", hours: "By Appointment Only / Closed", active: false }
  ];

  return (
    <section id="contact" className="py-20 bg-white font-sans border-t border-slate-150">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest uppercase text-med-blue font-mono">Location & Timings</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
            Visit Our Clinic in Mumbai
          </h2>
          <p className="text-slate-500 text-sm sm:text-base">
            Our diagnostic and treatment facility is fully equipped to handle advanced physiotherapy alignments. Easy access via Marine Lines railway station.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Coordinates & schedule */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-between space-y-8">
            
            <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
              <h3 className="text-base font-bold text-slate-800 font-display border-b border-slate-100 pb-3 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-med-blue" />
                <span>Clinic Information</span>
              </h3>

              <div className="space-y-5">
                {/* Doctor */}
                <div className="flex gap-4">
                  <div className="h-10 w-10 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-med-blue shrink-0 font-bold">
                    <span className="text-xs font-extrabold uppercase">Dr</span>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Consultant</h4>
                    <p className="text-sm font-extrabold text-slate-800 font-display">Dr. Tanushri Talekar (डॉ. तनुश्री तालेकर)</p>
                    <p className="text-xs text-med-teal font-semibold">Specialized Professional Physiotherapist</p>
                  </div>
                </div>

                {/* Place address */}
                <div className="flex gap-4">
                  <div className="h-10 w-10 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-med-blue shrink-0">
                    <MapPin className="h-5 w-5 text-med-blue" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Clinical Address</h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans font-medium">
                      Samarpan Health Counselling Center, Baldota Bhavan, New Marine Lines, Marine Lines, Mumbai, Maharashtra 400020
                    </p>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(addressQuery)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-med-blue font-bold hover:underline mt-1.5"
                    >
                      <span>Get Driving Directions</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                {/* Reach numbers */}
                <div className="flex gap-4">
                  <div className="h-10 w-10 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-med-blue shrink-0">
                    <Phone className="h-5 w-5 text-med-blue" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">WhatsApp & Phone Calls</h4>
                    <p className="text-sm font-extrabold text-slate-800 font-display">+91 98330 77399</p>
                    <div className="flex gap-3 mt-2">
                      <a
                        href="tel:+919833077399"
                        className="rounded-lg bg-med-blue hover:bg-med-dark py-1.5 px-3 text-xs font-bold text-white transition-all shadow-md"
                      >
                        Call Now
                      </a>
                      <a
                        href="https://wa.me/919833077399"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-[#25d366] hover:bg-[#20ba5a] py-1.5 px-3 text-xs font-bold text-white flex items-center gap-1 transition-all shadow-md"
                      >
                        <MessageSquare className="h-3 w-3 fill-white text-[#25d366]" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Operating timings card */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 text-white space-y-4 shadow-md">
              <h3 className="text-base font-bold flex items-center gap-2 text-teal-400 font-display">
                <Clock className="h-5 w-5 text-med-teal" />
                <span>Working Schedules</span>
              </h3>
              
              <div className="space-y-2.5 pt-1">
                {days.map((day, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs sm:text-sm border-b border-slate-800/80 pb-2 last:border-0 last:pb-0">
                    <span className="text-slate-300 font-medium">{day.name}</span>
                    <span className={`font-mono text-xs font-bold ${day.active ? "text-teal-400" : "text-rose-400"}`}>
                      {day.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Google map embed frame */}
          <div className="lg:col-span-12 xl:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-205 p-3 shadow-md h-full min-h-[400px] flex flex-col justify-between">
              <div className="relative w-full flex-1 rounded-2xl overflow-hidden border border-slate-150 bg-slate-50 min-h-[350px]">
                <iframe
                  title="Google Maps Location - Dr. Tanushri Talekar Clinic Baldota Bhavan Marine Lines"
                  src={mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                ></iframe>
              </div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center px-2 pt-3.5 gap-2 text-[11px] text-slate-400 font-medium">
                <span>📍 Baldota Bhavan Building, Opp. Marine Lines Railway Station</span>
                <span>⬤ Clean & sanitized health counseling premises</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
