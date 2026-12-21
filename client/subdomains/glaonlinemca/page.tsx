"use client";

import GlaLandingTemplate, { GlaLandingData } from "@/app/components/templates/GlaLandingTemplate";

const data: GlaLandingData = {
  subdomain: "glaonlinemca",
  universityName: "GLA University Online",
  programName: "Online MCA",
  heroBgImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1900&q=85",
  heroTag: "Online Postgraduate Degree",
  heroTitlePrefix: "Upgrade your tech career with",
  heroTitleAccent: "GLA Online MCA",
  heroSubtitle:
    "A 2-year UGC-DEB entitled Online MCA from GLA University covering AI, Machine Learning, Cloud Computing, Data Analytics and Full Stack Development.",
  heroChecks: ["NAAC A+ Accredited", "Live & Recorded Classes", "Flexible Online Exams", "Career Support"],
  heroFacts: [
    { value: "2 Years", label: "Duration" },
    { value: "4 Semesters", label: "Structure" },
    { value: "100% Online", label: "Learning Mode" },
  ],
  formTitle: "Request GLA Online MCA Details",
  formSubtitle: "Get fee structure, syllabus & eligibility guidance.",
  qualificationOptions: ["BCA", "B.Sc. (CS / IT)", "B.Tech / B.E.", "Other Graduate Degree"],
  interestLabel: "Preferred Specialisation",
  interestOptions: ["AI & Machine Learning", "Data Analytics", "Cloud Computing", "Full Stack Development", "Need Counselling"],
  stats: [
    { value: "2 Years", label: "Programme Duration" },
    { value: "4 Semesters", label: "Credit Structure" },
    { value: "NAAC A+", label: "University Grade" },
    { value: "UGC-DEB", label: "Entitled Degree" },
  ],
  overviewEyebrow: "PROGRAMME OVERVIEW",
  overviewTitle: "Why Choose GLA University Online MCA?",
  overviewDesc:
    "GLA University's Online MCA prepares graduates and IT professionals for advanced software engineering, data science and cloud roles.",
  overviewTicks: [
    "UGC-DEB entitled postgraduate degree",
    "Interactive weekend live sessions with experienced faculty",
    "24/7 access to recorded lectures, e-books & coding labs",
    "Affordable semester-wise fee structure",
  ],
  overviewVisualBig: "NAAC A+",
  overviewVisualTitle: "Recognised Online MCA Degree",
  overviewVisualDesc: "Study from anywhere with complete LMS support and online proctored examinations.",
  whyEyebrow: "KEY HIGHLIGHTS",
  whyTitle: "Built for Tech Graduates & Working Professionals",
  whySubtitle: "Flexible learning without compromising on technical depth.",
  whyCards: [
    { icon: "🤖", title: "Modern Tech Stack", desc: "Learn AI/ML, Cloud Computing, Data Analytics and Full Stack." },
    { icon: "🎥", title: "Live & Recorded Lectures", desc: "Attend live classes or revise anytime with recorded sessions." },
    { icon: "💳", title: "Affordable Fee", desc: "Budget-friendly semester fees with flexible payment options." },
  ],
  specialsEyebrow: "KEY DOMAINS",
  specialsTitle: "Advanced Computing Areas Covered",
  specialsSubtitle: "Gain practical exposure across modern IT domains.",
  specials: [
    { title: "AI & ML", desc: "Intelligent Systems" },
    { title: "Data Analytics", desc: "Python & BI" },
    { title: "Cloud", desc: "AWS & Architecture" },
    { title: "Full Stack", desc: "Web & APIs" },
    { title: "Security", desc: "Network & Cyber" },
  ],
  semestersEyebrow: "CURRICULUM",
  semestersTitle: "Semester-Wise Structure",
  semestersSubtitle: "Indicative subjects across 4 semesters.",
  semesters: [
    { title: "Semester 1", credits: "Core", subjects: ["Advanced DBMS", "Computer Networks", "Python Programming", "Web Technologies"] },
    { title: "Semester 2", credits: "Core", subjects: ["Design & Analysis of Algorithms", "Software Testing", "Java / Enterprise Tech", "Electives"] },
    { title: "Semester 3–4", credits: "Specialisation", subjects: ["Machine Learning", "Cloud Computing", "Major Project / Dissertation"] },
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
  feeTitle: "GLA Online MCA Fee Structure",
  feeDesc: "Request the latest semester-wise fee and scholarship details. University fees are separate.",
  faqs: [
    { q: "Is GLA Online MCA UGC-DEB entitled?", a: "Yes, GLA University Online programmes are UGC-DEB entitled." },
    { q: "What is the eligibility for GLA Online MCA?", a: "BCA / B.Sc. (CS/IT) / B.Tech or any graduate with Mathematics at 10+2 or graduation level." },
  ],
  ctaEndTitle: "Ready to Apply for GLA Online MCA?",
  ctaEndDesc: "Speak with an academic counsellor for eligibility and fee details.",
  popupTitle: "Apply for GLA Online MCA",
  popupSubtitle: "Share your details for free counselling.",
};

export default function GlaOnlineMcaPage({ subdomain = "glaonlinemca" }: { subdomain?: string }) {
  return <GlaLandingTemplate data={data} subdomain={subdomain} />;
}
