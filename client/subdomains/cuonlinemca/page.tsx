"use client";

import CuLandingTemplate, { CuLandingData } from "@/app/components/templates/CuLandingTemplate";

const data: CuLandingData = {
  subdomain: "cuonlinemca",
  universityName: "Chandigarh University Online",
  programName: "Online MCA",
  logoSrc: "/images/iimsr-logo.png",
  heroBgImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1900&q=85",
  heroTag: "Online postgraduate programme",
  heroTitlePrefix: "Build advanced tech skills with",
  heroTitleAccent: "Online MCA",
  heroSubtitle:
    "Prepare for a technology-driven career with a postgraduate programme covering programming, databases, networking, web technologies, artificial intelligence and emerging areas of computing.",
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
  formSubtitle: "Get details about the Online MCA programme, eligibility, fees and admission process.",
  qualificationOptions: ["BCA", "B.Sc. Computer Science / IT", "B.E. / B.Tech. CSE / IT", "Other Graduate Degree"],
  interestLabel: "Preferred Specialisation",
  interestOptions: [
    "Agentic AI",
    "Artificial Intelligence & Machine Learning",
    "Data Analytics",
    "Cloud Computing",
    "Full Stack Development",
    "Need counselling",
  ],
  overviewTitle: "Chandigarh University Online MCA – Programme Overview",
  overviewSubtitle:
    "The Online Master of Computer Applications programme is designed for graduates who want to deepen their understanding of computing and build capabilities in modern technology domains.",
  overviewStats: [
    { value: "2 Years", label: "Duration" },
    { value: "4", label: "Semesters" },
    { value: "Online", label: "Learning mode" },
    { value: "80", label: "Credits (programme scheme)" },
  ],
  whyTitle: "Why Explore Online MCA?",
  whySubtitle: "A structured learning journey that combines core computing concepts with specialist technology areas and student support.",
  whyCards: [
    { icon: "💻", title: "Core computing knowledge", desc: "Study programming, advanced databases, computer networks, web programming, algorithms and software-related concepts." },
    { icon: "🤖", title: "Emerging technologies", desc: "Explore areas such as artificial intelligence, machine learning, data analytics, cloud computing and Agentic AI." },
    { icon: "🎓", title: "Flexible online format", desc: "Access live and recorded learning sessions so you can plan study alongside work or other commitments." },
    { icon: "🧪", title: "Applied learning", desc: "Build understanding through projects, practical activities and application-oriented learning." },
    { icon: "🧭", title: "Career support", desc: "Explore career guidance, resume preparation and interview support available through student services." },
    { icon: "🌐", title: "Learn from anywhere", desc: "Study online with access to digital learning resources and a learner support ecosystem." },
  ],
  specialsTitle: "Explore Online MCA Specialisations",
  specialsSubtitle: "Choose an area that aligns with your interests. Availability may vary by intake.",
  specials: [
    { title: "Agentic AI", desc: "Explore autonomous AI agents, language models, multi-agent systems and intelligent workflows.", pills: ["AI Agents", "LLMs", "Intelligent Systems"] },
    { title: "Artificial Intelligence & Machine Learning", desc: "Understand machine learning methods, statistical techniques and AI applications.", pills: ["Machine Learning", "Deep Learning", "AI"] },
    { title: "Data Analytics", desc: "Develop skills to work with data, identify patterns and communicate insights.", pills: ["Python", "SQL", "Analytics"] },
    { title: "Cloud Computing", desc: "Explore cloud platforms, virtualisation, cloud infrastructure and deployment concepts.", pills: ["Cloud Platforms", "Virtualisation", "Infrastructure"] },
    { title: "Full Stack Development", desc: "Build understanding of front-end and back-end development, web applications and tools.", pills: ["Web Development", "UI", "Backend"] },
  ],
  syllabusTitle: "Online MCA Syllabus & Subjects",
  syllabusSubtitle: "Indicative subject areas from the programme scheme.",
  semesters: [
    { title: "Semester 1", credits: "20 Credits*", subjects: ["Advanced Database Management System", "Advanced Computer Networks", "Web Programming", "Python Programming", "Network Security and Cryptography"] },
    { title: "Semester 2", credits: "20 Credits*", subjects: ["Advanced Internet Programming", "Design and Analysis of Algorithms", "Software Testing", "Programme Electives", "Application development topics"] },
    { title: "Semester 3", credits: "20 Credits*", subjects: ["Machine Learning", "Data Analytics", "Cloud Computing", "Advanced technology electives", "Applied computing topics"] },
    { title: "Semester 4", credits: "20 Credits*", subjects: ["Specialisation-focused subjects", "Project / application-oriented work", "Advanced computing topics", "Electives as per selected track"] },
  ],
  syllabusNote: "*Credit and subject distribution shown as an indicative programme outline; confirm the latest syllabus with CU Online.",
  eligibilityTitle: "Online MCA Eligibility Criteria",
  eligibilitySubtitle: "Applicants should check their academic background against the university's current admission criteria.",
  eligibilityCards: [
    { title: "Eligible qualifying degrees", desc: "Graduation in BCA, B.Sc. (Computer Science / IT), B.E. / B.Tech. (CSE / IT) or an equivalent relevant qualification." },
    { title: "Graduates from other streams", desc: "Graduation in any stream may be considered where Mathematics, Business Mathematics, Programming or Statistics was studied at 10+2 or graduation level." },
  ],
  eligibilityNote: "Not sure whether your degree qualifies? Submit your details and ask for an eligibility check before applying.",
  feesTitle: "Online MCA Fees & Payment Options",
  feesSubtitle: "Fee information may change by intake, scholarship eligibility and payment plan. University fees are separate.",
  feeBoxes: [
    { title: "Programme Fee", price: "Request Latest Fee", lines: ["Ask for the current total programme fee and applicable scholarship.", "Registration and examination charges may be additional."] },
    { title: "Flexible Payment", price: "EMI Options", lines: ["Ask about semester-wise payment, no-cost EMI and available offers.", "Scholarship and EMI terms are subject to eligibility."] },
  ],
  careersTitle: "Career Pathways After Online MCA",
  careersSubtitle: "The skills developed during an MCA may be relevant to a range of technology roles.",
  careers: [
    { title: "Software Developer", desc: "Work on software applications, coding, testing and application maintenance." },
    { title: "Web / Full Stack Developer", desc: "Build and maintain web applications across front-end and back-end technologies." },
    { title: "Data Analyst", desc: "Work with datasets, reporting tools and analytical methods to support decisions." },
    { title: "Cloud Support Associate", desc: "Support cloud environments, deployment workflows and infrastructure operations." },
    { title: "AI / ML Associate", desc: "Contribute to data preparation, model workflows and AI-enabled applications." },
    { title: "Database Administrator", desc: "Assist with database management, performance, security and data availability." },
  ],
  learningTitle: "How Online Learning Works",
  learningSubtitle: "Understand the learning experience and student support before you enrol.",
  learningCards: [
    { title: "Live & recorded sessions", desc: "Use scheduled live learning and recordings to revisit concepts and manage your study time." },
    { title: "Digital learning resources", desc: "Access study material and programme information through the university's online learning environment." },
    { title: "Assessment & projects", desc: "Complete internal assessments, semester examinations and application-oriented project work." },
  ],
  stepsTitle: "Admission Process",
  stepsSubtitle: "A counsellor can guide you through the steps and help you understand the documents required.",
  steps: [
    { num: "1", title: "Programme counselling", desc: "Discuss your preferred specialisation, eligibility, fee and admission cycle." },
    { num: "2", title: "Online application", desc: "Complete the online registration and application with the required details." },
    { num: "3", title: "Document verification", desc: "Submit academic documents for review and eligibility confirmation." },
    { num: "4", title: "Fee payment & access", desc: "Complete the applicable fee payment and follow instructions for portal access." },
  ],
  bandTitle: "Take the next step towards your technology goals",
  bandSubtitle: "Get detailed information about Online MCA, specialisations, eligibility, syllabus and current fees.",
  faqs: [
    { q: "What is the duration of Chandigarh University Online MCA?", a: "The programme is presented as a two-year postgraduate programme divided into four semesters." },
    { q: "What is the eligibility for Online MCA?", a: "Relevant computing degrees such as BCA, B.Sc. CS/IT and B.E./B.Tech. CSE/IT are listed. Graduates from other streams may also be considered with Mathematics at 10+2 or graduation." },
    { q: "Are classes live or recorded?", a: "The programme information describes a mix of live and recorded lectures." },
  ],
  popupTitle: "Get Free MCA Counselling",
  popupSubtitle: "Share your details to receive programme and admission guidance.",
};

export default function CuOnlineMcaPage({ subdomain = "cuonlinemca" }: { subdomain?: string }) {
  return <CuLandingTemplate data={data} subdomain={subdomain} />;
}
