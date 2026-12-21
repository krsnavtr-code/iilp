"use client";

import CuLandingTemplate, { CuLandingData } from "@/app/components/templates/CuLandingTemplate";

const data: CuLandingData = {
  subdomain: "cuonlinebca",
  universityName: "Chandigarh University Online",
  programName: "Online BCA",
  logoSrc: "/images/iimsr-logo.png",
  heroBgImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1900&q=85",
  heroTag: "Online undergraduate programme",
  heroTitlePrefix: "Start your tech career with",
  heroTitleAccent: "Online BCA",
  heroSubtitle:
    "Build a strong foundation in programming, databases, web development, cloud computing and software engineering through a flexible 3-year online undergraduate degree.",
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
  formSubtitle: "Get details about the Online BCA programme, eligibility, fees and admission process.",
  qualificationOptions: ["10+2 / 12th Passed", "Appearing in 12th", "Diploma Holder", "Other"],
  interestLabel: "Preferred Area",
  interestOptions: ["General BCA", "Web Development", "Data Analytics", "Cloud Computing", "Need counselling"],
  overviewTitle: "Chandigarh University Online BCA – Programme Overview",
  overviewSubtitle:
    "The Online Bachelor of Computer Applications programme is designed for 10+2 graduates who want to build practical computing and software skills.",
  overviewStats: [
    { value: "3 Years", label: "Duration" },
    { value: "6", label: "Semesters" },
    { value: "Online", label: "Learning mode" },
    { value: "10+2", label: "Eligibility" },
  ],
  whyTitle: "Why Explore Online BCA?",
  whySubtitle: "A structured undergraduate computing journey with practical projects and student support.",
  whyCards: [
    { icon: "💻", title: "Core Programming Skills", desc: "Learn C, C++, Java, Python, Data Structures and Database Management." },
    { icon: "🌐", title: "Web & Cloud Basics", desc: "Explore front-end, back-end web technologies and cloud fundamentals." },
    { icon: "🎓", title: "Flexible Online Format", desc: "Attend live weekend sessions or watch recorded lectures anytime." },
    { icon: "🧪", title: "Applied Projects", desc: "Complete coding assignments and semester projects." },
    { icon: "🧭", title: "Career Support", desc: "Resume preparation, interview tips and career guidance." },
    { icon: "📱", title: "Digital LMS", desc: "Access e-books, study materials and assessments online." },
  ],
  specialsTitle: "Key Learning Tracks in Online BCA",
  specialsSubtitle: "Develop skills across foundational and modern computing areas.",
  specials: [
    { title: "Programming & DSA", desc: "Master C, Python, Java and Data Structures & Algorithms.", pills: ["C/C++", "Python", "DSA"] },
    { title: "Web Development", desc: "Build responsive websites and full-stack web applications.", pills: ["HTML/CSS", "JavaScript", "Web Tech"] },
    { title: "Database & Cloud", desc: "Understand SQL, RDBMS and cloud deployment basics.", pills: ["SQL", "DBMS", "Cloud"] },
  ],
  syllabusTitle: "Online BCA Syllabus & Subjects",
  syllabusSubtitle: "Indicative subject areas across semesters.",
  semesters: [
    { title: "Year 1 (Sem 1–2)", credits: "Foundation", subjects: ["Computer Fundamentals & C Programming", "Digital Electronics", "Data Structures", "Database Management Systems", "Communication Skills"] },
    { title: "Year 2 (Sem 3–4)", credits: "Core Computing", subjects: ["Object-Oriented Programming (Java)", "Operating Systems", "Computer Networks", "Web Technologies", "Software Engineering"] },
    { title: "Year 3 (Sem 5–6)", credits: "Advanced & Project", subjects: ["Python Programming", "Cloud Computing Basics", "Information Security", "Major Project", "Electives"] },
  ],
  syllabusNote: "*Indicative programme outline; confirm the latest syllabus with CU Online.",
  eligibilityTitle: "Online BCA Eligibility Criteria",
  eligibilitySubtitle: "Check your academic background before applying.",
  eligibilityCards: [
    { title: "10+2 / Higher Secondary", desc: "Passed 10+2 examination in any stream from a recognised board." },
    { title: "No Entrance Exam", desc: "Direct admission based on 10+2 qualification and document verification." },
  ],
  eligibilityNote: "Submit your details to check eligibility for the current admission cycle.",
  feesTitle: "Online BCA Fees & Payment Options",
  feesSubtitle: "University fees are separate and subject to current intake terms.",
  feeBoxes: [
    { title: "Programme Fee", price: "Request Latest Fee", lines: ["Ask for the current total programme fee and applicable scholarship.", "Registration and examination charges may be additional."] },
    { title: "Flexible Payment", price: "EMI Options", lines: ["Ask about semester-wise payment and no-cost EMI options.", "Terms subject to eligibility."] },
  ],
  careersTitle: "Career Pathways After Online BCA",
  careersSubtitle: "Prepare for entry-level IT roles or postgraduate studies like MCA.",
  careers: [
    { title: "Junior Software Developer", desc: "Assist in coding, debugging and software maintenance." },
    { title: "Web Developer", desc: "Build and maintain websites and web applications." },
    { title: "IT Support Specialist", desc: "Support systems, networks and enterprise software." },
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
  bandTitle: "Ready to start your Online BCA?",
  bandSubtitle: "Get complete details about syllabus, eligibility and current fees.",
  faqs: [
    { q: "What is the duration of Chandigarh University Online BCA?", a: "It is a 3-year undergraduate programme divided into 6 semesters." },
    { q: "Can non-Maths students apply for Online BCA?", a: "Yes, students from any stream who have passed 10+2 from a recognised board can apply." },
  ],
  popupTitle: "Get Free BCA Counselling",
  popupSubtitle: "Share your details to receive programme and admission guidance.",
};

export default function CuOnlineBcaPage({ subdomain = "cuonlinebca" }: { subdomain?: string }) {
  return <CuLandingTemplate data={data} subdomain={subdomain} />;
}
