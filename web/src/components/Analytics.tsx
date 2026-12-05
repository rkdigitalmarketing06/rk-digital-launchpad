"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { CONSENT_KEY, GA_ID, PIXEL_ID } from "@/lib/tracking";

// Consent-gated GA4 + Meta Pixel. Nothing loads unless an ID is configured and the visitor accepts.
export default function Analytics() {
  const [consent, setConsent] = useState<"granted" | "denied" | null>(null);
  useEffect(() => {
    try { setConsent((localStorage.getItem(CONSENT_KEY) as "granted" | "denied") || null); } catch { setConsent("denied"); }
  }, []);
  if (!GA_ID && !PIXEL_ID) return null;

  const choose = (v: "granted" | "denied") => {
    try { localStorage.setItem(CONSENT_KEY, v); } catch { /* ignore */ }
    setConsent(v);
  };

  return (
    <>
      {consent === "granted" && GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}</Script>
        </>
      )}
      {consent === "granted" && PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}</Script>
      )}
      {consent === null && (
        <div role="dialog" aria-label="Cookie preferences" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border border-border bg-white p-4 shadow-2xl">
          <p className="text-sm leading-6">We use analytics and advertising cookies to understand which pages help visitors and to measure our ads. You can say no and the site will still work.</p>
          <div className="mt-3 flex gap-2">
            <button className="btn-primary !py-2" onClick={() => choose("granted")}>Accept</button>
            <button className="btn-outline !py-2" onClick={() => choose("denied")}>Decline</button>
          </div>
        </div>
      )}
    </>
  );
}
