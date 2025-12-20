import { Geist_Mono, Manrope, Sora } from "next/font/google";
import Image from "next/image";
import ComingSoon from "./components/ComingSoon";
import Header from "./components/Header";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "WalkThruNY — Walk your floor plans at full scale",
  description:
    "Albany's’s full-scale floor plan walkthru studio. Validate layouts, optimize flow, and make confident design decisions before you build.",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

export default function RootLayout({ children }) {
  const comingSoon = [
    process.env.COMING_SOON,
    process.env.NEXT_PUBLIC_COMING_SOON,
  ].some((v) => v === "1" || v === "true");

  return (
    <html lang="en">
      <body className={`${manrope.variable} ${sora.variable} ${geistMono.variable} antialiased`}>
        {comingSoon ? (
          <ComingSoon />
        ) : (
          <>
            <Header />
            <main className="min-h-[calc(100vh-8rem)]">{children}</main>
            <footer className="border-t border-[#d7e8f8] bg-white text-[#0a2f4d]">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-sm grid gap-4 md:grid-cols-2">
                <div className="flex items-center gap-3">
                  <div className="flex flex-col leading-none">
                    <Image src="/WalkThru_logo_white_no_tagline.svg" alt="WalkThruNY" className="h-18 w-auto select-none" width={660} height={200} priority />
                    <span className="mt-0.5 text-sm font-semibold text-center uppercase tracking-[0.3em] text-[#0b3f73]">New York</span>
                  </div>
                  <div>
                    <p className="mt-1 text-[#1c4167]">Walk your floor plans at 1:1 scale before you build.</p>
                  </div>
                </div>
                <div className="md:text-right text-[#0a2f4d]">
                  <p className="text-[#1c4167]">18 Petra Ln Suite 3B, Albany, NY 12205</p>
                  <p>
                    <a className="underline decoration-[#5bc8f7]/80 underline-offset-4 hover:no-underline" href="mailto:gabe@walkthruny.com">gabe@walkthruny.com</a>
                  </p>
                  <p>
                    <a className="underline decoration-[#5bc8f7]/80 underline-offset-4 hover:no-underline" href="tel:5188613454">518.861.3454</a>
                  </p>
                  <p className="mt-2 text-[#2c5478]">© {new Date().getFullYear()} WalkThruNY. All rights reserved.</p>
                </div>
              </div>
            </footer>
          </>
        )}
      </body>
    </html>
  );
}
