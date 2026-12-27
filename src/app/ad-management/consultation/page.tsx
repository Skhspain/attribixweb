"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/marketing/Reveal";
import Breadcrumbs from "@/components/marketing/Breadcrumbs";

const INCLUDES = [
  { icon: "/assets/icons/ad-click.webp", title: "Your ads today", desc: "What you run on Facebook and Google now, and what is or isn't working." },
  { icon: "/assets/icons/sales-bag.webp", title: "How your sales are counted", desc: "Whether your store reports sales to Facebook and Google correctly (pixel, Conversions API and Google conversion tracking)." },
  { icon: "/assets/icons/compass.webp", title: "What fits you", desc: "An honest view on whether you need us to run your ads, a one-off check, or neither." },
];

// Google Calendar appointment schedule, in the full-URL + ?gv=true form Google
// uses for website embeds (not the calendar.app.google short link).
const BOOKING_EMBED_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3K6IkGXImdrs_S4tgcOEVgjADLtKYIXgHc5I2vqTqUxdsk_I85HqToiKWNh3HScWkldLtu9f9x?gv=true";

export default function AdManagementConsultationPage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#0F0620] via-[#0E1530] to-[#053B56] text-white overflow-hidden">
      <Header />

      <section className="relative mx-auto max-w-6xl px-4 pt-24 pb-12">
        <Breadcrumbs items={[{ label: "Ad management", href: "/ad-management" }, { label: "Book a free consultation call" }]} />
        <Reveal>
          {/* The image is empty on its left half, which is where the text sits
              from md up. Below md the image goes under the text instead. */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#01061e] shadow-2xl md:aspect-[1921/819]">
            <div className="relative z-10 p-6 pb-2 sm:p-8 sm:pb-2 md:flex md:h-full md:w-1/2 md:flex-col md:justify-center md:p-10 lg:p-14">
              <h1 className="text-4xl lg:text-5xl font-extrabold leading-[1.08] tracking-tight">
                Book a free call
              </h1>
              <p className="mt-4 text-base lg:text-lg text-white/70 max-w-md leading-relaxed">
                A 30-minute call with the people who would run your ads, not a
                salesperson. Pick a time below.
              </p>
            </div>
            <div className="relative aspect-[4/3] md:absolute md:inset-0 md:aspect-auto">
              <Image
                src="/assets/consultation-banner.webp"
                alt="Smiling man in a dark blue sweater, next to a chat bubble and a rising chart"
                fill
                priority
                sizes="(min-width: 1152px) 1120px, (min-width: 768px) 100vw, 180vw"
                className="object-cover object-right"
              />
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24">
        <div className="grid gap-10 lg:grid-cols-[1fr,1.4fr] items-start">
          <Reveal className="space-y-5">
            <h2 className="text-lg font-bold text-white/90">What we&apos;ll cover</h2>
            <div className="space-y-4">
              {INCLUDES.map((item) => (
                <div key={item.title} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <Image src={item.icon} alt="" width={80} height={80} className="shrink-0" />
                  <div>
                    <div className="font-semibold text-sm text-white mb-1">{item.title}</div>
                    <p className="text-xs text-white/55 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-white/50 leading-relaxed">
              We talk about your ads, how your sales are counted, and your
              goals. You can share your screen if you want to show us
              something. You don&apos;t need to give us access to anything
              beforehand.
            </p>
            <Link href="/ad-management" className="inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white/70 transition-colors">
              ← Back to Ad management
            </Link>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-white/10 bg-white/4 backdrop-blur-sm overflow-hidden shadow-2xl">
              <div className="px-6 py-4 border-b border-white/8 flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-white">Pick a time</div>
                  <div className="text-xs text-white/45 mt-0.5">30 minutes, free</div>
                </div>
              </div>
              <iframe
                src={BOOKING_EMBED_URL}
                className="w-full bg-white"
                style={{ height: "640px", border: "none" }}
                title="Book a free consultation call"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 pb-24 text-center">
        <Reveal>
          <p className="text-white/40 text-sm">
            Prefer to send details in writing?{" "}
            <Link href="/ad-management/inquiry" className="text-white/70 underline underline-offset-4 hover:text-white transition-colors">
              Send an inquiry
            </Link>{" "}
            instead.
          </p>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
