"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import CompliantFooter from "@/app/components/CompliantFooter";

export interface GlaLandingData {
  subdomain: string;
  universityName: string;
  programName: string;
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
  stats: { value: string; label: string }[];
  overviewEyebrow: string;
  overviewTitle: string;
  overviewDesc: string;
  overviewTicks: string[];
  overviewVisualBig: string;
  overviewVisualTitle: string;
  overviewVisualDesc: string;
  whyEyebrow: string;
  whyTitle: string;
  whySubtitle: string;
  whyCards: { icon: string; title: string; desc: string }[];
  specialsEyebrow: string;
  specialsTitle: string;
  specialsSubtitle: string;
  specials: { title: string; desc: string }[];
  semestersEyebrow: string;
  semestersTitle: string;
  semestersSubtitle: string;
  semesters: { title: string; credits: string; subjects: string[] }[];
  semestersNote: string;
  stepsEyebrow: string;
  stepsTitle: string;
  stepsSubtitle: string;
  steps: { num: string; title: string; desc: string }[];
  feeTitle: string;
  feeDesc: string;
  faqs: { q: string; a: string }[];
  ctaEndTitle: string;
  ctaEndDesc: string;
  popupTitle: string;
  popupSubtitle: string;
}

const WA_NUMBER = "919266585858";

export default function GlaLandingTemplate({
  data,
  subdomain,
}: {
  data: GlaLandingData;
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
      <header className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4 bg-white">
        <a href="#top" className="flex items-center gap-3 text-[#102d59] font-black leading-none">
          <span className="w-12 h-12 sm:w-[54px] sm:h-[54px] rounded-lg bg-[#102d59] text-white grid place-items-center text-lg sm:text-[19px] tracking-tighter">
            GLA
          </span>
          <span className="text-xl sm:text-[25px] tracking-wide">
            GLA UNIVERSITY
            <small className="block text-[10px] sm:text-[11px] tracking-[3px] text-[#1769aa] mt-1 font-bold">
              ONLINE PROGRAMMES
            </small>
          </span>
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
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2.5 flex gap-4 sm:gap-6 items-center flex-wrap text-xs sm:text-[13px] font-bold text-[#27466e]">
          <a href="#overview" className="hover:text-[#d28b00]">Programme Overview</a>
          <a href="#specialisations" className="hover:text-[#d28b00]">Specialisations</a>
          <a href="#syllabus" className="hover:text-[#d28b00]">Curriculum</a>
          <a href="#fees" className="hover:text-[#d28b00]">Fees</a>
          <a href="#faq" className="hover:text-[#d28b00]">FAQs</a>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="top"
        className="text-white py-12 sm:py-16 px-4 sm:px-6 bg-cover bg-center"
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

      {/* Stats Strip */}
      <div className="w-[min(1160px,92%)] mx-auto bg-white shadow-[0_12px_35px_rgba(7,31,73,0.06)] rounded-xl grid grid-cols-2 md:grid-cols-4 p-5 -mt-7 relative z-10 border border-[#dce5f1]">
        {data.stats.map((st, i) => (
          <div key={i} className="text-center md:border-r last:border-r-0 border-[#dce5f1] py-1">
            <b className="block text-xl sm:text-2xl text-[#0b397c]">{st.value}</b>
            <span className="text-xs text-[#64748b]">{st.label}</span>
          </div>
        ))}
      </div>

      {/* Overview */}
      <section id="overview" className="py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto grid md:grid-cols-2 gap-9 items-center">
          <div>
            <div className="text-[#1b65ad] font-extrabold tracking-[1.5px] uppercase text-xs mb-2">
              {data.overviewEyebrow}
            </div>
            <h2 className="text-3xl sm:text-[34px] font-black text-[#071f49] leading-tight mb-3">
              {data.overviewTitle}
            </h2>
            <p className="text-[#64748b] mb-4">{data.overviewDesc}</p>
            <ul className="space-y-2.5">
              {data.overviewTicks.map((t, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#14233b]">
                  <span className="text-[#1471b8] font-black">✓</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-[#e9f1fc] to-[#f9fbff] rounded-2xl p-8 flex items-center justify-center">
            <div className="w-full border border-[#d7e4f4] bg-white rounded-xl p-6 shadow-[0_14px_35px_rgba(21,62,114,0.07)]">
              <div className="text-4xl font-black text-[#0b397c] mb-1">{data.overviewVisualBig}</div>
              <h3 className="text-lg font-bold text-[#071f49] mb-1">{data.overviewVisualTitle}</h3>
              <p className="text-sm text-[#64748b]">{data.overviewVisualDesc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-14 sm:py-16 bg-[#f2f6fc]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-9">
            <div className="text-[#1b65ad] font-extrabold tracking-[1.5px] uppercase text-xs">{data.whyEyebrow}</div>
            <h2 className="text-3xl sm:text-[34px] font-black text-[#071f49] mt-2 mb-3">{data.whyTitle}</h2>
            <p className="text-[#64748b]">{data.whySubtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4.5">
            {data.whyCards.map((c, i) => (
              <div key={i} className="bg-white border border-[#dce5f1] rounded-xl p-6 shadow-[0_8px_25px_rgba(11,57,124,0.03)]">
                <div className="w-11 h-11 bg-[#e9f2ff] rounded-[10px] grid place-items-center text-[#0b397c] text-xl font-black mb-3">{c.icon}</div>
                <h3 className="text-[#071f49] text-lg font-bold mb-2">{c.title}</h3>
                <p className="text-sm text-[#64748b]">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialisations */}
      <section id="specialisations" className="py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-9">
            <div className="text-[#1b65ad] font-extrabold tracking-[1.5px] uppercase text-xs">{data.specialsEyebrow}</div>
            <h2 className="text-3xl sm:text-[34px] font-black text-[#071f49] mt-2 mb-3">{data.specialsTitle}</h2>
            <p className="text-[#64748b]">{data.specialsSubtitle}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {data.specials.map((sp, i) => (
              <div key={i} className="bg-white border border-[#dce5f1] rounded-[11px] p-4 text-center">
                <b className="block text-[#0b397c] text-[15px] mb-1">{sp.title}</b>
                <span className="text-xs text-[#64748b]">{sp.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Syllabus */}
      <section id="syllabus" className="py-14 sm:py-16 bg-[#f2f6fc]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-9">
            <div className="text-[#1b65ad] font-extrabold tracking-[1.5px] uppercase text-xs">{data.semestersEyebrow}</div>
            <h2 className="text-3xl sm:text-[34px] font-black text-[#071f49] mt-2 mb-3">{data.semestersTitle}</h2>
            <p className="text-[#64748b]">{data.semestersSubtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.semesters.map((sem, i) => (
              <div key={i} className="bg-white border border-[#dce5f1] rounded-xl overflow-hidden">
                <div className="bg-[#071f49] text-white px-4 py-3.5 flex justify-between font-extrabold text-sm">
                  <span>{sem.title}</span>
                  <span className="text-[#f5c64b]">{sem.credits}</span>
                </div>
                <ul className="px-6 py-4 list-disc text-[#52627a] text-[13px] space-y-1">
                  {sem.subjects.map((sub, idx) => (
                    <li key={idx}>{sub}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#6b7789] mt-4">{data.semestersNote}</p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-9">
            <div className="text-[#1b65ad] font-extrabold tracking-[1.5px] uppercase text-xs">{data.stepsEyebrow}</div>
            <h2 className="text-3xl sm:text-[34px] font-black text-[#071f49] mt-2 mb-3">{data.stepsTitle}</h2>
            <p className="text-[#64748b]">{data.stepsSubtitle}</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {data.steps.map((st, i) => (
              <div key={i} className="bg-white border border-[#dce5f1] rounded-xl p-5">
                <div className="w-9 h-9 bg-[#f5c64b] rounded-full grid place-items-center font-black text-[#14294a] mb-3">{st.num}</div>
                <h3 className="text-[#071f49] text-[17px] font-bold mb-1.5">{st.title}</h3>
                <p className="text-[13px] text-[#64748b]">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee */}
      <section id="fees" className="py-6">
        <div className="w-[min(1160px,92%)] mx-auto bg-gradient-to-r from-[#071f49] to-[#104c91] text-white rounded-2xl p-6 sm:p-9 grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <h2 className="text-2xl sm:text-[29px] font-black mb-2">{data.feeTitle}</h2>
            <p className="text-[#d5e4f8] text-sm sm:text-base">{data.feeDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="bg-[#f4b323] hover:bg-[#ffd15c] text-[#102d59] px-6 py-3.5 rounded-[7px] font-extrabold cursor-pointer shrink-0"
          >
            Request Fee Structure →
          </button>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="py-14 sm:py-16">
        <div className="w-[min(900px,92%)] mx-auto">
          <div className="text-center mb-8">
            <div className="text-[#1b65ad] font-extrabold tracking-[1.5px] uppercase text-xs">FAQs</div>
            <h2 className="text-3xl sm:text-[34px] font-black text-[#071f49] mt-2">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-2.5">
            {data.faqs.map((f, i) => (
              <details key={i} className="bg-white border border-[#dce5f1] rounded-[9px] p-4 sm:p-5">
                <summary className="font-extrabold text-[#071f49] cursor-pointer">{f.q}</summary>
                <p className="text-[#64748b] text-sm mt-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA End */}
      <section className="py-14 bg-[#eaf2fc] text-center">
        <div className="w-[min(1160px,92%)] mx-auto">
          <h2 className="text-2xl sm:text-[32px] font-black text-[#071f49] mb-2">{data.ctaEndTitle}</h2>
          <p className="text-[#64748b] mb-5">{data.ctaEndDesc}</p>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="bg-[#f4b323] hover:bg-[#ffd15c] text-[#102d59] px-6 py-3.5 rounded-[7px] font-extrabold cursor-pointer"
          >
            Get Free Counselling →
          </button>
        </div>
      </section>

      <CompliantFooter
        universityName={data.universityName}
        programName={data.programName}
        theme="navy"
      />

      {/* Sticky Mobile Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white p-2.5 flex gap-3 z-40 shadow-[0_-4px_18px_rgba(16,45,89,0.12)]">
        <a
          href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hi, I want details about ${data.universityName} ${data.programName}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center py-3.5 rounded-[7px] font-extrabold bg-[#18b76a] text-white"
        >
          WhatsApp
        </a>
        <a
          href="tel:+919266585858"
          className="flex-1 text-center py-3.5 rounded-[7px] font-extrabold bg-[#f4b323] text-[#102d59]"
        >
          Call Now
        </a>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-[#061735]/75 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div className="w-[min(440px,100%)] bg-white rounded-xl p-6 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close"
              className="absolute right-3 top-2.5 bg-[#eef3fa] rounded-full w-8 h-8 text-xl cursor-pointer"
            >
              ×
            </button>
            <h2 className="text-xl font-extrabold text-[#102d59] pr-8 mb-1">{data.popupTitle}</h2>
            <p className="text-[#64748b] text-sm mb-3.5">{data.popupSubtitle}</p>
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
