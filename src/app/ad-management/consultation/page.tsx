import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChartNoAxesColumn, CircleCheck, Compass } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Portrait from "./Portrait";

// Everything here is rendered on the server and visible without JavaScript.
// Don't wrap it in <Reveal>: that starts at opacity 0 until hydration.

// Google Calendar appointment schedule. BOOKING_URL opens it in its own tab;
// ?gv=true is the form Google uses for website embeds.
const BOOKING_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3K6IkGXImdrs_S4tgcOEVgjADLtKYIXgHc5I2vqTqUxdsk_I85HqToiKWNh3HScWkldLtu9f9x";

// Add a real photo at public/assets/stian-henriksen.webp (square, at least
// 264x264) and it is picked up at the next build. Until then: initials.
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

const focusRing =
  "rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8175FF]";

export default function AdManagementConsultationPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0B1020] text-white">
      <Header />

      <main className="mx-auto max-w-[1200px] px-5 pb-4 pt-4 md:px-8 lg:pt-7">
        <Link
          href="/ad-management"
          className={`inline-flex min-h-[44px] items-center gap-2 text-sm text-[#A8B3C7] transition-colors hover:text-white ${focusRing}`}
        >
          <ArrowLeft aria-hidden size={16} />
          Ad management
        </Link>

        {/* Source order is the mobile order: intro, calendar, details. On
            desktop the calendar moves to the right and spans both rows. */}
        <div className="mt-2 grid gap-8 lg:mt-3 lg:grid-cols-[minmax(0,1fr)_616px] xl:grid-cols-[minmax(0,1fr)_640px] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-8 xl:gap-x-14">
          <section aria-labelledby="consultation-title" className="max-w-[560px] lg:max-w-[480px]">
            <div className="flex items-center gap-4">
              <Portrait src={portraitSrc} name="Stian Henriksen" initials="SH" />
              <div>
                <p className="text-lg font-semibold leading-snug">Stian Henriksen</p>
                <p className="text-[15px] leading-snug text-[#A8B3C7]">Founder, Attribix</p>
                <p className="mt-1 text-sm leading-snug text-[#A8B3C7]">In online advertising since 2008</p>
              </div>
            </div>

            <h1
              id="consultation-title"
              className="mt-6 text-balance text-[36px] font-semibold leading-[1.1] tracking-[-0.02em] lg:mt-7 lg:text-[38px] xl:text-[48px]"
            >
              Let&rsquo;s talk about your ads.
            </h1>
            <div className="mt-4 space-y-3 text-base leading-[1.6] text-[#C9D1E0] lg:mt-5 xl:text-[17px]">
              <p>
                Hi, I&rsquo;m Stian, founder of Attribix. Let&rsquo;s spend 30 minutes looking at your advertising,
                what&rsquo;s working and where there&rsquo;s room to improve.
              </p>
              <p>You&rsquo;ll speak directly with me and get an honest assessment of what your business needs.</p>
            </div>

            <a
              href="#book"
              className="mt-6 flex min-h-[52px] w-full items-center justify-center rounded-xl bg-white px-6 text-base font-semibold text-gray-900 transition hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8175FF] md:hidden"
            >
              Choose a time
            </a>
          </section>

          <section
            id="book"
            aria-labelledby="book-title"
            className="scroll-mt-4 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            {/* Google shows its own visible title, length and Meet details. */}
            <h2 id="book-title" className="sr-only">
              Choose a time
            </h2>
            <div className="-mx-2 overflow-hidden rounded-2xl bg-white text-[#3c4043] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] sm:mx-0 lg:rounded-[20px]">
              {/* Sits above the frame so it is there while Google loads, and if
                  the frame is blocked. */}
              <div className="flex flex-wrap items-center justify-between gap-x-6 border-b border-black/[0.08] px-4 py-1 text-sm">
                <p className="py-1">If no times appear, select the next available date.</p>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener"
                  className={`inline-flex min-h-[36px] shrink-0 items-center gap-1 font-medium text-[#0b57d0] hover:underline ${focusRing}`}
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
                className="block h-[1280px] w-full border-0 min-[680px]:h-[724px]"
              />
            </div>
          </section>

          <section aria-labelledby="topics-title" className="max-w-[560px] lg:max-w-[480px]">
            <h2 id="topics-title" className="text-lg font-semibold">
              What we&rsquo;ll cover
            </h2>
            <ul className="mt-4 space-y-4">
              {TOPICS.map(({ icon: Icon, title, desc }) => (
                <li key={title} className="flex gap-3.5">
                  <Icon aria-hidden size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-[#9A90FF]" />
                  <div>
                    <h3 className="text-base font-medium leading-snug">{title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#A8B3C7]">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-7 border-t border-white/[0.08] pt-5 text-[15px] leading-relaxed">
              <p className="text-[#C9D1E0]">
                Free 30-minute consultation. No obligation. No account access required beforehand.
              </p>
              <p className="mt-3 flex flex-wrap items-center gap-x-2 text-[#A8B3C7]">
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
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
