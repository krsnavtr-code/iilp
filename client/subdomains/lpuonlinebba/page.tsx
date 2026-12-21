"use client";

import LpuLandingTemplate, { LpuLandingData } from "@/app/components/templates/LpuLandingTemplate";

const data: LpuLandingData = {
  subdomain: "lpuonlinebba",
  universityName: "Lovely Professional University (LPU Online)",
  programName: "Online BBA",
  offerBarRight: "Online BBA Admission Enquiry • Request Current Offer Details",
  heroBgImage: "https://d34odytkc8nsi8.cloudfront.net/universities/banners/1763454309582-1.webp",
  logoSrc: "/images/iimsr-logo.png",
  kicker: "LOVELY PROFESSIONAL UNIVERSITY (LPU)",
  heroTitleLine1: "Same Degree.",
  heroTitleAccent: "Now Online.",
  heroTitleLine3: "Online BBA",
  heroCopy:
    "Start your business and management journey with the Online BBA from Lovely Professional University. Learn through live weekend classes, recorded lectures and an industry-oriented curriculum.",
  grantTitle: "Student Grant Options Available*",
  grantSubtitle: "Ask about current student grant and No-Cost EMI options.",
  heroPoints: [
    { icon: "₹", text: "No-Cost EMI options available*" },
    { icon: "🎓", text: "UGC-DEB Entitled Online Degree" },
    { icon: "💻", text: "Live + Recorded Lectures" },
    { icon: "🧭", text: "Placement & Career Support" },
  ],
  noteLine: "*Subject to university eligibility and current admission cycle terms.",
  formTitle: "Request LPU Online BBA Details",
  formSubtitle: "Get fee structure, syllabus & eligibility guidance.",
  qualificationOptions: ["10+2 / 12th Passed", "Appearing in 12th", "Diploma Holder", "Other"],
  interestLabel: "Preferred Area",
  interestOptions: ["General BBA", "Marketing", "Finance", "Human Resource", "Business Analytics", "Need Counselling"],
  proofItems: [
    { icon: "🏛️", value: "NAAC A++", label: "Accredited University" },
    { icon: "📜", value: "UGC-DEB", label: "Entitled Online Degree" },
    { icon: "⏱️", value: "3 Years", label: "6 Semesters" },
    { icon: "💻", value: "100% Online", label: "Flexible Learning" },
  ],
  whyEyebrow: "WHY LPU ONLINE BBA",
  whyTitle: "Build a Strong Foundation in Business & Management",
  whySubtitle: "Designed for 12th pass students and working learners seeking a recognised undergraduate management degree.",
  whyCards: [
    { icon: "📘", title: "Industry-Aligned Curriculum", desc: "Covers core management, accounting, marketing, operations and modern business analytics." },
    { icon: "🎥", title: "Live & Recorded Classes", desc: "Attend interactive weekend sessions or watch recorded lectures anytime on the LMS." },
    { icon: "🏆", title: "Same Degree Value", desc: "Earn a UGC-DEB entitled online degree recognised for jobs and higher studies like MBA." },
    { icon: "💳", title: "Affordable Fee & EMI", desc: "Semester-wise payment plans and No-Cost EMI options available for eligible students." },
    { icon: "🤝", title: "Career & Placement Support", desc: "Resume building, interview preparation and career guidance workshops." },
    { icon: "📱", title: "Dedicated LMS & App", desc: "Access e-books, assignments, discussion forums and exam schedules from anywhere." },
  ],
  specialsEyebrow: "KEY SUBJECT AREAS",
  specialsTitle: "What You Will Learn in Online BBA",
  specialsSubtitle: "Core business domains covered across 6 semesters.",
  specials: [
    "Principles of Management",
    "Financial Accounting",
    "Marketing Management",
    "Human Resource Management",
    "Business Economics",
    "Business Analytics",
    "Operations & Supply Chain",
    "Entrepreneurship",
  ],
  snapshotEyebrow: "PROGRAMME SNAPSHOT",
  snapshotTitle: "Eligibility & Fee Overview",
  snapshotSubtitle: "Confirm exact intake-wise fees and documents with our counsellor.",
  eligibilityTitle: "Eligibility Criteria",
  eligibilityPoints: [
    "10+2 (or equivalent) passed in any stream from a recognised board.",
    "Students awaiting 12th results may also enquire for upcoming cycle.",
    "No entrance exam required for admission.",
  ],
  feeTitle: "Fee & Payment Options",
  feePoints: [
    "Semester-wise and annual payment options available.",
    "No-Cost EMI and student grant options subject to eligibility.",
    "University fees are separate and paid directly to the university.",
  ],
  stepsEyebrow: "ADMISSION PROCESS",
  stepsTitle: "4 Simple Steps to Enrol",
  steps: [
    { num: "1", title: "Enquire Online", desc: "Submit your details for free counselling." },
    { num: "2", title: "Document Check", desc: "Verify 10th & 12th mark sheets and ID." },
    { num: "3", title: "Fee Payment", desc: "Pay semester fee or opt for EMI." },
    { num: "4", title: "Start Learning", desc: "Get LMS access and begin classes." },
  ],
  faqs: [
    { q: "Is LPU Online BBA valid for government jobs and MBA?", a: "Yes, LPU Online BBA is UGC-DEB entitled and valid for government exams and postgraduate admissions like MBA." },
    { q: "What is the duration of LPU Online BBA?", a: "It is a 3-year undergraduate programme divided into 6 semesters." },
    { q: "Are exams conducted online?", a: "Yes, assessments and examinations are conducted in online proctored mode as per university guidelines." },
  ],
  ctaTitle: "Ready to Start Your LPU Online BBA?",
  ctaSubtitle: "Get complete syllabus, fee structure and scholarship details.",
  noticeText: "Disclaimer: Independent admission guidance page by IIMSR. University fees are separate. Programme details are subject to Lovely Professional University norms.",
  popupTitle: "Apply for LPU Online BBA",
  popupSubtitle: "Share your details for free counselling & fee structure.",
};

export default function LpuOnlineBbaPage({ subdomain = "lpuonlinebba" }: { subdomain?: string }) {
  return <LpuLandingTemplate data={data} subdomain={subdomain} />;
}
