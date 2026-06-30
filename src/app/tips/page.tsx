"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronDown, ShieldAlert, Heart, Calendar } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
  category: "safety" | "nutrition" | "franchise";
}

const FAQS: FAQItem[] = [
  {
    category: "safety",
    question: "What are the rules of proper weightlifting form for compound movements?",
    answer: "1. Neutral Spine: Always keep your back straight during deadlifts and squats to protect your discs. 2. Control: Lift and lower weights under constant muscular tension, avoiding momentum or bouncing. 3. Breathing: Exhale during the exertion phase (concentric) and inhale as you lower the weight (eccentric). 4. Footing: Drive your heels into the floor to maintain proper balance."
  },
  {
    category: "safety",
    question: "How long should I rest between sets of high-intensity compound exercises?",
    answer: "Rest durations depend on your training goals: 1. Strength (1-5 reps): Rest 2-3 minutes to allow full ATP-CP recovery. 2. Hypertrophy (6-12 reps): Rest 60-90 seconds. 3. Endurance/HIIT: Rest 30-45 seconds or use active recovery intervals."
  },
  {
    category: "nutrition",
    question: "How do I calculate my daily protein and calorie requirements?",
    answer: "To calculate requirements: 1. Total Daily Energy Expenditure (TDEE): Calculate calories burned using your Basal Metabolic Rate (BMR) scaled by activity multiplier. 2. Calories: Consume a 300-500 calorie surplus to build muscle (bulking), or a 300-500 calorie deficit to lose fat (cutting). 3. Protein: Aim for 1.6 to 2.2 grams of protein per kilogram of body weight daily."
  },
  {
    category: "nutrition",
    question: "When should I consume meals relative to my workout window?",
    answer: "1. Pre-workout: Eat a meal rich in complex carbohydrates and moderate protein 2-3 hours before training. If 30-45 minutes before, opt for a small, fast-digesting carb snack. 2. Intra-workout: Stay hydrated with water or electrolytes. 3. Post-workout: Consume high-quality protein and simple carbs within 1-2 hours of training to initiate muscle protein synthesis."
  },
  {
    category: "franchise",
    question: "Can I enter any AB Fitness gym center in India with a single card?",
    answer: "Yes! If you purchase a Gold or Platinum membership plan, you receive complete All-India access. You can scan your digital gym card at any of our 25+ elite centers located in Mumbai, Delhi, Bengaluru, Pune, Hyderabad, Chennai, and other cities."
  },
  {
    category: "franchise",
    question: "How does the Sandbox simulator work for membership purchases?",
    answer: "Our local sandbox gateway simulates Razorpay card payments transactions without requiring real API credentials. When checkouts are initialized under development mode, a simulator modal opens. Clicking 'Simulate Success' bypasses signature verification and instantly activates your membership card."
  }
];

export default function TipsPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <>
      <Navbar />
      <main style={{ padding: "4rem 0", minHeight: "80vh" }}>
        <style dangerouslySetInnerHTML={{__html: `
          .faq-section-header {
            text-align: center;
            margin-bottom: 4rem;
          }
          .faq-list {
            max-width: 800px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
          }
          .faq-card {
            background-color: var(--bg-secondary);
            border: 1px solid var(--border-color);
            border-radius: var(--radius-lg);
            overflow: hidden;
            transition: border-color var(--transition-fast);
          }
          .faq-card.open {
            border-color: var(--primary);
          }
          .faq-trigger {
            width: 100%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem 2rem;
            background: none;
            border: none;
            color: var(--text-primary);
            font-family: var(--font-display);
            font-weight: 600;
            font-size: 1.1rem;
            cursor: pointer;
            text-align: left;
            gap: 1rem;
          }
          .faq-chevron {
            transition: transform var(--transition-normal);
            color: var(--primary);
            flex-shrink: 0;
          }
          .faq-card.open .faq-chevron {
            transform: rotate(180deg);
          }
          .faq-content {
            max-height: 0;
            overflow: hidden;
            transition: max-height var(--transition-normal) ease-in-out;
            background-color: rgba(255, 255, 255, 0.01);
          }
          .faq-card.open .faq-content {
            max-height: 500px;
          }
          .faq-inner-body {
            padding: 0 2rem 2rem 2rem;
            font-size: 0.95rem;
            color: var(--text-secondary);
            line-height: 1.6;
            border-top: 1px solid rgba(255,255,255,0.03);
            padding-top: 1.5rem;
          }
        `}} />

        <div className="container">
          <div className="faq-section-header">
            <div className="badge badge-primary" style={{ marginBottom: "1rem" }}>Fitness Guide</div>
            <h1>Safety Tips & FAQs</h1>
            <p className="text-muted" style={{ maxWidth: "600px", margin: "0.5rem auto 0 auto", fontSize: "1.05rem" }}>
              Master your lifting posture, optimize your post-workout nutrition, and get answers on franchise credentials.
            </p>
          </div>

          <div className="faq-list">
            {FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={idx} className={`faq-card ${isOpen ? "open" : ""}`}>
                  <button className="faq-trigger" onClick={() => toggleAccordion(idx)}>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      {faq.category === "safety" && <ShieldAlert size={18} style={{ color: "var(--primary)" }} />}
                      {faq.category === "nutrition" && <Heart size={18} style={{ color: "var(--secondary)" }} />}
                      {faq.category === "franchise" && <Calendar size={18} style={{ color: "var(--accent)" }} />}
                      {faq.question}
                    </span>
                    <ChevronDown size={18} className="faq-chevron" />
                  </button>
                  <div className="faq-content">
                    <div className="faq-inner-body">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
