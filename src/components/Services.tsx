import { motion } from "motion/react";
import { 
  PlusCircle, 
  Sparkles, 
  Zap, 
  Accessibility, 
  Flame, 
  Brain, 
  Stethoscope, 
  Heart, 
  UserCheck, 
  Activity,
  ArrowRight
} from "lucide-react";
import { Service } from "../types";

export default function Services() {
  const treatments: Service[] = [
    {
      id: 1,
      title: "Back Pain Treatment",
      description: "Relief for chronic lower or upper back aches, sciatica, slipped disc, or muscle spasms through custom spine mobility and deep core stabilization techniques.",
      iconName: "Activity",
      symptoms: ["Lower Back Spasms", "Slipped Disc Pain", "Sciatica Nerve Compression", "Spinal Stiffness"]
    },
    {
      id: 2,
      title: "Neck Pain Treatment",
      description: "Fights neck soreness and stiffness caused by poor ergonomics, cervical spondylosis, or tech-neck. Incorporates manual trigger released cervical retraining.",
      iconName: "Sparkles",
      symptoms: ["Cervical Stiffness", "Tech-Neck Posture Pain", "Radiating Arm Numbness", "Tension Headaches"]
    },
    {
      id: 3,
      title: "Sports Injury Rehabilitation",
      description: "Enables safe, swift physical recovery from ligament tears, sprains, muscle strains, tennis elbow, and rotator cuff injuries for active athletes.",
      iconName: "Zap",
      symptoms: ["Ligament/Tendon Tears", "Sprains & Muscle Pulls", "Tennis/Golfer's Elbow", "Rotator Cuff Snags"]
    },
    {
      id: 4,
      title: "Posture Correction",
      description: "Restores anatomical alignment to correct rounded shoulders, hunchback, and anterior pelvic tilt. Eradicates habitual spine-loading problems.",
      iconName: "Accessibility",
      symptoms: ["Rounded Shoulders", "Slouching Pain Patterns", "Pelvic Tilt Balancing", "Ergonomic Assessment"]
    },
    {
      id: 5,
      title: "Joint Pain Therapy",
      description: "Restores flexibility and decreases painful inflammation in joints (wrists, elbows, ankles, and fingers) using gentle joint mobilization.",
      iconName: "PlusCircle",
      symptoms: ["Arthritic Joint Stiffness", "Wrist/Carpal Tunnel Syndrome", "Ankle Sprain Weakness", "Inflammatory Pain Reduction"]
    },
    {
      id: 6,
      title: "Frozen Shoulder Treatment",
      description: "A targeted multi-stage thawing protocol to gradually release deep shoulder joint stiffness, restore overall abduction, and resolve nighttime pain.",
      iconName: "Flame",
      symptoms: ["Severe Shoulder Stiffness", "Restricted Arm Rotation", "Night-Aching Shoulder Pain", "Adhesive Capsulitis"]
    },
    {
      id: 7,
      title: "Knee Pain Management",
      description: "Targeted support for knee osteoarthritis, meniscus tears, and patellar tracking problems. Strengthens quadriceps and hamstrings for joint relief.",
      iconName: "Heart",
      symptoms: ["Osteoarthritis Support", "Patellar Maltracking", "Meniscus Injury Recovery", "Knee Cracking & Pain"]
    },
    {
      id: 8,
      title: "Post-Surgery Rehabilitation",
      description: "Supervised and safe physical rehabilitation after knee replacement, hip surgery, ACL reconstruction, or fracture stabilization procedures.",
      iconName: "Stethoscope",
      symptoms: ["Total Knee/Hip Replacement", "ACL Reconstruction Rehab", "Post-Fracture Mobilization", "Tissue Healing Supervision"]
    },
    {
      id: 9,
      title: "Neurological Physiotherapy",
      description: "Re-educates motor pathways for patients recovery after stroke, Parkinson's disease, or multiple sclerosis, establishing balance and walk confidence.",
      iconName: "Brain",
      symptoms: ["Post-Stroke Hemiplegia", "Parkinson's Gait Training", "Spasticity Control", "Neuromuscular Coordination"]
    },
    {
      id: 10,
      title: "Elderly Mobility Therapy",
      description: "Gentle physical therapy tailored for seniors. Improves overall stability, prevents falls, enhances muscle tone, and retains independent home movement.",
      iconName: "UserCheck",
      symptoms: ["Age-Related Balance Loss", "Osteoporosis Care", "Frequent Fall Prevention", "General Deconditioning"]
    }
  ];

  // Map icon strings to Lucide components
  const getIcon = (name: string, isAlt: boolean) => {
    const iconClass = isAlt ? "h-6 w-6 text-med-teal" : "h-6 w-6 text-med-blue";
    switch (name) {
      case "Activity": return <Activity className={iconClass} />;
      case "Sparkles": return <Sparkles className={iconClass} />;
      case "Zap": return <Zap className={iconClass} />;
      case "Accessibility": return <Accessibility className={iconClass} />;
      case "PlusCircle": return <PlusCircle className={iconClass} />;
      case "Flame": return <Flame className={iconClass} />;
      case "Heart": return <Heart className={iconClass} />;
      case "Stethoscope": return <Stethoscope className={iconClass} />;
      case "Brain": return <Brain className={iconClass} />;
      case "UserCheck": return <UserCheck className={iconClass} />;
      default: return <Activity className={iconClass} />;
    }
  };

  const handleScrollToForm = (problem: string) => {
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      
      // Attempt to fill input
      const formInput = document.getElementById("problem") as HTMLInputElement | HTMLTextAreaElement | null;
      if (formInput) {
        formInput.value = `Treatment for: ${problem}`;
        // trigger standard synthetic react state update by emitting 'input'
        const event = new Event('input', { bubbles: true });
        formInput.dispatchEvent(event);
      }
    }
  };

  return (
    <section id="services" className="py-20 bg-slate-50 border-t border-slate-150">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest uppercase text-med-blue font-mono">Specialized Clinical Services</span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
            Our Core Physiotherapy Treatments
          </h2>
          <p className="font-sans text-slate-500 text-sm sm:text-base">
            Dr. Tanushri Talekar provides certified, evidence-based care techniques across a broad spectrum of acute, chronic, and surgical recovery conditions.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((svc, idx) => {
            const isAlt = svc.id % 2 === 0;
            const badgeBg = isAlt ? "bg-teal-50 border border-teal-100/40" : "bg-blue-50 border border-blue-100/40";
            const hoverBg = isAlt ? "group-hover:bg-med-teal" : "group-hover:bg-med-blue";
            const accentText = isAlt ? "group-hover:text-med-teal" : "group-hover:text-med-blue";
            const btnText = isAlt ? "text-med-teal hover:text-teal-700" : "text-med-blue hover:text-blue-700";

            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx % 3 * 0.1 }}
                className="group relative service-card flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm"
              >
                <div>
                  {/* Header Icon */}
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl transition-all mb-5 ${badgeBg} ${hoverBg}`}>
                    <div className="group-hover:hidden">{getIcon(svc.iconName, isAlt)}</div>
                    <div className="hidden group-hover:block text-white animate-in zoom-in-75 duration-150">
                      {/* Render white copy of icon */}
                      {svc.iconName === "Activity" && <Activity className="h-6 w-6 text-white" />}
                      {svc.iconName === "Sparkles" && <Sparkles className="h-6 w-6 text-white" />}
                      {svc.iconName === "Zap" && <Zap className="h-6 w-6 text-white" />}
                      {svc.iconName === "Accessibility" && <Accessibility className="h-6 w-6 text-white" />}
                      {svc.iconName === "PlusCircle" && <PlusCircle className="h-6 w-6 text-white" />}
                      {svc.iconName === "Flame" && <Flame className="h-6 w-6 text-white" />}
                      {svc.iconName === "Heart" && <Heart className="h-6 w-6 text-white" />}
                      {svc.iconName === "Stethoscope" && <Stethoscope className="h-6 w-6 text-white" />}
                      {svc.iconName === "Brain" && <Brain className="h-6 w-6 text-white" />}
                      {svc.iconName === "UserCheck" && <UserCheck className="h-6 w-6 text-white" />}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className={`font-display text-base font-bold text-slate-800 mb-2 transition-colors ${accentText}`}>
                    {svc.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-sm text-slate-500 leading-relaxed mb-5">
                    {svc.description}
                  </p>

                  {/* Bullets */}
                  <div className="border-t border-slate-100 pt-4 mb-6">
                    <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">Conditions Addressed</span>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                      {svc.symptoms.map((symp, sIdx) => (
                        <span key={sIdx} className="text-[11px] text-slate-600 font-medium flex items-center gap-1">
                          <span className={`h-1 w-1 rounded-full ${isAlt ? "bg-med-teal" : "bg-med-blue"}`} />
                          {symp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Booking CTA trigger */}
                <button
                  onClick={() => handleScrollToForm(svc.title)}
                  className={`inline-flex items-center gap-1.5 font-sans text-xs font-bold mt-auto pt-2 cursor-pointer pointer-events-auto ${btnText}`}
                >
                  <span>Request Treatment</span>
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </button>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
