"use client";

import CuLandingTemplate, { CuLandingData } from "@/app/components/templates/CuLandingTemplate";

const data: CuLandingData = {
  subdomain: "cuonlinebba",
  universityName: "Chandigarh University Online",
  programName: "Online BBA",
  logoSrc: "/images/iimsr-logo.png",
  heroBgImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1900&q=85",
  heroTag: "Online undergraduate programme",
  heroTitlePrefix: "Build your business career with",
  heroTitleAccent: "Online BBA",
  heroSubtitle:
    "Develop foundational skills in management, marketing, finance, human resources and business analytics through a flexible 3-year online undergraduate degree.",
  heroChecks: [
    "Live & recorded lectures",
    "Industry-aligned curriculum",
    "Flexible online learning",
    "Career assistance",
  ],
  heroFacts: [
    { value: "3 Years", label: "Programme duration" },
    { value: "6 Semesters", label: "Programme structure" },
    { value: "Online", label: "Mode of learning" },
  ],
  formTitle: "Request a Call Back",
  formSubtitle: "Get details about the Online BBA programme, eligibility, fees and admission process.",
  qualificationOptions: ["10+2 / 12th Passed", "Appearing in 12th", "Diploma Holder", "Other"],
  interestLabel: "Preferred Specialisation",
  interestOptions: ["General BBA", "Marketing", "Finance", "Human Resource", "Business Analytics", "Need counselling"],
  overviewTitle: "Chandigarh University Online BBA – Programme Overview",
  overviewSubtitle:
    "The Online Bachelor of Business Administration programme is designed for 10+2 graduates who want to build management and leadership capabilities.",
  overviewStats: [
    { value: "3 Years", label: "Duration" },
    { value: "6", label: "Semesters" },
    { value: "Online", label: "Learning mode" },
    { value: "10+2", label: "Eligibility" },
  ],
  whyTitle: "Why Explore Online BBA?",
  whySubtitle: "A structured undergraduate management journey with case studies and student support.",
  whyCards: [
    { icon: "📊", title: "Core Business Knowledge", desc: "Study management principles, accounting, marketing, economics and business law." },
    { icon: "📈", title: "Modern Electives", desc: "Explore digital marketing, financial analytics and entrepreneurship." },
    { icon: "🎓", title: "Flexible Online Format", desc: "Attend live weekend sessions or watch recorded lectures anytime." },
    { icon: "🧪", title: "Case-Based Learning", desc: "Apply business concepts through practical assignments and projects." },
    { icon: "🧭", title: "Career Support", desc: "Resume preparation, interview tips and career guidance." },
    { icon: "📱", title: "Digital LMS", desc: "Access e-books, study materials and assessments online." },
  ],
  specialsTitle: "Key Learning Areas in Online BBA",
  specialsSubtitle: "Develop skills across foundational and modern business domains.",
  specials: [
    { title: "Marketing Management", desc: "Understand consumer behaviour, branding and digital marketing.", pills: ["Marketing", "Branding", "Digital"] },
    { title: "Financial Management", desc: "Learn corporate finance, accounting and investment basics.", pills: ["Finance", "Accounting", "Analysis"] },
    { title: "Human Resources", desc: "Explore talent management, organisational behaviour and HR.", pills: ["HR", "Leadership", "People"] },
  ],
  syllabusTitle: "Online BBA Syllabus & Subjects",
  syllabusSubtitle: "Indicative subject areas across semesters.",
  semesters: [
    { title: "Year 1 (Sem 1–2)", credits: "Foundation", subjects: ["Principles of Management", "Financial Accounting", "Business Economics", "Business Communication", "Organisational Behaviour"] },
    { title: "Year 2 (Sem 3–4)", credits: "Core Business", subjects: ["Marketing Management", "Human Resource Management", "Financial Management", "Business Law", "Operations Management"] },
    { title: "Year 3 (Sem 5–6)", credits: "Electives & Project", subjects: ["Strategic Management", "Entrepreneurship", "Business Analytics", "Major Project", "Electives"] },
  ],
  syllabusNote: "*Indicative programme outline; confirm the latest syllabus with CU Online.",
  eligibilityTitle: "Online BBA Eligibility Criteria",
  eligibilitySubtitle: "Check your academic background before applying.",
  eligibilityCards: [
    { title: "10+2 / Higher Secondary", desc: "Passed 10+2 examination in any stream from a recognised board." },
    { title: "No Entrance Exam", desc: "Direct admission based on 10+2 qualification and document verification." },
  ],
  eligibilityNote: "Submit your details to check eligibility for the current admission cycle.",
  feesTitle: "Online BBA Fees & Payment Options",
  feesSubtitle: "University fees are separate and subject to current intake terms.",
  feeBoxes: [
    { title: "Programme Fee", price: "Request Latest Fee", lines: ["Ask for the current total programme fee and applicable scholarship.", "Registration and examination charges may be additional."] },
    { title: "Flexible Payment", price: "EMI Options", lines: ["Ask about semester-wise payment and no-cost EMI options.", "Terms subject to eligibility."] },
  ],
  careersTitle: "Career Pathways After Online BBA",
  careersSubtitle: "Prepare for entry-level management roles or postgraduate studies like MBA.",
  careers: [
    { title: "Marketing Executive", desc: "Support brand campaigns, digital marketing and sales." },
    { title: "Financial Analyst Assistant", desc: "Assist with financial reporting, budgeting and analysis." },
    { title: "HR Coordinator", desc: "Support recruitment, onboarding and employee engagement." },
  ],
  learningTitle: "How Online Learning Works",
  learningSubtitle: "Flexible digital learning designed for students and working learners.",
  learningCards: [
    { title: "Live & Recorded Sessions", desc: "Learn at your own pace with 24/7 LMS access." },
    { title: "Digital Resources", desc: "Access e-books, video lectures and practice quizzes." },
    { title: "Online Assessments", desc: "Complete internal assessments and semester exams online." },
  ],
  stepsTitle: "Admission Process",
  stepsSubtitle: "4 simple steps to enrol.",
  steps: [
    { num: "1", title: "Programme counselling", desc: "Discuss eligibility, fee and admission cycle." },
    { num: "2", title: "Online application", desc: "Complete the online registration." },
    { num: "3", title: "Document verification", desc: "Submit 10th & 12th mark sheets." },
    { num: "4", title: "Fee payment & access", desc: "Pay fee and get LMS access." },
  ],
  bandTitle: "Ready to start your Online BBA?",
  bandSubtitle: "Get complete details about syllabus, eligibility and current fees.",
  faqs: [
    { q: "What is the duration of Chandigarh University Online BBA?", a: "It is a 3-year undergraduate programme divided into 6 semesters." },
    { q: "Can I pursue an MBA after Online BBA?", a: "Yes, the UGC-DEB entitled Online BBA degree is valid for MBA admissions in India and abroad." },
  ],
  popupTitle: "Get Free BBA Counselling",
  popupSubtitle: "Share your details to receive programme and admission guidance.",
};

export default function CuOnlineBbaPage({ subdomain = "cuonlinebba" }: { subdomain?: string }) {
  return <CuLandingTemplate data={data} subdomain={subdomain} />;
}
