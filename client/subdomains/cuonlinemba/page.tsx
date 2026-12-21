"use client";

import CuLandingTemplate, { CuLandingData } from "@/app/components/templates/CuLandingTemplate";

const data: CuLandingData = {
  subdomain: "cuonlinemba",
  universityName: "Chandigarh University Online",
  programName: "Online MBA",
  logoSrc: "/images/iimsr-logo.png",
  heroBgImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1900&q=85",
  heroTag: "Online postgraduate programme",
  heroTitlePrefix: "Accelerate your leadership career with",
  heroTitleAccent: "Online MBA",
  heroSubtitle:
    "Advance into management and leadership roles with a 2-year Online MBA covering Finance, Marketing, HR, International Business, Data Science and Business Analytics.",
  heroChecks: [
    "Live & recorded lectures",
    "Industry-aligned curriculum",
    "Flexible online learning",
    "Career assistance",
  ],
  heroFacts: [
    { value: "2 Years", label: "Programme duration" },
    { value: "4 Semesters", label: "Programme structure" },
    { value: "Online", label: "Mode of learning" },
  ],
  formTitle: "Request a Call Back",
  formSubtitle: "Get details about the Online MBA programme, eligibility, fees and admission process.",
  qualificationOptions: ["Graduate (Any Stream)", "B.Tech / B.E.", "BBA / B.Com", "Working Professional"],
  interestLabel: "Preferred Specialisation",
  interestOptions: ["Finance", "Marketing", "Human Resource", "Business Analytics", "International Business", "Need counselling"],
  overviewTitle: "Chandigarh University Online MBA – Programme Overview",
  overviewSubtitle:
    "The Online Master of Business Administration programme is designed for graduates and working professionals seeking career growth.",
  overviewStats: [
    { value: "2 Years", label: "Duration" },
    { value: "4", label: "Semesters" },
    { value: "Online", label: "Learning mode" },
    { value: "Graduate", label: "Eligibility" },
  ],
  whyTitle: "Why Explore Online MBA?",
  whySubtitle: "A structured postgraduate management journey with case studies and student support.",
  whyCards: [
    { icon: "📊", title: "Strategic Management", desc: "Master corporate strategy, financial decision-making and global business." },
    { icon: "📈", title: "In-Demand Specialisations", desc: "Choose from Finance, Marketing, HR, Business Analytics and more." },
    { icon: "🎓", title: "Flexible Online Format", desc: "Attend live weekend sessions or watch recorded lectures anytime." },
    { icon: "🧪", title: "Case-Based Learning", desc: "Apply management frameworks through real-world case studies." },
    { icon: "🧭", title: "Career Support", desc: "Resume preparation, interview prep and career guidance." },
    { icon: "📱", title: "Digital LMS", desc: "Access e-books, study materials and assessments online." },
  ],
  specialsTitle: "Explore Online MBA Specialisations",
  specialsSubtitle: "Choose a specialisation that aligns with your career goals.",
  specials: [
    { title: "Finance", desc: "Corporate finance, investment banking and financial risk management.", pills: ["Finance", "Investments", "Risk"] },
    { title: "Marketing", desc: "Brand management, digital marketing and consumer analytics.", pills: ["Marketing", "Branding", "Digital"] },
    { title: "Human Resource", desc: "Talent acquisition, HR analytics and organisational leadership.", pills: ["HR", "Leadership", "Talent"] },
    { title: "Business Analytics", desc: "Data-driven decision making, visualisation and predictive modelling.", pills: ["Analytics", "Data", "BI"] },
    { title: "International Business", desc: "Global trade, cross-border operations and international strategy.", pills: ["Global Trade", "Strategy", "Export"] },
  ],
  syllabusTitle: "Online MBA Syllabus & Subjects",
  syllabusSubtitle: "Indicative subject areas across 4 semesters.",
  semesters: [
    { title: "Semester 1", credits: "Core", subjects: ["Management Practices & OB", "Managerial Economics", "Accounting for Managers", "Business Statistics", "Marketing Management"] },
    { title: "Semester 2", credits: "Core", subjects: ["Financial Management", "Human Resource Management", "Operations Management", "Business Research Methods", "Business Analytics"] },
    { title: "Semester 3", credits: "Specialisation", subjects: ["Strategic Management", "Specialisation Electives", "Project Management", "Corporate Governance"] },
    { title: "Semester 4", credits: "Capstone", subjects: ["Advanced Specialisation Papers", "Master Project / Dissertation", "Entrepreneurship"] },
  ],
  syllabusNote: "*Indicative programme outline; confirm the latest syllabus with CU Online.",
  eligibilityTitle: "Online MBA Eligibility Criteria",
  eligibilitySubtitle: "Check your academic background before applying.",
  eligibilityCards: [
    { title: "Bachelor's Degree", desc: "Graduation in any discipline from a recognised university." },
    { title: "No Entrance Exam", desc: "Direct admission based on graduation qualification and document verification." },
  ],
  eligibilityNote: "Submit your details to check eligibility for the current admission cycle.",
  feesTitle: "Online MBA Fees & Payment Options",
  feesSubtitle: "University fees are separate and subject to current intake terms.",
  feeBoxes: [
    { title: "Programme Fee", price: "Request Latest Fee", lines: ["Ask for the current total programme fee and applicable scholarship.", "Registration and examination charges may be additional."] },
    { title: "Flexible Payment", price: "EMI Options", lines: ["Ask about semester-wise payment and no-cost EMI options.", "Terms subject to eligibility."] },
  ],
  careersTitle: "Career Pathways After Online MBA",
  careersSubtitle: "Prepare for mid-to-senior management roles across industries.",
  careers: [
    { title: "Marketing Manager", desc: "Lead brand strategy, digital campaigns and market growth." },
    { title: "Financial Manager", desc: "Oversee corporate finance, budgeting and investment decisions." },
    { title: "HR Business Partner", desc: "Drive talent strategy and organisational development." },
  ],
  learningTitle: "How Online Learning Works",
  learningSubtitle: "Flexible digital learning designed for working professionals.",
  learningCards: [
    { title: "Live & Recorded Sessions", desc: "Learn at your own pace with 24/7 LMS access." },
    { title: "Digital Resources", desc: "Access e-books, video lectures and case studies." },
    { title: "Online Assessments", desc: "Complete internal assessments and semester exams online." },
  ],
  stepsTitle: "Admission Process",
  stepsSubtitle: "4 simple steps to enrol.",
  steps: [
    { num: "1", title: "Programme counselling", desc: "Discuss specialisation, eligibility and fee." },
    { num: "2", title: "Online application", desc: "Complete the online registration." },
    { num: "3", title: "Document verification", desc: "Submit graduation mark sheets." },
    { num: "4", title: "Fee payment & access", desc: "Pay fee and get LMS access." },
  ],
  bandTitle: "Ready to start your Online MBA?",
  bandSubtitle: "Get complete details about syllabus, eligibility and current fees.",
  faqs: [
    { q: "What is the duration of Chandigarh University Online MBA?", a: "It is a 2-year postgraduate programme divided into 4 semesters." },
    { q: "Can working professionals pursue Online MBA?", a: "Yes, the flexible weekend live classes and recorded lectures are designed for working professionals." },
  ],
  popupTitle: "Get Free MBA Counselling",
  popupSubtitle: "Share your details to receive programme and admission guidance.",
};

export default function CuOnlineMbaPage({ subdomain = "cuonlinemba" }: { subdomain?: string }) {
  return <CuLandingTemplate data={data} subdomain={subdomain} />;
}
