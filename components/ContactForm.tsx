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
      <div className="rounded-[10px] border border-white/15 bg-[#141414] p-8 text-center">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-[#14c700]">
          Message Received
        </p>
        <h3 className="mt-3 font-display text-2xl font-medium text-white">
          Thanks for reaching out!
        </h3>
        <p className="mt-2 text-sm text-white/60">
          Greyola will get back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 cursor-pointer rounded-[8px] bg-white px-6 py-2.5 text-xs font-medium text-black transition-colors hover:bg-white/90"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="mb-6 font-display text-xl sm:text-2xl font-semibold uppercase tracking-[-0.01em] text-white">
        FILL THIS FORM OUT
      </h2>

      <div>
        <input
          type="text"
          required
          aria-label="Name"
          placeholder="Name*"
          className="h-[62px] w-full rounded-[10px] bg-[#111111] px-5 text-base sm:text-[17px] text-white placeholder:text-white/50 focus:outline-none focus:ring-1 focus:ring-white/25"
        />
      </div>

      <div>
        <input
          type="email"
          required
          aria-label="Email"
          placeholder="Email*"
          className="h-[62px] w-full rounded-[10px] bg-[#111111] px-5 text-base sm:text-[17px] text-white placeholder:text-white/50 focus:outline-none focus:ring-1 focus:ring-white/25"
        />
      </div>

      <div>
        <textarea
          rows={5}
          required
          aria-label="Message"
          placeholder="Message*"
          className="min-h-[168px] w-full resize-none rounded-[10px] bg-[#111111] px-5 py-4 text-base sm:text-[17px] text-white placeholder:text-white/50 focus:outline-none focus:ring-1 focus:ring-white/25"
        />
      </div>

      <button
        type="submit"
        className="h-[62px] w-full cursor-pointer rounded-[10px] bg-white text-base sm:text-[17px] font-medium text-black transition-colors hover:bg-white/90"
      >
        Submit Now
      </button>
    </form>
  );
}
