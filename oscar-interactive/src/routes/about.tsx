import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MessageSquareText, Star } from "lucide-react";

import type { SiteContentData } from "@/lib/content";
import { getContent } from "@/lib/content.functions";
import { seo } from "@/lib/seo";

const OWNER_EMAIL = "oscardavis1074@gmail.com";

export const Route = createFileRoute("/about")({
  head: (ctx) => ({
    meta: seo(ctx, {
      title: "About, Contact & Feedback — Interactive Education",
      description: "Learn about Interactive Education, contact the creator or share feedback on the projects.",
    }).meta,
  }),
  loader: async () => ({ content: await getContent() }),
  component: AboutPage,
});

function AboutPage() {
  const { content } = Route.useLoaderData();
  return <AboutContent content={content} />;
}

function AboutContent({ content }: { content?: SiteContentData }) {
  const [rating, setRating] = useState(0);
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  async function submitFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!rating || !email.trim() || !feedback.trim() || sending) return;
    setSending(true);
    setStatus("idle");
    try {
      const response = await fetch("https://forminit.com/f/vid5u8dx08y", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          blocks: [
            { type: "sender", properties: { email: email.trim() } },
            { type: "rating", name: "rating", value: rating },
            { type: "text", name: "feedback", value: feedback.trim() },
          ],
        }),
      });
      const result = await response.json() as { success?: boolean; message?: string };
      if (!response.ok || result.success !== true) throw new Error(result.message || "The feedback could not be sent.");
      setStatus("success");
      setRating(0);
      setEmail("");
      setFeedback("");
    } catch {
      setStatus("error");
    } finally {
      setSending(false);
    }
  }

  const aboutPara1 = content?.aboutPara1 ?? "Interactive Education is an independent project creating short games and interactive experiences for the web. This page is the one place to find them all: every project gets its own box above, with a brief summary and a button to jump in.";
  const aboutPara2Before = content?.aboutPara2Before ?? "Everything runs in your browser on a phone, tablet or computer — no downloads, no accounts and no fuss. The first project in the collection is";
  const aboutPara2After = content?.aboutPara2After ?? ", a timed trivia game hosted by Oscar the owl, and new projects will join it here as they are ready. Bookmark interactiveeducation.org and you’ll always know where to find what’s new.";
  const aboutBankBefore = content?.aboutBankBefore ?? "Interactive Education is not only games. It also publishes independent research — most recently";
  const aboutBankAfter = content?.aboutBankAfter ?? ", a close look at three small listed UK banks — Secure Trust, Metro and Arbuthnot — compared on margin, costs, capital and returns, with a source linked for every figure. It is analysis of published information, not financial advice, and it sits in its own box above like everything else here.";
  const raceTitle = (content?.homeCopy?.raceTitle as string) || "Exam Race";
  const raceDescription = content?.aboutRaceProject ?? "";
  const raceStartsWithTitle = raceDescription.toLowerCase().startsWith(raceTitle.toLowerCase());

  return (
    <div className="min-h-[100dvh] bg-[#F7F6F3] font-sans text-[#17181C] antialiased">
      <header className="border-b border-[#E4E1D8] bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17181C]">
            <img src="/icon.png" alt="" className="h-8 w-8 rounded-lg shadow-sm" />
            <span className="text-[17px] font-bold tracking-tight">Interactive Education</span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-[#4B4E57] transition hover:bg-[#F1EFE8] hover:text-[#17181C]">
            <ArrowLeft className="h-4 w-4" /> Back to projects
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <section className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A5E0B]">A little more about us</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">About Interactive Education</h1>
          <p className="mt-5 text-lg leading-relaxed text-[#5C5F66]">A home for independent projects, interactive learning and ideas worth exploring.</p>
        </section>

        <section id="about" className="mt-10 scroll-mt-8 rounded-2xl border border-[#E4E1D8] bg-white p-6 shadow-[0_1px_3px_rgba(23,24,28,0.04)] sm:p-9">
          <div className="max-w-3xl space-y-5 text-base leading-8 text-[#4B4E57]">
            <p>{aboutPara1}</p>
            <div>
              <h2 className="mb-2 text-xl font-bold tracking-tight text-[#17181C]">{content?.homeCopy?.triviaTitle as string || "Oscar’s Trivia"}</h2>
              <p>
                {aboutPara2Before}{" "}
                <a href="https://triviaoscar.rork.app" className="font-semibold text-[#17181C] underline decoration-[#D8B45C] decoration-2 underline-offset-4 hover:decoration-[#8A5E0B]">{content?.homeCopy?.aboutTriviaLink as string || "Oscar’s Trivia"}</a>
                {aboutPara2After}
              </p>
            </div>
            <div>
              <h2 className="mb-2 text-xl font-bold tracking-tight text-[#17181C]">{content?.homeCopy?.bankTitle as string || "Small banks, big questions"}</h2>
              <p>
                {aboutBankBefore}{" "}
                <Link to="/bank-review" className="font-semibold text-[#17181C] underline decoration-[#D8B45C] decoration-2 underline-offset-4 hover:decoration-[#8A5E0B]">{content?.homeCopy?.aboutBankLink as string || "Small banks, big questions"}</Link>
                {aboutBankAfter}
              </p>
            </div>
            {content?.aboutRaceProject?.trim() && (
              <div id="race-project" className="scroll-mt-8">
                <h2 className="mb-2 text-xl font-bold tracking-tight text-[#17181C]">{content?.homeCopy?.raceTitle as string || "Exam Race"}</h2>
                <p className="whitespace-pre-line">{raceStartsWithTitle ? <><Link to="/exam-race" className="font-semibold text-[#17181C] underline decoration-[#D8B45C] decoration-2 underline-offset-4 hover:decoration-[#8A5E0B]">{raceTitle}</Link>{raceDescription.slice(raceTitle.length)}</> : content.aboutRaceProject}</p>
              </div>
            )}
          </div>
        </section>

        <section id="feedback" className="mt-8 scroll-mt-8 rounded-2xl border border-[#E4E1D8] bg-white p-6 shadow-[0_1px_3px_rgba(23,24,28,0.04)] sm:p-9">
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#F1EFE8] text-[#8A5E0B]"><MessageSquareText className="h-5 w-5" /></span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A5E0B]">Help us improve</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight">Share your feedback</h2>
              <div id="contact" className="scroll-mt-8">
                <p className="mt-2 max-w-2xl leading-relaxed text-[#5C5F66]">Have a question, spotted something that needs fixing, or simply want to get in touch? We’d love to hear from you. Share your thoughts below to help us improve Interactive Education, or <a href={`mailto:${OWNER_EMAIL}?subject=Enquiry%20about%20Interactive%20Education`} className="font-semibold text-[#17181C] underline decoration-[#D8B45C] decoration-2 underline-offset-4 hover:decoration-[#8A5E0B]">email us directly</a>.</p>
              </div>
            </div>
          </div>

          <form onSubmit={submitFeedback} className="mt-8 max-w-2xl space-y-6">
            <fieldset>
              <legend className="text-sm font-semibold text-[#272930]">Your rating <span className="text-[#B45309]">*</span></legend>
              <div className="mt-3 flex items-center gap-2" role="radiogroup" aria-label="Your rating">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button key={value} type="button" role="radio" aria-checked={rating === value} aria-label={`${value} out of 5 stars`} onClick={() => setRating(value)} className={`rounded-lg p-1 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A5E0B] ${value <= rating ? "text-[#D49A19]" : "text-[#D8D3C6] hover:text-[#B78A35]"}`}>
                    <Star className="h-8 w-8" fill={value <= rating ? "currentColor" : "none"} strokeWidth={1.8} />
                  </button>
                ))}
                <span className="ml-2 text-sm text-[#8A8D94]">{rating ? `${rating}/5` : "Select a rating"}</span>
              </div>
            </fieldset>

            <div>
              <label htmlFor="feedback-email" className="mb-2 block text-sm font-semibold text-[#272930]">Your email address <span className="text-[#B45309]">*</span></label>
              <input id="feedback-email" type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="w-full rounded-xl border border-[#D8D3C6] bg-white px-4 py-3 text-[#17181C] outline-none transition placeholder:text-[#A4A19A] focus:border-[#8A5E0B] focus:ring-2 focus:ring-[#D8B45C]/25" />
              <p className="mt-1.5 text-xs text-[#8A8D94]">Only used if we need to follow up about your feedback.</p>
            </div>

            <div>
              <label htmlFor="feedback-message" className="mb-2 block text-sm font-semibold text-[#272930]">Your feedback <span className="text-[#B45309]">*</span></label>
              <textarea id="feedback-message" required minLength={5} maxLength={3000} rows={5} value={feedback} onChange={(event) => setFeedback(event.target.value)} placeholder="What did you like? What could be better? Tell us here..." className="w-full resize-y rounded-xl border border-[#D8D3C6] bg-white px-4 py-3 leading-relaxed text-[#17181C] outline-none transition placeholder:text-[#A4A19A] focus:border-[#8A5E0B] focus:ring-2 focus:ring-[#D8B45C]/25" />
              <p className="mt-1.5 text-right text-xs text-[#8A8D94]">{feedback.length}/3000</p>
            </div>

            <button type="submit" disabled={sending || !rating} className="inline-flex items-center gap-2 rounded-full bg-[#17181C] px-6 py-3 font-semibold text-white transition hover:bg-[#2A2C33] disabled:cursor-not-allowed disabled:opacity-50">
              {sending ? "Sending feedback…" : "Send feedback"} <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-xs leading-relaxed text-[#8A8D94]">Your rating, comments and email address are processed by our form-delivery provider and emailed to Interactive Education.</p>
            {status === "success" && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">Thank you — your feedback has been submitted successfully.</p>}
            {status === "error" && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">We couldn’t submit that just now. Please try again, or email us directly using the link above.</p>}
          </form>
        </section>


        <section id="privacy" className="mt-8 scroll-mt-8 rounded-2xl border border-[#E4E1D8] bg-white p-6 shadow-[0_1px_3px_rgba(23,24,28,0.04)] sm:p-9">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A5E0B]">Your information</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17181C]">Privacy & analytics</h2>
            <div className="mt-4 space-y-4 text-sm leading-7 text-[#5C5F66]">
              <p>
                Interactive Education uses Google Analytics 4 (GA4) to understand how visitors use this website,
                such as which pages are visited, how visitors interact with the site, and general information about
                their browser, device and approximate location. This helps us improve the website.
              </p>
              <p>
                Analytics is optional. Google Analytics is not loaded and analytics data is not sent to Google
                unless you select “Accept analytics” in the cookie message. If you select “Reject”, the choice is
                saved in this browser and analytics remains off.
              </p>
              <p>
                Google may process analytics information on our behalf. For more information about how Google
                handles data, see the{" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="font-semibold text-[#17181C] underline decoration-[#D8B45C] decoration-2 underline-offset-4 hover:decoration-[#8A5E0B]">
                  Google Privacy Policy
                </a>.
              </p>
              <p>
                You can change your choice by clearing this website’s saved site data in your browser and
                revisiting the website; the choice message will then appear again. The feedback form on this page
                is separate from Google Analytics and is used only when you choose to submit feedback.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E1D8] pt-7">
          <p className="text-sm text-[#8A8D94]">Interactive Education · Independent projects, built to explore.</p>
          <Link to="/" className="inline-flex items-center gap-2 font-semibold text-[#8A5E0B] hover:text-[#17181C]">Back to all projects <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </main>
    </div>
  );
}
