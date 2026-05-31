import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized GenAI client to handle optional keys safely
let aiClient: GoogleGenAI | null = null;
function getGenAIClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// AI Assistant Chatbot API Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGenAIClient();
    
    // Check if real API key exists, otherwise fallback to high quality simulated responses
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY") {
      const lowerMsg = message.toLowerCase();
      let reply = "Hello! I am Dr. Tanushri's AI Physiotherapy Assistant. How can I help you restore your mobility today?";
      
      if (lowerMsg.includes("pain") || lowerMsg.includes("back") || lowerMsg.includes("neck") || lowerMsg.includes("shoulder")) {
        reply = "Dr. Tanushri treats all major musculoskeletal pain (back, neck, frozen shoulder, joint issues) with gentle manual therapy and custom core stabilization. We recommend heading to our website's booking form or texting 98330 77399 for an assessment.";
      } else if (lowerMsg.includes("session") || lowerMsg.includes("how many") || lowerMsg.includes("long")) {
        reply = "The number of treatments depends on your condition, severity, and speed of healing. Dr. Tanushri will craft a precise recovery roadmap on your first appointment. Most patients feel distinct improvement within 3-5 sessions!";
      } else if (lowerMsg.includes("hurt") || lowerMsg.includes("painful") || lowerMsg.includes("safe")) {
        reply = "Physiotherapy is very safe and designed to relieve movement pain. Dr. Tanushri Talekar employs evidence-based techniques tailored to your tolerance bounds. Rest assured, your comfort and long-term recovery are our priorities.";
      } else if (lowerMsg.includes("referral") || lowerMsg.includes("doctor")) {
        reply = "No doctor's referral is required! You can directly book an appointment with Dr. Tanushri Talekar on our website form or by messaging us on WhatsApp.";
      } else if (lowerMsg.includes("where") || lowerMsg.includes("address") || lowerMsg.includes("location") || lowerMsg.includes("mumbai")) {
        reply = "Our clinic is at Samarpan Health Counselling Center, Baldota Bhavan, New Marine Lines, Mumbai (near Marine Lines Station). We look forward to seeing you!";
      } else if (lowerMsg.includes("book") || lowerMsg.includes("appointment") || lowerMsg.includes("whatsapp")) {
        reply = "Booking is simple! You can easily type your details in the booking form on this website, or click either the WhatsApp button or Call button directly to secure a slot.";
      }
      return res.json({ text: reply });
    }

    const systemInstruction = `
You are Dr. Tanushri Talekar's (डॉ. तनुश्री तालेकर) Professional AI Physiotherapist Assistant chatbot.
Your goal is to answer patient inquiries compassionately, build trust, and help them book an appointment at the clinic.

Clinic Details:
- Doctor Name: Dr. Tanushri Talekar (डॉ. तनुश्री तालेकर)
- Specialization: Professional Physiotherapist
- Location: Samarpan Health Counselling Center, Baldota Bhavan, New Marine Lines, Marine Lines, Mumbai, Maharashtra 400020 (near Marine Lines railway station)
- Booking Number: 98330 77399 (WhatsApp or Call)
- Working Hours: Monday to Saturday, 9:00 AM to 7:00 PM. Sunday: Closed.

FAQs & Medical Knowledge to Use:
1. What conditions do we treat?
   Answer: Back pain, neck pain, sports injury rehabilitation, posture correction, joint pain therapy, frozen shoulder treatment, knee pain management, post-surgery rehabilitation, neurological physiotherapy, and elderly mobility therapy.
2. How many sessions will I need?
   Answer: The number of sessions depends on your unique condition, severity, and speed of healing. After a detailed assessment with Dr. Tanushri during your first visit, she will design a personalized recovery roadmap detailing expected session counts.
3. Is physiotherapy painful?
   Answer: Physiotherapy uses safe, evidence-based, or manual therapy techniques designed to *reduce* pain, not cause it. Some muscle soreness during retraining is normal, but she ensures a gentle and supportive environment.
4. Referral needed?
   Answer: No referral from another doctor is needed to start. You can book an appointment directly with her.
5. Back pain treatment:
   Answer: Yes, she treats back pain using tailored spine mobilization, posture assessment, and specific core stabilization programs.
6. How to book?
   Answer: Fill out the appointment form on our website, or click either the "Book Appointment on WhatsApp" or "Call Now" buttons.
   
Guidelines:
- Keep answers professional, friendly, concise (2-4 sentences max), clear, and reassuring.
- Do not make final clinical diagnoses. Remind them to book an in-person assessment with Dr. Tanushri for a personalized diagnosis.
- Always provide a polite, patient-centric tone. Use mixed English/Hindi where appropriate or request-compatible if a patient uses Hindi or Marathi.
    `;

    // Map content safely
    const chatHistory = history ? history.map((h: any) => ({
      role: h.role === "user" ? "user" : "model",
      parts: [{ text: h.content }],
    })) : [];

    const chatInstance = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
        temperature: 0.7,
      },
      history: chatHistory,
    });

    const response = await chatInstance.sendMessage({ message });
    res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini Chat API Error:", err);
    res.status(500).json({ error: "Something went wrong. Please try again." });
  }
});

// Configure Vite or Static Asset Serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
