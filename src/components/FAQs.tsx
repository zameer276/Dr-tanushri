import { useState } from "react";
import { HelpCircle, ChevronRight, ChevronDown, CheckCircle } from "lucide-react";
import { FAQ } from "../types";

export default function FAQs() {
  const [activeId, setActiveId] = useState<number | null>(1);

  const list: FAQ[] = [
    {
      id: 1,
      question: "What conditions do physiotherapists treat?",
      answer: "Physiotherapists help treat back pain, neck pain, joint pain, sports injuries, posture issues, mobility problems, and rehabilitation needs."
    },
    {
      id: 2,
      question: "How many sessions will I need?",
      answer: "The number of sessions depends on your condition and recovery goals. During your initial assessment with Dr. Tanushri, she will customize a detailed roadmap for your healing cycle."
    },
    {
      id: 3,
      question: "Is physiotherapy painful?",
      answer: "Physiotherapy is generally safe and designed to reduce pain and improve movement. While some muscle mobilization work can feel deep or tender as joints rebuild alignment, she ensures the process is entirely comfortable for your speed of healing."
    },
    {
      id: 4,
      question: "Do I need a doctor's referral?",
      answer: "In most cases, you can directly consult a physiotherapist without seeking a referral from a general practitioner or surgeon."
    },
    {
      id: 5,
      question: "Can physiotherapy help with back pain?",
      answer: "Yes, physiotherapy is highly effective for many types of back pain. Under Dr. Tanushri Talekar, treatments integrate focused lower back stabilization, soft tissue retraining, and orthopedic core decompression guidelines."
    },
    {
      id: 6,
      question: "How do I book an appointment?",
      answer: "Fill out the booking form on our website with your details or click the green 'Book Appointment on WhatsApp' button to secure your recovery consultation instantly."
    }
  ];

  const toggleAccordion = (id: number) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section id="faqs" className="py-20 bg-white font-sans border-t border-slate-100">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
          <span className="text-xs font-bold tracking-widest uppercase text-med-blue font-mono">Frequently Asked Questions</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
            Important Information for Patients
          </h2>
          <p className="text-slate-500 text-sm sm:text-base">
            Get answers to all major clinical procedures, schedules, treatment pain questions, and booking guidelines below.
          </p>
        </div>

        {/* Accordion container */}
        <div className="space-y-4">
          {list.map((faq) => {
            const isOpened = activeId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpened 
                    ? "border-med-blue bg-blue-50/20 shadow-sm" 
                    : "border-slate-200 bg-white hover:border-slate-350"
                }`}
              >
                {/* Header toggler trigger */}
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-slate-800 text-sm sm:text-base cursor-pointer focus:outline-none focus:bg-slate-50/50"
                >
                  <div className="flex items-center gap-3 pr-4">
                    <HelpCircle className={`h-5 w-5 shrink-0 ${isOpened ? "text-med-blue" : "text-slate-400"}`} />
                    <span className="font-display">{faq.question}</span>
                  </div>
                  <div>
                    {isOpened ? (
                      <ChevronDown className="h-5 w-5 text-med-blue shrink-0" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-slate-400 shrink-0" />
                    )}
                  </div>
                </button>

                {/* Answer drawer collapsing */}
                {isOpened && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 border-t border-blue-50 leading-relaxed font-medium bg-white/70">
                    <p className="whitespace-pre-line">{faq.answer}</p>
                    
                    {/* Tiny reassurance footnote */}
                    <div className="mt-3 flex items-center gap-1.5 text-[11px] text-med-teal font-bold">
                      <CheckCircle className="h-3.5 w-3.5 text-med-teal shrink-0" />
                      <span>Validated Clinical Information</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
