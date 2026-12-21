"use client";

import GlaLandingTemplate, { GlaLandingData } from "@/app/components/templates/GlaLandingTemplate";

const data: GlaLandingData = {
  subdomain: "glaonlinebba",
  universityName: "GLA University Online",
  programName: "Online BBA",
  heroBgImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1900&q=85",
  heroTag: "Online Undergraduate Degree",
  heroTitlePrefix: "Start your business journey with",
  heroTitleAccent: "GLA Online BBA",
  heroSubtitle:
    "A 3-year UGC-DEB entitled Online BBA from GLA University designed for 10+2 graduates seeking a strong foundation in business and management.",
  heroChecks: ["NAAC A+ Accredited", "Live & Recorded Classes", "Flexible Online Exams", "Career Support"],
  heroFacts: [
    { value: "3 Years", label: "Duration" },
    { value: "6 Semesters", label: "Structure" },
    { value: "100% Online", label: "Learning Mode" },
  ],
  formTitle: "Request GLA Online BBA Details",
  formSubtitle: "Get fee structure, syllabus & eligibility guidance.",
  qualificationOptions: ["10+2 / 12th Passed", "Appearing in 12th", "Diploma Holder", "Other"],
  interestLabel: "Preferred Area",
  interestOptions: ["General BBA", "Marketing", "Finance", "Human Resource", "Need Counselling"],
  stats: [
    { value: "3 Years", label: "Programme Duration" },
    { value: "6 Semesters", label: "Credit Structure" },
    { value: "NAAC A+", label: "University Grade" },
    { value: "UGC-DEB", label: "Entitled Degree" },
  ],
  overviewEyebrow: "PROGRAMME OVERVIEW",
  overviewTitle: "Why Choose GLA University Online BBA?",
  overviewDesc:
    "GLA University's Online BBA builds core management, accounting, marketing and communication skills for corporate careers or MBA.",
  overviewTicks: [
    "UGC-DEB entitled degree recognised for jobs and MBA admissions",
    "Interactive weekend live sessions with experienced faculty",
    "24/7 access to recorded lectures, e-books & assignments",
    "Affordable semester-wise fee structure",
  ],
  overviewVisualBig: "NAAC A+",
  overviewVisualTitle: "Recognised Online BBA Degree",
  overviewVisualDesc: "Study from anywhere with complete LMS support and online proctored examinations.",
  whyEyebrow: "KEY HIGHLIGHTS",
  whyTitle: "Built for Future Business Leaders",
  whySubtitle: "Flexible learning without compromising on academic quality.",
  whyCards: [
    { icon: "📊", title: "Core Business Curriculum", desc: "Covers management, accounting, marketing, HR and business law." },
    { icon: "🎥", title: "Live & Recorded Lectures", desc: "Attend live classes or revise anytime with recorded sessions." },
    { icon: "💳", title: "Affordable Fee", desc: "Budget-friendly semester fees with flexible payment options." },
  ],
  specialsEyebrow: "KEY DOMAINS",
  specialsTitle: "Core Business Areas Covered",
  specialsSubtitle: "Gain practical exposure across management functions.",
  specials: [
    { title: "Management", desc: "Principles & OB" },
    { title: "Marketing", desc: "Consumer & Digital" },
    { title: "Finance", desc: "Accounting & Budgeting" },
    { title: "HR", desc: "People & Talent" },
    { title: "Analytics", desc: "Business Decisions" },
  ],
  semestersEyebrow: "CURRICULUM",
  semestersTitle: "Year-Wise Structure",
  semestersSubtitle: "Indicative subjects across 6 semesters.",
  semesters: [
    { title: "Year 1 (Sem 1–2)", credits: "Foundation", subjects: ["Principles of Management", "Financial Accounting", "Business Economics", "Business Communication"] },
    { title: "Year 2 (Sem 3–4)", credits: "Core", subjects: ["Marketing Management", "Human Resource Management", "Financial Management", "Business Law"] },
    { title: "Year 3 (Sem 5–6)", credits: "Advanced", subjects: ["Strategic Management", "Entrepreneurship", "Major Project"] },
  ],
  semestersNote: "*Indicative curriculum; confirm latest syllabus with GLA University Online.",
  stepsEyebrow: "ADMISSION PROCESS",
  stepsTitle: "4 Simple Steps to Enrol",
  stepsSubtitle: "Get guided support from enquiry to LMS access.",
  steps: [
    { num: "1", title: "Enquire", desc: "Submit your details for counselling." },
    { num: "2", title: "Verify", desc: "Submit 10th & 12th mark sheets & ID." },
    { num: "3", title: "Pay Fee", desc: "Complete semester fee payment." },
    { num: "4", title: "Start", desc: "Access LMS and begin classes." },
  ],
  feeTitle: "GLA Online BBA Fee Structure",
  feeDesc: "Request the latest semester-wise fee and scholarship details. University fees are separate.",
  faqs: [
    { q: "Is GLA Online BBA UGC-DEB entitled?", a: "Yes, GLA University Online programmes are UGC-DEB entitled." },
    { q: "What is the eligibility for GLA Online BBA?", a: "10+2 passed in any stream from a recognised board." },
  ],
  ctaEndTitle: "Ready to Apply for GLA Online BBA?",
  ctaEndDesc: "Speak with an academic counsellor for eligibility and fee details.",
  popupTitle: "Apply for GLA Online BBA",
  popupSubtitle: "Share your details for free counselling.",
};

export default function GlaOnlineBbaPage({ subdomain = "glaonlinebba" }: { subdomain?: string }) {
  return <GlaLandingTemplate data={data} subdomain={subdomain} />;
}
