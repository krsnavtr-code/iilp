"use client";

import Link from "next/link";
import Script from "next/script";
import CompliantFooter from "@/app/components/CompliantFooter";

export interface PartnerThankYouProps {
  subdomain: string;
  universityName: string;
  programName: string;
  brand: "lpu" | "cu" | "gla";
}

const WA_NUMBER = "919266585858";

export default function PartnerThankYouTemplate({
  subdomain,
  universityName,
  programName,
  brand,
}: PartnerThankYouProps) {
  const headerBg =
    brand === "lpu"
      ? "bg-[#141414]"
      : "bg-[#102d59]";
  const accentBar =
    brand === "lpu"
      ? "from-[#f58200] via-[#ffd400] to-[#f58200]"
      : "from-[#f4b323] via-[#ffd15c] to-[#f4b323]";
  const badgeStyle =
    brand === "lpu"
      ? "bg-orange-50 text-orange-800 border-orange-200"
      : "bg-amber-50 text-amber-800 border-amber-200";
  const headingColor =
    brand === "lpu" ? "text-[#141414]" : "text-[#102d59]";

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-[#17243a] font-sans flex flex-col justify-between">
      {/* Google Tag (AW-18611136763) */}
      <Script
        async
        src="https://www.googletagmanager.com/gtm.js?id=AW-18611136763"
        strategy="afterInteractive"
      />
      <Script
        id={`gtag-${subdomain}-thank-you`}
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `,
        }}
      />

      {/* Top Header */}
      <header className={`${headerBg} shadow-md`}>
        <div className="w-[min(1160px,92%)] mx-auto h-[68px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xl font-black text-white">
              IIMSR
            </Link>
            <div className="h-6 w-px bg-white/20 hidden sm:block" />
            <span className="hidden sm:inline text-xs font-bold text-amber-300">
              Independent Admission Guidance
            </span>
          </div>
          <Link
            href="/"
            className="text-xs sm:text-sm font-bold text-white/80 hover:text-white"
          >
            ← Back to Program
          </Link>
        </div>
      </header>

      {/* Main Card */}
      <main className="w-[min(880px,92%)] mx-auto py-12 sm:py-16 my-auto">
        <div className="bg-white rounded-[28px] border border-[#e4e8ef] shadow-[0_20px_60px_rgba(16,45,89,0.08)] p-6 sm:p-10 md:p-12 text-center relative overflow-hidden">
          <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${accentBar}`} />

          <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-4xl sm:text-5xl font-black mb-6 border border-emerald-200">
            ✓
          </div>

          <span className={`inline-block px-3.5 py-1 text-xs font-black rounded-full border uppercase tracking-wider mb-3 ${badgeStyle}`}>
            Enquiry Received · {programName}
          </span>

          <h1 className={`text-2xl sm:text-4xl font-black tracking-tight mb-3 ${headingColor}`}>
            Thank You for Your Enquiry!
          </h1>

          <p className="text-sm sm:text-base text-[#667085] max-w-xl mx-auto leading-relaxed mb-8">
            Your admission enquiry for{" "}
            <strong className="text-[#17243a]">
              {universityName} {programName}
            </strong>{" "}
            has been received. Our academic counsellor will connect with you shortly
            to share eligibility details, semester fee structure, and admission guidance.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Hi, I just submitted an enquiry for ${universityName} ${programName} and need details.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#20c766] text-white font-extrabold text-sm shadow-sm hover:brightness-105 transition"
            >
              Chat on WhatsApp
            </a>
            <a
              href="tel:+919266585858"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#f4b323] text-[#102d59] font-extrabold text-sm shadow-sm hover:brightness-105 transition"
            >
              ☎ Call Now
            </a>
          </div>
        </div>
      </main>

      <CompliantFooter
        universityName={universityName}
        programName={programName}
        theme="slate"
      />
    </div>
  );
}
