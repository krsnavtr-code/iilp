"use client";

import GlaLandingTemplate, { GlaLandingData } from "@/app/components/templates/GlaLandingTemplate";

const data: GlaLandingData = {
  subdomain: "glaonlinebca",
  universityName: "GLA University Online",
  programName: "Online BCA",
  heroBgImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1900&q=85",
  heroTag: "Online Undergraduate Degree",
  heroTitlePrefix: "Launch your IT career with",
  heroTitleAccent: "GLA Online BCA",
  heroSubtitle:
    "A 3-year UGC-DEB entitled Online BCA from GLA University covering programming, databases, web technologies and software engineering.",
  heroChecks: ["NAAC A+ Accredited", "Live & Recorded Classes", "Flexible Online Exams", "Career Support"],
  heroFacts: [
    { value: "3 Years", label: "Duration" },
    { value: "6 Semesters", label: "Structure" },
    { value: "100% Online", label: "Learning Mode" },
  ],
  formTitle: "Request GLA Online BCA Details",
  formSubtitle: "Get fee structure, syllabus & eligibility guidance.",
  qualificationOptions: ["10+2 / 12th Passed", "Appearing in 12th", "Diploma Holder", "Other"],
  interestLabel: "Preferred Area",
  interestOptions: ["General BCA", "Web Development", "Data Analytics", "Cloud & Security", "Need Counselling"],
  stats: [
    { value: "3 Years", label: "Programme Duration" },
    { value: "6 Semesters", label: "Credit Structure" },
    { value: "NAAC A+", label: "University Grade" },
    { value: "UGC-DEB", label: "Entitled Degree" },
  ],
  overviewEyebrow: "PROGRAMME OVERVIEW",
  overviewTitle: "Why Choose GLA University Online BCA?",
  overviewDesc:
    "GLA University's Online BCA equips you with practical coding, database and web development skills for IT jobs or MCA.",
  overviewTicks: [
    "UGC-DEB entitled degree recognised for IT jobs and MCA admissions",
    "Interactive weekend live sessions with experienced faculty",
    "24/7 access to recorded lectures, e-books & coding labs",
    "Affordable semester-wise fee structure",
  ],
  overviewVisualBig: "NAAC A+",
  overviewVisualTitle: "Recognised Online BCA Degree",
  overviewVisualDesc: "Study from anywhere with complete LMS support and online proctored examinations.",
  whyEyebrow: "KEY HIGHLIGHTS",
  whyTitle: "Built for Aspiring Software Professionals",
  whySubtitle: "Flexible learning without compromising on technical depth.",
  whyCards: [
    { icon: "💻", title: "Practical Coding", desc: "Learn C, C++, Java, Python, DBMS and Web Technologies." },
    { icon: "🎥", title: "Live & Recorded Lectures", desc: "Attend live classes or revise anytime with recorded sessions." },
    { icon: "💳", title: "Affordable Fee", desc: "Budget-friendly semester fees with flexible payment options." },
  ],
  specialsEyebrow: "KEY DOMAINS",
  specialsTitle: "Core Computing Areas Covered",
  specialsSubtitle: "Gain practical exposure across software development.",
  specials: [
    { title: "Programming", desc: "C, C++, Java & Python" },
    { title: "Web Tech", desc: "HTML, CSS & JS" },
    { title: "Databases", desc: "SQL & RDBMS" },
    { title: "Networks", desc: "OS & Security" },
    { title: "Projects", desc: "Applied Software" },
  ],
  semestersEyebrow: "CURRICULUM",
  semestersTitle: "Year-Wise Structure",
  semestersSubtitle: "Indicative subjects across 6 semesters.",
  semesters: [
    { title: "Year 1 (Sem 1–2)", credits: "Foundation", subjects: ["C Programming", "Digital Electronics", "Data Structures", "Database Management Systems"] },
    { title: "Year 2 (Sem 3–4)", credits: "Core", subjects: ["Java Programming", "Operating Systems", "Computer Networks", "Web Technologies"] },
    { title: "Year 3 (Sem 5–6)", credits: "Advanced", subjects: ["Python Programming", "Software Engineering", "Major Project"] },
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
  feeTitle: "GLA Online BCA Fee Structure",
  feeDesc: "Request the latest semester-wise fee and scholarship details. University fees are separate.",
  faqs: [
    { q: "Is GLA Online BCA UGC-DEB entitled?", a: "Yes, GLA University Online programmes are UGC-DEB entitled." },
    { q: "What is the eligibility for GLA Online BCA?", a: "10+2 passed in any stream from a recognised board." },
  ],
  ctaEndTitle: "Ready to Apply for GLA Online BCA?",
  ctaEndDesc: "Speak with an academic counsellor for eligibility and fee details.",
  popupTitle: "Apply for GLA Online BCA",
  popupSubtitle: "Share your details for free counselling.",
};

export default function GlaOnlineBcaPage({ subdomain = "glaonlinebca" }: { subdomain?: string }) {
  return <GlaLandingTemplate data={data} subdomain={subdomain} />;
}
