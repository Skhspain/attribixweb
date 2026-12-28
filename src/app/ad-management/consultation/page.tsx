import fs from "node:fs";
import path from "node:path";
import { Inter } from "next/font/google";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, ChartNoAxesColumn, Check, CircleCheck, Compass } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Portrait from "./Portrait";

// globals.css names Inter but nothing on the site loads it, so without this the
// page falls back to Arial.
const inter = Inter({ subsets: ["latin"], display: "swap" });

// Everything here is rendered on the server and visible without JavaScript.
// Don't wrap it in <Reveal>: that starts at opacity 0 until hydration.

// Google Calendar appointment schedule. BOOKING_URL opens it in its own tab;
// ?gv=true is the form Google uses for website embeds.
const BOOKING_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3K6IkGXImdrs_S4tgcOEVgjADLtKYIXgHc5I2vqTqUxdsk_I85HqToiKWNh3HScWkldLtu9f9x";

// Square portrait, at least 400x400. Replace the file to change the photo; if
// it is missing at build time the page shows initials instead.
const PORTRAIT = "/assets/stian-henriksen.webp";
const portraitSrc = fs.existsSync(path.join(process.cwd(), "public", PORTRAIT)) ? PORTRAIT : null;

const TOPICS = [
  {
    icon: ChartNoAxesColumn,
    title: "Your advertising performance",
    desc: "We’ll discuss your current Meta and Google Ads campaigns and where your budget could be working harder.",
  },
  {
    icon: CircleCheck,
    title: "Your sales tracking",
    desc: "We’ll look at how your store measures sales and whether there are gaps in your tracking.",
  },
  {
    icon: Compass,
    title: "Your next steps",
    desc: "I’ll recommend practical next steps, whether that’s ongoing ad management, a one-off review or something you can handle yourself.",
  },
];

const ASSURANCES = ["Free, 30 minutes", "No obligation", "No account access needed"];

const focusRing =
  "rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#67e8f9]";

export default function AdManagementConsultationPage() {
  return (
    <div
      className={`${inter.className} relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0F0620] via-[#0E1530] to-[#053B56] text-white`}
    >
      <Header />

      <main className="relative mx-auto max-w-[1200px] px-5 pb-4 pt-4 md:px-8 lg:pt-7">
        <Link
          href="/ad-management"
          className={`inline-flex min-h-[44px] items-center gap-2 text-sm text-white/65 transition-colors hover:text-white ${focusRing}`}
        >
          <ArrowLeft aria-hidden size={16} />
          Ad management
        </Link>

        {/* Source order is the mobile order: intro, calendar, details. On
            desktop the calendar moves to the right and spans both rows. */}
        <div className="mt-2 grid gap-8 lg:mt-3 lg:grid-cols-[minmax(0,1fr)_632px] xl:grid-cols-[minmax(0,1fr)_656px] lg:grid-rows-[auto_1fr_auto] lg:gap-x-8 lg:gap-y-8 xl:gap-x-14">
          <section aria-labelledby="consultation-title" className="max-w-[560px] lg:max-w-[480px]">
            <div className="flex items-center gap-5 lg:gap-4 xl:gap-5">
              <Portrait src={portraitSrc} name="Stian Henriksen" initials="SH" />
              <div>
                <p className="text-xl font-semibold leading-snug tracking-tight">Stian Henriksen</p>
                <p className="text-[15px] leading-snug text-cyan-300">Founder, Attribix</p>
                <p className="mt-1 text-sm leading-snug text-white/65">In online advertising since 2008</p>
              </div>
            </div>

            <h1
              id="consultation-title"
              className="mt-7 text-balance text-[40px] font-bold leading-[1.06] tracking-[-0.035em] lg:text-[38px] xl:mt-8 xl:text-[56px]"
            >
              Let&rsquo;s talk about{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-[#A79BFF] bg-clip-text text-transparent">your ads.</span>
            </h1>
            <p className="mt-5 text-base leading-[1.65] text-white/80 xl:text-lg xl:leading-[1.6]">
              Hi, I&rsquo;m Stian. Let&rsquo;s spend 30 minutes looking at your advertising, what&rsquo;s working and
              where there&rsquo;s room to improve. You&rsquo;ll speak directly with me and get an honest assessment of
              what your business needs.
            </p>

            <a
              href="#book"
              className="mt-6 flex min-h-[52px] w-full items-center justify-center rounded-xl bg-white px-6 text-base font-semibold text-gray-900 transition hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67e8f9] md:hidden"
            >
              Choose a time
            </a>
          </section>

          <section
            id="book"
            aria-labelledby="book-title"
            className="scroll-mt-4 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            <div className="-mx-2 rounded-[22px] border border-white/15 bg-white/[0.07] p-1.5 shadow-[0_30px_80px_-20px_rgba(34,211,238,0.22)] sm:mx-0 sm:p-2">
              {/* The link sits above the frame so it is there while Google loads,
                  and if the frame is blocked. */}
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-3 pb-3 pt-2 sm:px-4">
                <div className="flex items-center gap-3">
                  <CalendarDays aria-hidden size={22} strokeWidth={1.75} className="shrink-0 text-cyan-300" />
                  <div>
                    <h2 id="book-title" className="text-lg font-semibold leading-snug tracking-tight">
                      Pick a date and time
                    </h2>
                    <p className="text-sm leading-snug text-white/70">
                      If no times appear, select the next available date.
                    </p>
                  </div>
                </div>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener"
                  className={`inline-flex min-h-[40px] shrink-0 items-center gap-1 text-sm font-medium text-white/80 hover:text-white ${focusRing}`}
                >
                  Open booking calendar
                  <ArrowUpRight aria-hidden size={16} />
                </a>
              </div>
              {/* Google switches to its compact two-pane layout (721px tall) at
                  610px wide and stacks to about 1280px below that. Heights and
                  the desktop column width follow those sizes. */}
              <iframe
                src={`${BOOKING_URL}?gv=true`}
                title="Book a free consultation call"
                className="block h-[1280px] w-full rounded-2xl border-0 bg-white min-[680px]:h-[724px]"
              />
            </div>
          </section>

          <section aria-labelledby="topics-title" className="max-w-[560px] lg:max-w-[480px]">
            <h2 id="topics-title" className="text-lg font-semibold">
              What we&rsquo;ll cover
            </h2>
            <ul className="mt-5 space-y-5">
              {TOPICS.map(({ icon: Icon, title, desc }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-cyan-300">
                    <Icon aria-hidden size={20} strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold leading-snug">{title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-white/70">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-col gap-x-8 gap-y-3 border-t border-white/10 pt-5 text-[15px] leading-relaxed lg:col-span-2 lg:flex-row lg:items-center lg:justify-between">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-white/90">
              {ASSURANCES.map((a) => (
                <li key={a} className="flex items-center gap-2">
                  <Check aria-hidden size={16} strokeWidth={2.5} className="text-cyan-300" />
                  {a}
                </li>
              ))}
            </ul>
            <p className="flex flex-wrap items-center gap-x-2 text-white/65">
              Prefer to send the details in writing?
              <Link
                href="/ad-management/inquiry"
                className={`inline-flex min-h-[44px] items-center gap-1.5 font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white ${focusRing}`}
              >
                Send an inquiry
                <ArrowRight aria-hidden size={16} />
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
