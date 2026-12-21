"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import CompliantFooter from "@/app/components/CompliantFooter";

export interface LpuLandingData {
  subdomain: string;
  universityName: string;
  programName: string;
  offerBarRight: string;
  heroBgImage: string;
  logoSrc: string;
  kicker: string;
  heroTitleLine1: string;
  heroTitleAccent: string;
  heroTitleLine3: string;
  heroCopy: string;
  grantTitle: string;
  grantSubtitle: string;
  heroPoints: { icon: string; text: string }[];
  noteLine: string;
  formTitle: string;
  formSubtitle: string;
  qualificationOptions: string[];
  interestLabel: string;
  interestOptions: string[];
  proofItems: { icon: string; value: string; label: string }[];
  whyEyebrow: string;
  whyTitle: string;
  whySubtitle: string;
  whyCards: { icon: string; title: string; desc: string }[];
  specialsEyebrow: string;
  specialsTitle: string;
  specialsSubtitle: string;
  specials: string[];
  snapshotEyebrow: string;
  snapshotTitle: string;
  snapshotSubtitle: string;
  eligibilityTitle: string;
  eligibilityPoints: string[];
  feeTitle: string;
  feePoints: string[];
  stepsEyebrow: string;
  stepsTitle: string;
  steps: { num: string; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaSubtitle: string;
  noticeText: string;
  popupTitle: string;
  popupSubtitle: string;
}

const WA_NUMBER = "919266585858";

export default function LpuLandingTemplate({
  data,
  subdomain,
}: {
  data: LpuLandingData;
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
    <div className="min-h-screen bg-white text-[#202020] font-sans antialiased selection:bg-[#ffd400] selection:text-[#111]">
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

      {/* Top Offer Bar */}
      <div className="bg-[#f58200] text-[#161616] font-extrabold py-2.5 text-[13px]">
        <div className="w-[min(1180px,92%)] mx-auto flex justify-between items-center gap-2.5 flex-wrap text-center sm:text-left">
          <span>🎓 LPU ONLINE • SAME DEGREE, NOW ONLINE</span>
          <span>{data.offerBarRight}</span>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-white shadow-[0_3px_18px_rgba(0,0,0,0.07)]">
        <div className="w-[min(1180px,92%)] mx-auto h-[70px] sm:h-[82px] flex items-center justify-between gap-5">
          <a href="#home" className="flex items-center gap-2.5 min-w-0" aria-label="LPU Online">
            <img
              src={data.logoSrc}
              alt="LPU Online — Same Degree, Now Online"
              className="w-[180px] sm:w-[238px] max-h-[52px] sm:max-h-[64px] object-contain"
            />
          </a>
          <nav className="hidden lg:flex items-center gap-6 text-[13px] font-extrabold text-[#333]">
            <a href="#programme" className="hover:text-[#f58200] transition-colors">Programme</a>
            <a href="#features" className="hover:text-[#f58200] transition-colors">Why LPU</a>
            <a href="#eligibility" className="hover:text-[#f58200] transition-colors">Eligibility</a>
            <a href="#faq" className="hover:text-[#f58200] transition-colors">FAQs</a>
          </nav>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="bg-[#f58200] hover:brightness-105 text-[#111] font-extrabold text-xs sm:text-sm px-4 sm:px-5 py-3 rounded-[9px] shadow-[0_7px_18px_rgba(245,130,0,0.2)] transition-transform hover:-translate-y-0.5 cursor-pointer shrink-0"
          >
            Apply Now →
          </button>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="relative bg-[#111] text-white overflow-hidden min-h-[620px]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(90deg,rgba(13,13,13,.96) 0%,rgba(13,13,13,.86) 42%,rgba(13,13,13,.56) 100%),url('${data.heroBgImage}')`,
            }}
            aria-hidden="true"
          />
          <div className="absolute left-0 right-0 bottom-0 h-1.5 bg-gradient-to-r from-[#f58200] to-[#ffd400]" />

          <div className="relative z-10 w-[min(1180px,92%)] mx-auto py-12 sm:py-16 grid lg:grid-cols-[1.08fr_0.92fr] gap-8 items-center">
            <div>
              <span className="inline-block bg-[#ffd400] text-[#111] text-[11px] tracking-wider font-black uppercase px-3 py-2 rounded-[3px]">
                {data.kicker}
              </span>
              <h1 className="text-[40px] sm:text-[56px] lg:text-[64px] font-black leading-[1.03] tracking-tight mt-5 mb-4 text-white max-w-[690px]">
                {data.heroTitleLine1}
                <br />
                <span className="text-[#ffd400]">{data.heroTitleAccent}</span>
                <br />
                {data.heroTitleLine3}
              </h1>
              <p className="text-base sm:text-xl text-[#f1f1f1] max-w-[650px] leading-relaxed mb-6">
                {data.heroCopy}
              </p>

              <div className="flex items-center gap-4 border border-[#b68b00] bg-[#171717]/85 rounded-[14px] p-3.5 max-w-[610px] my-5">
                <div className="w-12 h-12 rounded-xl bg-[#ffd400] text-[#111] grid place-items-center text-2xl shrink-0">
                  🎁
                </div>
                <div>
                  <strong className="block text-[#ffd400] text-lg sm:text-2xl leading-tight">
                    {data.grantTitle}
                  </strong>
                  <span className="text-[#e8e8e8] text-[13px]">{data.grantSubtitle}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-5">
                {data.heroPoints.map((pt, i) => (
                  <div key={i} className="flex items-center gap-3 text-[#f4f4f4] text-sm sm:text-[15px]">
                    <span className="w-9 h-9 grid place-items-center text-[#ffd400] bg-[#3b320e] rounded-[10px] text-lg shrink-0">
                      {pt.icon}
                    </span>
                    <span>{pt.text}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="bg-[#ffd400] hover:brightness-105 text-[#111] font-extrabold px-5 py-3.5 rounded-[9px] min-w-[180px] cursor-pointer transition-transform hover:-translate-y-0.5"
                >
                  Apply Now →
                </button>
                <a
                  href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hi, I want details about ${data.programName}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#252525] hover:bg-[#333] text-white font-extrabold px-5 py-3.5 rounded-[9px] min-w-[180px] text-center transition-transform hover:-translate-y-0.5"
                >
                  WhatsApp Enquiry
                </a>
              </div>
              <p className="text-[11px] text-[#c8c8c8] mt-3.5">{data.noteLine}</p>
            </div>

            {/* Hero Form */}
            <div className="bg-white text-[#1b1b1b] rounded-[17px] p-6 sm:p-7 shadow-[0_22px_65px_rgba(0,0,0,0.5)] max-w-[485px] w-full justify-self-center lg:justify-self-end border-t-[5px] border-[#f58200]">
              <h2 className="text-2xl font-extrabold text-[#161616] mb-1">{data.formTitle}</h2>
              <p className="text-[13px] text-[#686868] mb-4">{data.formSubtitle}</p>
              <form onSubmit={(e) => handleLeadSubmit(e, `${data.programName} Hero Form`)}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-extrabold text-[#333]">Full Name *</label>
                    <input
                      name="name"
                      required
                      placeholder="Enter your name"
                      className="w-full px-3 py-3 border border-[#d8d8d8] rounded-lg text-sm outline-none focus:border-[#f58200]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-extrabold text-[#333]">Mobile Number *</label>
                    <input
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      required
                      placeholder="10-digit number"
                      className="w-full px-3 py-3 border border-[#d8d8d8] rounded-lg text-sm outline-none focus:border-[#f58200]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="text-xs font-extrabold text-[#333]">Email Address *</label>
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full px-3 py-3 border border-[#d8d8d8] rounded-lg text-sm outline-none focus:border-[#f58200]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-extrabold text-[#333]">Qualification *</label>
                    <select
                      name="qualification"
                      required
                      className="w-full px-3 py-3 border border-[#d8d8d8] rounded-lg text-sm bg-white outline-none focus:border-[#f58200]"
                    >
                      <option value="">Select</option>
                      {data.qualificationOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-extrabold text-[#333]">{data.interestLabel} *</label>
                    <select
                      name="interest"
                      required
                      className="w-full px-3 py-3 border border-[#d8d8d8] rounded-lg text-sm bg-white outline-none focus:border-[#f58200]"
                    >
                      <option value="">Select</option>
                      {data.interestOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>
                {errorMsg && <p className="text-xs text-red-600 mt-2">{errorMsg}</p>}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-3.5 bg-[#f58200] hover:brightness-105 text-[#111] font-extrabold py-3.5 rounded-[9px] shadow-[0_7px_18px_rgba(245,130,0,0.2)] cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? "Submitting..." : "Get Programme Details →"}
                </button>
                <p className="text-[10px] text-[#858585] leading-snug mt-2.5">
                  By submitting, you agree to be contacted by IIMSR regarding programme details. University fees are separate.
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* Proof Strip */}
        <section className="bg-white py-7 border-b border-[#eee]">
          <div className="w-[min(1180px,92%)] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
            {data.proofItems.map((item, i) => (
              <div key={i} className="flex items-center justify-center gap-2.5 p-2 md:border-r last:border-r-0 border-[#ececec]">
                <span className="text-2xl text-[#f58200]">{item.icon}</span>
                <div>
                  <strong className="block text-lg sm:text-xl leading-tight text-[#171717]">{item.value}</strong>
                  <span className="block text-[11px] text-[#666]">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why LPU */}
        <section id="features" className="py-16">
          <div className="w-[min(1180px,92%)] mx-auto">
            <div className="text-center max-w-[760px] mx-auto mb-9">
              <div className="text-[#f58200] text-[11px] tracking-[1.5px] font-black uppercase">{data.whyEyebrow}</div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#181818] mt-2 mb-3">{data.whyTitle}</h2>
              <p className="text-[15px] text-[#6a6a6a]">{data.whySubtitle}</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.whyCards.map((c, i) => (
                <div key={i} className="bg-white border border-[#ececec] rounded-[13px] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.03)]">
                  <div className="w-11 h-11 rounded-[10px] bg-[#fff2df] text-[#d96f00] grid place-items-center text-xl mb-3">{c.icon}</div>
                  <h3 className="text-[17px] font-bold text-[#171717] mb-1.5">{c.title}</h3>
                  <p className="text-[13px] text-[#686868]">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Specialisations */}
        <section id="programme" className="py-16 bg-[#f7f7f7]">
          <div className="w-[min(1180px,92%)] mx-auto">
            <div className="text-center max-w-[760px] mx-auto mb-9">
              <div className="text-[#f58200] text-[11px] tracking-[1.5px] font-black uppercase">{data.specialsEyebrow}</div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#181818] mt-2 mb-3">{data.specialsTitle}</h2>
              <p className="text-[15px] text-[#6a6a6a]">{data.specialsSubtitle}</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {data.specials.map((s, i) => (
                <div key={i} className="p-4 text-center bg-white border border-[#ebebeb] rounded-[9px] text-[13px] font-extrabold text-[#292929]">
                  {s}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Snapshot: Eligibility & Fees */}
        <section id="eligibility" className="py-16">
          <div className="w-[min(1180px,92%)] mx-auto">
            <div className="text-center max-w-[760px] mx-auto mb-9">
              <div className="text-[#f58200] text-[11px] tracking-[1.5px] font-black uppercase">{data.snapshotEyebrow}</div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#181818] mt-2 mb-3">{data.snapshotTitle}</h2>
              <p className="text-[15px] text-[#6a6a6a]">{data.snapshotSubtitle}</p>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="bg-white border border-[#e8e8e8] rounded-[14px] p-6">
                <h3 className="text-xl font-bold text-[#171717] mb-4">{data.eligibilityTitle}</h3>
                <ul className="divide-y divide-[#eee]">
                  {data.eligibilityPoints.map((pt, i) => (
                    <li key={i} className="py-2.5 text-sm text-[#555] flex items-start gap-2.5">
                      <span className="text-[#1d9658] font-black">✓</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white border border-[#e8e8e8] rounded-[14px] p-6">
                <h3 className="text-xl font-bold text-[#171717] mb-4">{data.feeTitle}</h3>
                <ul className="divide-y divide-[#eee]">
                  {data.feePoints.map((pt, i) => (
                    <li key={i} className="py-2.5 text-sm text-[#555] flex items-start gap-2.5">
                      <span className="text-[#1d9658] font-black">✓</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="bg-[#fff8ed] border border-[#f5dcb6] text-[#70542b] p-3.5 rounded-[9px] text-[11px] mt-6">
              {data.noticeText}
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="py-16 bg-[#f7f7f7]">
          <div className="w-[min(1180px,92%)] mx-auto">
            <div className="text-center max-w-[760px] mx-auto mb-9">
              <div className="text-[#f58200] text-[11px] tracking-[1.5px] font-black uppercase">{data.stepsEyebrow}</div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#181818] mt-2 mb-3">{data.stepsTitle}</h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              {data.steps.map((st, i) => (
                <div key={i} className="bg-white border border-[#e8e8e8] rounded-xl p-5">
                  <b className="w-8 h-8 rounded-full bg-[#fff0d8] text-[#a95100] grid place-items-center mb-3 text-sm">{st.num}</b>
                  <strong className="block text-[#181818] mb-1">{st.title}</strong>
                  <p className="text-xs text-[#666]">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Band */}
        <section className="bg-[#f58200] py-10 text-[#171717]">
          <div className="w-[min(1180px,92%)] mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black mb-1">{data.ctaTitle}</h2>
              <p className="text-sm text-[#2e2e2e]">{data.ctaSubtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="bg-[#151515] text-white font-extrabold px-6 py-3.5 rounded-[9px] cursor-pointer shrink-0"
            >
              Get Free Counselling →
            </button>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="py-16">
          <div className="w-[min(880px,92%)] mx-auto">
            <div className="text-center mb-9">
              <div className="text-[#f58200] text-[11px] tracking-[1.5px] font-black uppercase">FAQs</div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#181818] mt-2">Frequently Asked Questions</h2>
            </div>
            <div className="divide-y divide-[#e8e8e8]">
              {data.faqs.map((f, i) => (
                <details key={i} className="py-4">
                  <summary className="cursor-pointer text-[#191919] font-extrabold text-sm sm:text-base">{f.q}</summary>
                  <p className="text-[#666] text-[13px] mt-2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <CompliantFooter
        universityName={data.universityName}
        programName={data.programName}
        theme="dark"
      />

      {/* Floating WhatsApp (Desktop) */}
      <a
        href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hi, I want details about ${data.programName}.`)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-4 bottom-20 sm:bottom-6 z-40 w-14 h-14 rounded-full grid place-items-center bg-[#20c766] text-white shadow-[0_7px_22px_rgba(0,0,0,0.25)] border-2 border-white hover:scale-105 transition-transform"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 32 32">
          <path d="M16 3.2A12.8 12.8 0 0 0 5.1 22.7L3.3 28.8l6.3-1.8A12.8 12.8 0 1 0 16 3.2Zm0 23.2c-2 0-3.9-.6-5.5-1.6l-.4-.2-3.7 1.1 1.1-3.6-.2-.4A10.3 10.3 0 1 1 16 26.4Zm5.9-7.8c-.3-.1-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.3.3-.6.1-1.5-.7-2.6-1.4-3.6-3-.3-.5.3-.5.8-1.6.1-.2.1-.4 0-.6l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.5-.3.4-1.2 1.2-1.2 3s1.2 3.5 1.4 3.8c.2.3 2.4 3.8 5.9 5.3 2.2.9 3.1 1 4.2.8.7-.1 1.8-.7 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4Z" />
        </svg>
      </a>

      {/* Sticky Mobile Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 p-2.5 bg-white shadow-[0_-4px_18px_rgba(0,0,0,0.12)] z-40 flex gap-2.5">
        <a
          href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hi, I want details about ${data.programName}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 rounded-[9px] text-center text-xs font-extrabold bg-[#e8fff1] text-[#087b43] border border-[#b8efd0]"
        >
          WhatsApp
        </a>
        <a
          href="tel:+919266585858"
          className="flex-1 py-3 rounded-[9px] text-center text-xs font-extrabold bg-[#ffc21a] text-[#111]"
        >
          ☎ Call Now
        </a>
      </div>

      {/* Lead Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div className="w-[min(460px,100%)] bg-white rounded-2xl p-6 relative border-t-[5px] border-[#f58200] shadow-2xl">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close"
              className="absolute right-3 top-3 w-8 h-8 rounded-full bg-[#eee] text-xl cursor-pointer"
            >
              ×
            </button>
            <h3 className="text-2xl font-extrabold text-[#171717] pr-8 mb-1">{data.popupTitle}</h3>
            <p className="text-[13px] text-[#666] mb-4">{data.popupSubtitle}</p>
            <form onSubmit={(e) => handleLeadSubmit(e, `${data.programName} Popup Form`)} className="space-y-3">
              <input
                name="name"
                required
                placeholder="Full Name"
                className="w-full px-3 py-3 border border-[#d8d8d8] rounded-lg text-sm outline-none focus:border-[#f58200]"
              />
              <input
                name="phone"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                required
                placeholder="10-digit Mobile Number"
                className="w-full px-3 py-3 border border-[#d8d8d8] rounded-lg text-sm outline-none focus:border-[#f58200]"
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Email Address"
                className="w-full px-3 py-3 border border-[#d8d8d8] rounded-lg text-sm outline-none focus:border-[#f58200]"
              />
              <select
                name="qualification"
                required
                className="w-full px-3 py-3 border border-[#d8d8d8] rounded-lg text-sm bg-white outline-none focus:border-[#f58200]"
              >
                <option value="">Highest Qualification</option>
                {data.qualificationOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <select
                name="interest"
                required
                className="w-full px-3 py-3 border border-[#d8d8d8] rounded-lg text-sm bg-white outline-none focus:border-[#f58200]"
              >
                <option value="">{data.interestLabel}</option>
                {data.interestOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#f58200] text-[#111] font-extrabold py-3.5 rounded-[9px] cursor-pointer disabled:opacity-60"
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
