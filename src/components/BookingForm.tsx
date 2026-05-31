import React, { useState } from "react";
import { Calendar, Phone, Activity, User, HelpCircle, Check, MessageSquare } from "lucide-react";
import { BookingFormData } from "../types";

export default function BookingForm() {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: "",
    mobileNumber: "",
    age: "",
    problem: "",
    preferredDate: ""
  });

  const [notification, setNotification] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Check basic validation
    if (!formData.fullName || !formData.mobileNumber || !formData.problem || !formData.preferredDate) {
      alert("Please fill out all required fields marked with *");
      return;
    }

    // Build perfect prefilled message
    const whatsappNo = "919833077399";
    const formattedDate = new Date(formData.preferredDate).toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric"
    });

    const message = `Namaste Dr. Tanushri Talekar, I would like to book a Physiotherapy Appointment at Samarpan Health Counselling Center:

👤 Patient Name: ${formData.fullName}
📞 Phone Number: ${formData.mobileNumber}
🎂 Age: ${formData.age || "N/A"}
🩹 Problems/Symptoms: ${formData.problem}
📅 Preferred Date: ${formattedDate}

Please let me know if this slot is available. Thank you!`;

    // Encode message for WhatsApp
    const encodedMsg = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNo}?text=${encodedMsg}`;

    // Show beautiful local notification and redirect
    setNotification("Preparing your WhatsApp redirect booking details...");

    setTimeout(() => {
      // Safe stable redirect that works across iframes
      window.open(whatsappUrl, "_blank");
      setNotification(null);
    }, 1200);
  };

  return (
    <section id="booking" className="py-20 bg-slate-50 font-sans border-t border-b border-slate-150 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Form info guidance */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-6">
            <span className="text-xs font-bold tracking-widest uppercase text-med-blue font-mono">Quick Scheduling</span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
              Book Your Recovery Consultation
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Skip the long queues. Fill out our simple online form to instantly draft your appointment itinerary and submit it directly to Dr. Tanushri's WhatsApp scheduling assistant.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4">
                <div className="h-8 w-8 bg-blue-50 text-med-blue flex items-center justify-center rounded-lg shrink-0 border border-blue-100">
                  <Check className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Draft Details Instantly</h4>
                  <p className="text-xs text-slate-500">Your details will be formatted cleanly into a text message and carried straight to WhatsApp in 1 click.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-8 w-8 bg-blue-50 text-med-blue flex items-center justify-center rounded-lg shrink-0 border border-blue-100">
                  <Check className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Same-Day Confirmed Slots</h4>
                  <p className="text-xs text-slate-500">Dr. Tanushri Talekar or our clinic assistants will finalize and lock your timing shortly after receiving your message.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-8 w-8 bg-blue-50 text-med-blue flex items-center justify-center rounded-lg shrink-0 border border-blue-100">
                  <Check className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Secure and Safe Clinic</h4>
                  <p className="text-xs text-slate-500">All data is kept completely private between you, the clinical system, and the doctor.</p>
                </div>
              </div>
            </div>

            {/* Quick helper badge */}
            <div className="p-4 bg-white border border-slate-200 rounded-xl leading-relaxed text-xs text-slate-500 flex gap-2">
              <span className="text-med-blue text-base font-bold">★</span>
              <span>Need consultation but don't have WhatsApp? Please click the <strong>Call Now</strong> button in the navigation header to speak directly.</span>
            </div>
          </div>

          {/* Right Column: Interactive clinic booking card */}
          <div className="lg:col-span-12 xl:col-span-7">
            <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden transform transition-all duration-300">
              
              {/* Card top banner */}
              <div className="medical-gradient p-6 sm:px-8 text-white relative">
                <div className="absolute top-6 right-6 opacity-15">
                  <Activity className="h-14 w-14 animate-pulse text-white" />
                </div>
                <h3 className="font-display text-lg font-bold sm:text-xl">30-Second Online Booking</h3>
                <p className="text-blue-100/90 text-xs sm:text-sm mt-1">Please provide your medical requirements to prepare the appointment dispatch.</p>
              </div>

              {/* Booking input container */}
              <form onSubmit={handleFormSubmit} className="p-6 sm:p-8 space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="space-y-1">
                    <label htmlFor="fullName" className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1">
                      <User className="h-3 w-3 text-med-blue" />
                      <span>Full Name <span className="text-rose-500">*</span></span>
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      required
                      placeholder="e.g. Anand Sen"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-med-blue focus:bg-white transition-all font-medium text-slate-900"
                    />
                  </div>

                  {/* Mobile number */}
                  <div className="space-y-1">
                    <label htmlFor="mobileNumber" className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1">
                      <Phone className="h-3 w-3 text-med-blue" />
                      <span>Mobile Number <span className="text-rose-500">*</span></span>
                    </label>
                    <input
                      type="tel"
                      id="mobileNumber"
                      name="mobileNumber"
                      required
                      placeholder="e.g. 98330 XXXXX"
                      value={formData.mobileNumber}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-med-blue focus:bg-white transition-all font-medium text-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Age */}
                  <div className="space-y-1">
                    <label htmlFor="age" className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      <span>Age (Optional)</span>
                    </label>
                    <input
                      type="number"
                      id="age"
                      name="age"
                      placeholder="e.g. 34"
                      value={formData.age}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-med-blue focus:bg-white transition-all font-medium text-slate-900"
                    />
                  </div>

                  {/* Date selection bounds */}
                  <div className="space-y-1">
                    <label htmlFor="preferredDate" className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-med-blue" />
                      <span>Preferred Date <span className="text-rose-500">*</span></span>
                    </label>
                    <input
                      type="date"
                      id="preferredDate"
                      name="preferredDate"
                      required
                      min={new Date().toISOString().split("T")[0]}
                      value={formData.preferredDate}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-med-blue focus:bg-white transition-all font-medium text-slate-900 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Problem Selection drop or write */}
                <div className="space-y-1">
                  <label htmlFor="problem" className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1">
                    <HelpCircle className="h-3 integrity w-3 text-med-blue" />
                    <span>Problem / Symptoms <span className="text-rose-500">*</span></span>
                  </label>
                  <textarea
                    id="problem"
                    name="problem"
                    required
                    rows={3}
                    placeholder="Describe your symptoms (e.g., lower back stiffness, frozen left shoulder, knee osteoarthritis pain during walking)"
                    value={formData.problem}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-med-blue focus:bg-white transition-all font-medium text-slate-900"
                  />
                </div>

                {/* Direct submission details */}
                <button
                  type="submit"
                  className="w-full btn-teal cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl py-3.5 transition-all text-sm font-bold shadow-lg shadow-teal-500/10 hover:brightness-110"
                >
                  <MessageSquare className="h-5 w-5 fill-white text-med-teal shrink-0" />
                  <span>Send Appointment Request to WhatsApp</span>
                </button>

                {/* Notification indicator */}
                {notification && (
                  <div className="mt-2 text-center text-xs font-semibold text-green-600 animate-pulse bg-green-50 py-2 px-3 rounded-lg border border-green-150">
                    {notification}
                  </div>
                )}

                <div className="flex justify-center items-center gap-4 text-[11px] text-slate-400 pt-1">
                  <span>🔒 Safe HIPAA-aligned details preparation</span>
                  <span>•</span>
                  <span>💬 No signup required</span>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
