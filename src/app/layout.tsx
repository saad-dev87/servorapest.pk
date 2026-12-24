import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  verification: {
    google:
      process.env.GOOGLE_SITE_VERIFICATION ||
      "PI1a1BOwuMOLaRBWNZx4kwmvCAPBbtEyK8srr-kwMJ4",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const ga =
    process.env.GA_MEASUREMENT_ID ??
    (process.env.CONTEXT === "production" ? "G-GR5QMFZQMZ" : undefined);
  return (
    <html lang="en-PK">
      <body>
        {children}
        {ga && /^G-[A-Z0-9]+$/.test(ga) && (
          <>
            <Script src={"https://www.googletagmanager.com/gtag/js?id=" + ga} />
            <Script id="servora-analytics">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${ga}', {allow_google_signals:false});
            document.addEventListener('click', function(event) {
              const link = event.target.closest('a');
              if (!link) return;
              const channel = link.protocol === 'tel:' ? 'phone' :
                link.protocol === 'mailto:' ? 'email' :
                link.hostname === 'wa.me' ? 'whatsapp' : null;
              if (channel) gtag('event','contact_click',{channel});
            });
            document.addEventListener('submit', function(event) {
              if (event.target.closest('#contact')) {
                gtag('event','inspection_draft',{channel:event.submitter?.value || 'whatsapp'});
              }
            });
          `}</Script>
          </>
        )}
      </body>
    </html>
  );
}
