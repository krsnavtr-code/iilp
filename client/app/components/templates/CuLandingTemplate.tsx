"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import CompliantFooter from "@/app/components/CompliantFooter";

export interface CuLandingData {
  subdomain: string;
  universityName: string;
  programName: string;
  logoSrc: string;
  heroBgImage: string;
  heroTag: string;
  heroTitlePrefix: string;
  heroTitleAccent: string;
  heroSubtitle: string;
  heroChecks: string[];
  heroFacts: { value: string; label: string }[];
  formTitle: string;
  formSubtitle: string;
  qualificationOptions: string[];
  interestLabel: string;
  interestOptions: string[];
  overviewTitle: string;
  overviewSubtitle: string;
  overviewStats: { value: string; label: string }[];
  whyTitle: string;
  whySubtitle: string;
  whyCards: { icon: string; title: string; desc: string }[];
  specialsTitle: string;
  specialsSubtitle: string;
  specials: { title: string; desc: string; pills: string[] }[];
  syllabusTitle: string;
  syllabusSubtitle: string;
  semesters: { title: string; credits: string; subjects: string[] }[];
  syllabusNote: string;
  eligibilityTitle: string;
  eligibilitySubtitle: string;
  eligibilityCards: { title: string; desc: string }[];
  eligibilityNote: string;
  feesTitle: string;
  feesSubtitle: string;
  feeBoxes: { title: string; price: string; lines: string[] }[];
  careersTitle: string;
  careersSubtitle: string;
  careers: { title: string; desc: string }[];
  learningTitle: string;
  learningSubtitle: string;
  learningCards: { title: string; desc: string }[];
  stepsTitle: string;
  stepsSubtitle: string;
  steps: { num: string; title: string; desc: string }[];
  bandTitle: string;
  bandSubtitle: string;
  faqs: { q: string; a: string }[];
  popupTitle: string;
  popupSubtitle: string;
}

const WA_NUMBER = "919266585858";

export default function CuLandingTemplate({
  data,
  subdomain,
}: {
  data: CuLandingData;
  subdomain: string;
}) {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isModalOpen]);

  const goToThankYou = () => {
    if (typeof window !== "undefined") {
      const pathname = window.location.pathname;
      if (pathname.startsWith(`/${subdomain}`)) {
        router.push(`/${subdomain}/thank-you`);
        return;
      }
    }
    router.push("/thank-you");
  };

  const handleLeadSubmit = async (e: FormEvent<HTMLFormElement>, source: string) => {
    e.preventDefault();
    if (isSubmitting) return;
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      qualification: String(fd.get("qualification") || "").trim(),
      specialisation: String(fd.get("interest") || "").trim(),
      subdomain: subdomain || data.subdomain,
      university: data.universityName,
      program: data.programName,
      source,
    };

    setIsSubmitting(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Submission failed. Please try again.");
      form.reset();
      setIsModalOpen(false);
      goToThankYou();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#17243a] font-sans antialiased selection:bg-[#f4b323] selection:text-[#102d59]">
      {/* Google Tag (AW-18611136763) */}
      <Script
        async
        src="https://www.googletagmanager.com/gtm.js?id=AW-18611136763"
        strategy="afterInteractive"
      />
      <Script
        id={`gtag-aw-${subdomain}-page`}
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `,
        }}
      />

      {/* Top Strip */}
      <div className="bg-[#102d59] text-white text-center py-2 px-3 text-[13px]">
        Admissions Open • <b className="text-[#ffd15c]">Get programme details and free counselling</b>
      </div>

      {/* Header */}
      <header className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <a href="#top" className="block" aria-label={data.universityName}>
          <img
            src={data.logoSrc}
            alt={`${data.universityName} logo`}
            className="w-[170px] sm:w-[260px] max-w-full h-auto object-contain"
          />
        </a>
        <a
          href="tel:+919266585858"
          className="bg-[#f4b323] hover:bg-[#ffd15c] text-[#102d59] px-3 sm:px-4 py-2.5 sm:py-3 rounded-[5px] font-extrabold text-xs sm:text-sm whitespace-nowrap transition-colors"
        >
          ☎ Call Now
        </a>
      </header>

      {/* Nav */}
      <nav className="border-y border-[#edf0f4] bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-2.5 flex gap-4 sm:gap-6 items-center flex-wrap text-[13px] font-bold text-[#27466e]">
          <a href="#overview" className="hover:text-[#d28b00]">Programme Overview</a>
          <a href="#specialisations" className="hover:text-[#d28b00]">Specialisations</a>
          <a href="#syllabus" className="hover:text-[#d28b00]">Syllabus</a>
          <a href="#eligibility" className="hover:text-[#d28b00]">Eligibility</a>
          <a href="#fees" className="hover:text-[#d28b00]">Fees</a>
          <a href="#faq" className="hover:text-[#d28b00]">FAQs</a>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="top"
        className="text-white py-14 sm:py-16 px-6 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(110deg,rgba(7,28,59,.97),rgba(16,65,119,.84)),url('${data.heroBgImage}')`,
        }}
      >
        <div className="max-w-[1160px] mx-auto grid lg:grid-cols-[1.08fr_0.92fr] gap-8 sm:gap-10 items-center">
          <div>
            <span className="inline-block bg-white/15 border border-white/40 text-[#ffdb79] px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-wider uppercase">
              {data.heroTag}
            </span>
            <h1 className="text-[36px] sm:text-[52px] lg:text-[58px] font-black leading-[1.07] tracking-tight my-4 text-white">
              {data.heroTitlePrefix}{" "}
              <span className="text-[#ffd15c]">{data.heroTitleAccent}</span>
            </h1>
            <p className="text-base sm:text-[17px] text-[#e2eaf4] max-w-[620px] leading-relaxed">
              {data.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-3 my-6 text-sm">
              {data.heroChecks.map((chk, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  <span className="text-[#ffd15c] font-black">✓</span>
                  <span>{chk}</span>
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="bg-[#f4b323] hover:bg-[#ffd15c] text-[#102d59] px-5 py-3.5 rounded-[5px] font-black cursor-pointer transition-colors"
            >
              Get Free Counselling →
            </button>
            <div className="flex gap-6 flex-wrap mt-6">
              {data.heroFacts.map((f, i) => (
                <div key={i} className="border-l-2 border-[#f4b323] pl-3">
                  <strong className="block text-[19px] text-[#ffd15c]">{f.value}</strong>
                  <small className="text-[#e5edf7]">{f.label}</small>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Form */}
          <div id="enquiry" className="bg-white text-[#17243a] p-6 sm:p-7 rounded-[11px] shadow-[0_15px_50px_rgba(0,21,45,0.4)]">
            <h2 className="text-2xl font-extrabold text-[#102d59] mb-1">{data.formTitle}</h2>
            <p className="text-[#66748a] text-[13px] mb-4">{data.formSubtitle}</p>
            <form onSubmit={(e) => handleLeadSubmit(e, `${data.programName} Hero Form`)}>
              <input
                name="name"
                placeholder="Full Name"
                required
                className="w-full p-3 my-1.5 border border-[#d6dfeb] rounded-[5px] text-sm bg-white outline-none focus:border-[#1769aa]"
              />
              <input
                name="phone"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                placeholder="10-digit Mobile Number"
                required
                className="w-full p-3 my-1.5 border border-[#d6dfeb] rounded-[5px] text-sm bg-white outline-none focus:border-[#1769aa]"
              />
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                required
                className="w-full p-3 my-1.5 border border-[#d6dfeb] rounded-[5px] text-sm bg-white outline-none focus:border-[#1769aa]"
              />
              <select
                name="qualification"
                required
                className="w-full p-3 my-1.5 border border-[#d6dfeb] rounded-[5px] text-sm bg-white outline-none focus:border-[#1769aa]"
              >
                <option value="">Highest Qualification</option>
                {data.qualificationOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <select
                name="interest"
                required
                className="w-full p-3 my-1.5 border border-[#d6dfeb] rounded-[5px] text-sm bg-white outline-none focus:border-[#1769aa]"
              >
                <option value="">{data.interestLabel}</option>
                {data.interestOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              {errorMsg && <p className="text-xs text-red-600 mt-1">{errorMsg}</p>}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2.5 bg-[#f4b323] hover:bg-[#ffd15c] text-[#102d59] py-3.5 rounded-[5px] font-black cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? "Submitting..." : "Get Programme Details →"}
              </button>
              <p className="text-[10px] mt-2.5 text-[#8a94a4]">
                By submitting, you agree to be contacted by IIMSR regarding programme information. University fees are separate.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section id="overview" className="py-14 sm:py-16 px-6">
        <div className="max-w-[1160px] mx-auto">
          <h2 className="text-center text-[#102d59] text-3xl sm:text-[34px] font-black mb-3">{data.overviewTitle}</h2>
          <p className="text-center text-[#637086] max-w-[780px] mx-auto mb-9">{data.overviewSubtitle}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            {data.overviewStats.map((st, i) => (
              <div key={i} className="bg-white border border-[#e3eaf2] rounded-lg text-center py-5 px-3">
                <strong className="block text-[#1769aa] text-[22px] font-black">{st.value}</strong>
                <span className="text-[13px] text-[#637086]">{st.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-14 sm:py-16 px-6 bg-[#f2f7fc]">
        <div className="max-w-[1160px] mx-auto">
          <h2 className="text-center text-[#102d59] text-3xl sm:text-[34px] font-black mb-3">{data.whyTitle}</h2>
          <p className="text-center text-[#637086] max-w-[780px] mx-auto mb-9">{data.whySubtitle}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4.5">
            {data.whyCards.map((c, i) => (
              <div key={i} className="border border-[#e3eaf2] p-6 rounded-[9px] bg-white shadow-[0_4px_16px_rgba(16,45,89,0.03)]">
                <div className="text-2xl">{c.icon}</div>
                <h3 className="mt-2.5 mb-1.5 text-[#102d59] text-lg font-bold">{c.title}</h3>
                <p className="text-[#637086] text-sm">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialisations */}
      <section id="specialisations" className="py-14 sm:py-16 px-6">
        <div className="max-w-[1160px] mx-auto">
          <h2 className="text-center text-[#102d59] text-3xl sm:text-[34px] font-black mb-3">{data.specialsTitle}</h2>
          <p className="text-center text-[#637086] max-w-[780px] mx-auto mb-9">{data.specialsSubtitle}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4.5">
            {data.specials.map((sp, i) => (
              <div key={i} className="border border-[#e3eaf2] border-t-4 border-t-[#f4b323] p-6 rounded-[9px] bg-white shadow-[0_4px_16px_rgba(16,45,89,0.03)]">
                <h3 className="text-[#102d59] text-lg font-bold mb-2">{sp.title}</h3>
                <p className="text-[#637086] text-sm mb-3">{sp.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {sp.pills.map((pill) => (
                    <span key={pill} className="bg-[#edf4fb] text-[#17477d] px-2.5 py-1 rounded-full text-[11px] font-bold">
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            <div className="border border-[#e3eaf2] border-t-4 border-t-[#f4b323] p-6 rounded-[9px] bg-white shadow-[0_4px_16px_rgba(16,45,89,0.03)] flex flex-col justify-between">
              <div>
                <h3 className="text-[#102d59] text-lg font-bold mb-2">Need help choosing?</h3>
                <p className="text-[#637086] text-sm mb-4">Speak with a counsellor to understand the current options and which study area aligns with your goals.</p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="bg-[#f4b323] hover:bg-[#ffd15c] text-[#102d59] px-4 py-3 rounded-[5px] font-black text-sm cursor-pointer w-fit"
              >
                Talk to Counsellor
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Syllabus */}
      <section id="syllabus" className="py-14 sm:py-16 px-6 bg-[#f2f7fc]">
        <div className="max-w-[1160px] mx-auto">
          <h2 className="text-center text-[#102d59] text-3xl sm:text-[34px] font-black mb-3">{data.syllabusTitle}</h2>
          <p className="text-center text-[#637086] max-w-[780px] mx-auto mb-9">{data.syllabusSubtitle}</p>
          <div className="grid md:grid-cols-2 gap-4">
            {data.semesters.map((sem, i) => (
              <div key={i} className="bg-white border border-[#e3eaf2] rounded-[9px] p-5">
                <h3 className="text-[#102d59] font-bold text-lg mb-3 flex justify-between">
                  <span>{sem.title}</span>
                  <span className="text-sm text-[#1769aa]">{sem.credits}</span>
                </h3>
                <ul className="list-disc pl-5 text-[#59677a] text-sm space-y-1">
                  {sem.subjects.map((sub, idx) => (
                    <li key={idx}>{sub}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-[#8a94a4] text-center mt-4">{data.syllabusNote}</p>
        </div>
      </section>

      {/* Eligibility */}
      <section id="eligibility" className="py-14 sm:py-16 px-6">
        <div className="max-w-[1160px] mx-auto">
          <h2 className="text-center text-[#102d59] text-3xl sm:text-[34px] font-black mb-3">{data.eligibilityTitle}</h2>
          <p className="text-center text-[#637086] max-w-[780px] mx-auto mb-9">{data.eligibilitySubtitle}</p>
          <div className="grid md:grid-cols-2 gap-4.5">
            {data.eligibilityCards.map((ec, i) => (
              <div key={i} className="border border-[#e3eaf2] p-6 rounded-[9px] bg-white shadow-[0_4px_16px_rgba(16,45,89,0.03)]">
                <h3 className="text-[#102d59] text-lg font-bold mb-2">{ec.title}</h3>
                <p className="text-[#637086] text-sm">{ec.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-[#637086] mt-6 mb-4">{data.eligibilityNote}</p>
          <div className="text-center">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="bg-[#f4b323] hover:bg-[#ffd15c] text-[#102d59] px-5 py-3.5 rounded-[5px] font-black cursor-pointer"
            >
              Check My Eligibility →
            </button>
          </div>
        </div>
      </section>

      {/* Fees */}
      <section id="fees" className="py-14 sm:py-16 px-6 bg-[#f2f7fc]">
        <div className="max-w-[1160px] mx-auto">
          <h2 className="text-center text-[#102d59] text-3xl sm:text-[34px] font-black mb-3">{data.feesTitle}</h2>
          <p className="text-center text-[#637086] max-w-[780px] mx-auto mb-9">{data.feesSubtitle}</p>
          <div className="max-w-[850px] mx-auto grid md:grid-cols-2 gap-4.5">
            {data.feeBoxes.map((fb, i) => (
              <div key={i} className="bg-white border border-[#e3eaf2] rounded-[10px] p-6">
                <h3 className="text-[#102d59] font-bold text-lg">{fb.title}</h3>
                <div className="text-[30px] font-black text-[#1769aa] my-2">{fb.price}</div>
                {fb.lines.map((ln, idx) => (
                  <p key={idx} className="text-[13px] text-[#637086] my-1">{ln}</p>
                ))}
              </div>
            ))}
          </div>
          <div className="text-center mt-6">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="bg-[#f4b323] hover:bg-[#ffd15c] text-[#102d59] px-5 py-3.5 rounded-[5px] font-black cursor-pointer"
            >
              Get Fee Structure →
            </button>
          </div>
        </div>
      </section>

      {/* Careers */}
      <section className="py-14 sm:py-16 px-6">
        <div className="max-w-[1160px] mx-auto">
          <h2 className="text-center text-[#102d59] text-3xl sm:text-[34px] font-black mb-3">{data.careersTitle}</h2>
          <p className="text-center text-[#637086] max-w-[780px] mx-auto mb-9">{data.careersSubtitle}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4.5">
            {data.careers.map((cr, i) => (
              <div key={i} className="border border-[#e3eaf2] p-6 rounded-[9px] bg-white">
                <h3 className="text-[#102d59] text-lg font-bold mb-1.5">{cr.title}</h3>
                <p className="text-[#637086] text-sm">{cr.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning */}
      <section className="py-14 sm:py-16 px-6 bg-[#f2f7fc]">
        <div className="max-w-[1160px] mx-auto">
          <h2 className="text-center text-[#102d59] text-3xl sm:text-[34px] font-black mb-3">{data.learningTitle}</h2>
          <p className="text-center text-[#637086] max-w-[780px] mx-auto mb-9">{data.learningSubtitle}</p>
          <div className="grid md:grid-cols-3 gap-4.5">
            {data.learningCards.map((lc, i) => (
              <div key={i} className="border border-[#e3eaf2] p-6 rounded-[9px] bg-white">
                <h3 className="text-[#102d59] text-lg font-bold mb-1.5">{lc.title}</h3>
                <p className="text-[#637086] text-sm">{lc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-14 sm:py-16 px-6">
        <div className="max-w-[1160px] mx-auto">
          <h2 className="text-center text-[#102d59] text-3xl sm:text-[34px] font-black mb-3">{data.stepsTitle}</h2>
          <p className="text-center text-[#637086] max-w-[780px] mx-auto mb-9">{data.stepsSubtitle}</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {data.steps.map((st, i) => (
              <div key={i} className="p-5 rounded-lg bg-white border border-[#e3eaf2]">
                <div className="w-8 h-8 rounded-full bg-[#f4b323] text-[#102d59] grid place-items-center font-black">{st.num}</div>
                <h3 className="text-[#102d59] mt-3 mb-1.5 text-base font-bold">{st.title}</h3>
                <p className="text-[#637086] text-[13px]">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band */}
      <section className="bg-[#102d59] text-white text-center py-12 px-6">
        <div className="max-w-[1160px] mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black mb-2">{data.bandTitle}</h2>
          <p className="text-[#dbe7f4] mb-5">{data.bandSubtitle}</p>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="bg-[#f4b323] hover:bg-[#ffd15c] text-[#102d59] px-6 py-3.5 rounded-[5px] font-black cursor-pointer"
          >
            Get Free Counselling →
          </button>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="py-14 sm:py-16 px-6">
        <div className="max-w-[900px] mx-auto">
          <h2 className="text-center text-[#102d59] text-3xl sm:text-[34px] font-black mb-8">Frequently Asked Questions</h2>
          <div className="divide-y divide-[#e3eaf2]">
            {data.faqs.map((f, i) => (
              <details key={i} className="py-4 px-1">
                <summary className="font-extrabold text-[#102d59] cursor-pointer">{f.q}</summary>
                <p className="text-[#637086] text-sm mt-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CompliantFooter
        universityName={data.universityName}
        programName={data.programName}
        theme="navy"
      />

      {/* Sticky Mobile Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white p-2.5 shadow-[0_-3px_18px_rgba(0,0,0,0.12)] z-40 flex gap-2">
        <a
          href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hi, I want details about ${data.universityName} ${data.programName}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center py-3 rounded-[5px] font-black text-sm bg-[#17bd68] text-white"
        >
          WhatsApp
        </a>
        <a
          href="tel:+919266585858"
          className="flex-1 text-center py-3 rounded-[5px] font-black text-sm bg-[#f4b323] text-[#102d59]"
        >
          Call Now
        </a>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-[#041227]/80 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div className="w-[min(100%,480px)] max-h-[90vh] overflow-auto bg-white rounded-xl p-6 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close"
              className="absolute right-3.5 top-2.5 bg-[#edf2f7] rounded-full w-8 h-8 text-xl cursor-pointer"
            >
              ×
            </button>
            <h2 className="text-xl font-extrabold text-[#102d59] pr-8 mb-1">{data.popupTitle}</h2>
            <p className="text-[#637086] text-sm mb-3.5">{data.popupSubtitle}</p>
            <form onSubmit={(e) => handleLeadSubmit(e, `${data.programName} Popup Form`)}>
              <input
                name="name"
                placeholder="Full Name"
                required
                className="w-full p-3 my-1.5 border border-[#d6dfeb] rounded-[5px] text-sm outline-none focus:border-[#1769aa]"
              />
              <input
                name="phone"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                placeholder="10-digit Mobile Number"
                required
                className="w-full p-3 my-1.5 border border-[#d6dfeb] rounded-[5px] text-sm outline-none focus:border-[#1769aa]"
              />
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                required
                className="w-full p-3 my-1.5 border border-[#d6dfeb] rounded-[5px] text-sm outline-none focus:border-[#1769aa]"
              />
              <select
                name="qualification"
                required
                className="w-full p-3 my-1.5 border border-[#d6dfeb] rounded-[5px] text-sm bg-white outline-none focus:border-[#1769aa]"
              >
                <option value="">Highest Qualification</option>
                {data.qualificationOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <select
                name="interest"
                required
                className="w-full p-3 my-1.5 border border-[#d6dfeb] rounded-[5px] text-sm bg-white outline-none focus:border-[#1769aa]"
              >
                <option value="">{data.interestLabel}</option>
                {data.interestOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              {errorMsg && <p className="text-xs text-red-600 mt-1">{errorMsg}</p>}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2.5 bg-[#f4b323] hover:bg-[#ffd15c] text-[#102d59] py-3.5 rounded-[5px] font-black cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? "Submitting..." : "Submit Enquiry →"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
