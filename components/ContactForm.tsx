"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-white/20 bg-[#161616] p-8 sm:p-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#14c700]">
          Message Received
        </p>
        <h3 className="mt-3 font-display text-2xl sm:text-3xl font-medium text-white">
          Thanks for reaching out!
        </h3>
        <p className="mt-3 text-sm text-white/60">
          Greyola will get back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full border border-white/30 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl border border-white/[0.08] bg-[#0f0f0f] p-6 sm:p-10"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/60">
        Fill THIS form out
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs uppercase tracking-wider text-white/50">
            Name
          </label>
          <input
            type="text"
            required
            placeholder="Jane Smith"
            className="w-full rounded-xl border border-white/15 bg-[#161616] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-[#ff462e] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-2 block text-xs uppercase tracking-wider text-white/50">
            Email
          </label>
          <input
            type="email"
            required
            placeholder="jane@framer.com"
            className="w-full rounded-xl border border-white/15 bg-[#161616] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-[#ff462e] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-xs uppercase tracking-wider text-white/50">
          Message
        </label>
        <textarea
          rows={5}
          required
          placeholder="Tell us about your project, timeline, and goals..."
          className="w-full rounded-xl border border-white/15 bg-[#161616] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-[#ff462e] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-white py-4 text-xs font-semibold uppercase tracking-[0.08em] text-black transition-all hover:bg-[#ff462e] hover:text-white cursor-pointer"
      >
        Submit Now
      </button>
    </form>
  );
}
