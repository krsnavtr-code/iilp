import type { Metadata } from "next";
import { Inter, Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IIMSR | Imperial Institute of Management Science & Research - Admissions",
  description:
    "Imperial Institute of Management Science & Research (IIMSR) is an ISO 9001:2015 certified autonomous institution offering distance & online BBA, BCA, MBA, MCA, B.Tech and Engineering Diplomas.",
  keywords: [
    "IIMSR",
    "Imperial Institute of Management Science and Research",
    "Online MBA",
    "Online BCA",
    "Online BBA",
    "Online MCA",
    "B.Tech Distance",
    "Engineering Diploma",
    "IIMSR Admissions",
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Start of Tawk.to Script */}
        <Script
          id="tawk-to-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
              var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
              s1.async=true;
              s1.src='https://embed.tawk.to/6aa7d3402670053445c7aeaf/1k2fp2dk9';
              s1.charset='UTF-8';
              s1.setAttribute('crossorigin','*');
              s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        />
        {/* End of Tawk.to Script */}
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
        <Script
          id="cv-utm-tracker"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var params = new URLSearchParams(window.location.search);
                  var utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'gclid', 'fbclid'];
                  var hasNewUtm = utmKeys.some(function(k) { return params.has(k); });
                  var existing = {};
                  try { existing = JSON.parse(localStorage.getItem('cv_utm_tracking') || '{}'); } catch(e) {}
                  if (hasNewUtm || !existing.page_url) {
                    var data = {
                      utm_source: params.get('utm_source') || existing.utm_source || '',
                      utm_medium: params.get('utm_medium') || existing.utm_medium || '',
                      utm_campaign: params.get('utm_campaign') || existing.utm_campaign || '',
                      gclid: params.get('gclid') || existing.gclid || '',
                      fbclid: params.get('fbclid') || existing.fbclid || '',
                      page_url: window.location.href
                    };
                    localStorage.setItem('cv_utm_tracking', JSON.stringify(data));
                  }

                  var origFetch = window.fetch;
                  window.fetch = function(input, init) {
                    try {
                      var url = typeof input === 'string' ? input : (input && input.url) || '';
                      if (init && init.method && init.method.toUpperCase() === 'POST' && (url.indexOf('/api/leads') !== -1 || url.indexOf('/api/capture') !== -1) && typeof init.body === 'string') {
                        var saved = JSON.parse(localStorage.getItem('cv_utm_tracking') || '{}');
                        var bodyObj = JSON.parse(init.body);
                        ['utm_source', 'utm_medium', 'utm_campaign', 'gclid', 'fbclid', 'page_url'].forEach(function(k) {
                          if (!bodyObj[k] && saved[k]) bodyObj[k] = saved[k];
                        });
                        init = Object.assign({}, init, { body: JSON.stringify(bodyObj) });
                      }
                    } catch(e) {}
                    return origFetch.apply(this, arguments);
                  };
                } catch(e) {}
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
