import { motion } from "motion/react";
import { Star, Quote, CheckCircle, ShieldCheck } from "lucide-react";
import { Review } from "../types";

export default function Reviews() {
  const reviewsList: Review[] = [
    {
      id: 1,
      author: "Prakash Mehta",
      stars: 5,
      text: "Dr. Tanushri is extremely knowledgeable and caring. My back pain improved significantly within a few sessions.",
      date: "Verified Patient • May 2026"
    },
    {
      id: 2,
      author: "Ananya Sharma",
      stars: 5,
      text: "Excellent physiotherapy treatment. Professional guidance and great results.",
      date: "Verified Patient • Apr 2026"
    },
    {
      id: 3,
      author: "Rahul Divan",
      stars: 5,
      text: "Highly recommended for sports injury recovery. Very supportive and effective treatment.",
      date: "Verified Athlete • Mar 2026"
    },
    {
      id: 4,
      author: "Meera Kulkarni",
      stars: 5,
      text: "Friendly approach and personalized care. My posture issues improved remarkably.",
      date: "Verified Patient • May 2026"
    },
    {
      id: 5,
      author: "Vikram Singhania",
      stars: 5,
      text: "One of the best physiotherapists in Mumbai. Clean clinic and excellent patient care.",
      date: "Verified Patient • Feb 2026"
    }
  ];

  const renderStars = (count: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`h-4.5 w-4.5 ${
          index < count ? "text-amber-400 fill-amber-400" : "text-slate-200"
        }`}
      />
    ));
  };

  return (
    <section id="reviews" className="py-20 bg-slate-50 font-sans border-t border-slate-150">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block with Google rating highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold tracking-widest uppercase text-med-blue font-mono">Patient Testimonials</span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
              100+ Happy Patients Restored to Pain-Free Living
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Dr. Tanushri Talekar is dedicated to providing friendly, precise, and supportive guidance to patients of all age groups. Read what our verified patients have to say.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            {/* Rating Highlight card */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl flex items-center gap-4 shadow-sm w-full max-w-[340px]">
              <div className="flex flex-col items-center justify-center shrink-0 w-16 h-16 bg-blue-50 border border-blue-100 shadow-sm rounded-xl">
                <span className="text-2xl font-extrabold text-slate-850 font-display">5.0</span>
                <span className="text-[10px] text-med-blue font-extrabold uppercase">Rating</span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-0.5">
                  {renderStars(5)}
                </div>
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-med-teal" />
                  Google Verified Clinic
                </h4>
                <p className="text-[11px] text-slate-400 font-medium">Based on 110+ reviews in Mumbai</p>
              </div>
            </div>
          </div>
        </div>

        {/* Masonry-like grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviewsList.map((rev, idx) => {
            const isAlt = rev.id % 2 === 0;
            const borderCol = isAlt ? "hover:border-med-teal" : "hover:border-med-blue";
            const avatarCol = isAlt ? "bg-teal-50 text-med-teal" : "bg-blue-50 text-med-blue";
            return (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`bg-white rounded-2xl border border-slate-205 p-6 flex flex-col justify-between hover:shadow-lg transform hover:-translate-y-0.5 transition-all relative ${borderCol}`}
              >
                {/* Quote marks */}
                <div className="absolute top-6 right-6 text-slate-100/80">
                  <Quote className="h-8 w-8 fill-slate-50 rotate-180 text-slate-200/50" />
                </div>

                <div className="space-y-4">
                  {/* Visual Stars */}
                  <div className="flex items-center gap-1">
                    {renderStars(rev.stars)}
                  </div>
                  
                  {/* Assessment text */}
                  <p className="text-xs sm:text-sm text-slate-650 leading-relaxed font-sans font-medium relative z-10 italic">
                    "{rev.text}"
                  </p>
                </div>

                {/* Author Footer */}
                <div className="border-t border-slate-100 pt-4 mt-6 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 font-display">
                      {rev.author}
                    </h4>
                    <span className="text-[11px] text-slate-400 block font-medium mt-0.5">
                      {rev.date}
                    </span>
                  </div>
                  
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs uppercase border border-slate-100 ${avatarCol}`}>
                    {rev.author.split(" ").map(n => n[0]).join("")}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
