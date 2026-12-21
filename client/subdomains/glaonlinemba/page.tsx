"use client";

import GlaLandingTemplate, { GlaLandingData } from "@/app/components/templates/GlaLandingTemplate";

const data: GlaLandingData = {
  subdomain: "glaonlinemba",
  universityName: "GLA University Online",
  programName: "Online MBA",
  heroBgImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1900&q=85",
  heroTag: "Online Postgraduate Degree",
  heroTitlePrefix: "Advance your management career with",
  heroTitleAccent: "GLA Online MBA",
  heroSubtitle:
    "A 2-year UGC-DEB entitled Online MBA from GLA University designed for graduates and working professionals seeking leadership roles.",
  heroChecks: ["NAAC A+ Accredited", "Live & Recorded Classes", "Flexible Online Exams", "Career Support"],
  heroFacts: [
    { value: "2 Years", label: "Duration" },
    { value: "4 Semesters", label: "Structure" },
    { value: "100% Online", label: "Learning Mode" },
  ],
  formTitle: "Request GLA Online MBA Details",
  formSubtitle: "Get fee structure, specialisations & eligibility guidance.",
  qualificationOptions: ["Graduate (Any Stream)", "B.Tech / B.E.", "BBA / B.Com", "Working Professional"],
  interestLabel: "Preferred Specialisation",
  interestOptions: ["Marketing", "Finance", "Human Resource", "Operations", "IT & Analytics", "Need Counselling"],
  stats: [
    { value: "2 Years", label: "Programme Duration" },
    { value: "4 Semesters", label: "Credit Structure" },
    { value: "NAAC A+", label: "University Grade" },
    { value: "UGC-DEB", label: "Entitled Degree" },
  ],
  overviewEyebrow: "PROGRAMME OVERVIEW",
  overviewTitle: "Why Choose GLA University Online MBA?",
  overviewDesc:
    "GLA University's Online MBA combines academic rigour with practical business case studies, preparing you for strategic management roles.",
  overviewTicks: [
    "UGC-DEB entitled degree recognised for corporate & government roles",
    "Interactive weekend live sessions with experienced faculty",
    "24/7 access to recorded lectures, e-books & assignments",
    "Affordable semester-wise fee structure",
  ],
  overviewVisualBig: "NAAC A+",
  overviewVisualTitle: "Recognised Online Management Degree",
  overviewVisualDesc: "Study from anywhere with complete LMS support and online proctored examinations.",
  whyEyebrow: "KEY HIGHLIGHTS",
  whyTitle: "Designed for Working Professionals & Graduates",
  whySubtitle: "Flexible learning without compromising on academic quality.",
  whyCards: [
    { icon: "📊", title: "Industry-Relevant Curriculum", desc: "Covers core management, finance, marketing, HR and operations." },
    { icon: "🎥", title: "Live & Recorded Lectures", desc: "Attend live classes or revise anytime with recorded sessions." },
    { icon: "💳", title: "Affordable Fee", desc: "Budget-friendly semester fees with flexible payment options." },
  ],
  specialsEyebrow: "SPECIALISATIONS",
  specialsTitle: "Choose Your MBA Specialisation",
  specialsSubtitle: "Align your degree with your target industry.",
  specials: [
    { title: "Marketing", desc: "Brand & Digital Strategy" },
    { title: "Finance", desc: "Corporate & Investment Finance" },
    { title: "Human Resource", desc: "Talent & People Management" },
    { title: "Operations", desc: "Supply Chain & Logistics" },
    { title: "IT & Analytics", desc: "Business Intelligence & Data" },
  ],
  semestersEyebrow: "CURRICULUM",
  semestersTitle: "Semester-Wise Structure",
  semestersSubtitle: "Indicative subjects across 4 semesters.",
  semesters: [
    { title: "Semester 1", credits: "Core", subjects: ["Management Principles", "Managerial Economics", "Accounting for Managers", "Business Communication"] },
    { title: "Semester 2", credits: "Core", subjects: ["Financial Management", "Marketing Management", "Human Resource Management", "Operations Management"] },
    { title: "Semester 3–4", credits: "Specialisation", subjects: ["Strategic Management", "Specialisation Electives", "Project / Dissertation"] },
  ],
  semestersNote: "*Indicative curriculum; confirm latest syllabus with GLA University Online.",
  stepsEyebrow: "ADMISSION PROCESS",
  stepsTitle: "4 Simple Steps to Enrol",
  stepsSubtitle: "Get guided support from enquiry to LMS access.",
  steps: [
    { num: "1", title: "Enquire", desc: "Submit your details for counselling." },
    { num: "2", title: "Verify", desc: "Submit graduation mark sheets & ID." },
    { num: "3", title: "Pay Fee", desc: "Complete semester fee payment." },
    { num: "4", title: "Start", desc: "Access LMS and begin classes." },
  ],
  feeTitle: "GLA Online MBA Fee Structure",
  feeDesc: "Request the latest semester-wise fee and scholarship details. University fees are separate.",
  faqs: [
    { q: "Is GLA Online MBA UGC-DEB entitled?", a: "Yes, GLA University Online programmes are UGC-DEB entitled." },
    { q: "What is the eligibility for GLA Online MBA?", a: "Graduation in any discipline from a recognised university." },
  ],
  ctaEndTitle: "Ready to Apply for GLA Online MBA?",
  ctaEndDesc: "Speak with an academic counsellor for eligibility and fee details.",
  popupTitle: "Apply for GLA Online MBA",
  popupSubtitle: "Share your details for free counselling.",
};

export default function GlaOnlineMbaPage({ subdomain = "glaonlinemba" }: { subdomain?: string }) {
  return <GlaLandingTemplate data={data} subdomain={subdomain} />;
}
