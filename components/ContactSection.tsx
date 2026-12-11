"use client";

import React, { useState } from "react";
import SectionReveal from "@/components/SectionReveal";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("Private Viewing");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-white/10 bg-neutral-950 px-6 py-24 text-white sm:px-12 lg:px-20 lg:py-32"
    >
      <SectionReveal className="mx-auto w-full max-w-6xl">
        <div className="mb-10 flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-[0.25em] text-[#D4AF37]/80">
            03
          </span>
          <span className="h-[1px] w-6 bg-[#D4AF37]/40" />
          <span className="text-[11px] font-medium tracking-[0.28em] text-[#F3E29F]/80 uppercase">
            Contact Us
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-10 lg:col-span-5">
            <div>
              <h2 className="text-3xl font-light tracking-tight text-white/95 sm:text-4xl">
                Arrange a Private Viewing
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base">
                Connect with our showroom concierge to schedule an on-site
                walkthrough, request stone &amp; porcelain sample boxes, or
                discuss bespoke slab fabrication.
              </p>
            </div>

            <div className="space-y-6 border-t border-white/10 pt-8 text-sm">
              <div>
                <div className="text-[10px] font-medium tracking-[0.24em] text-white/50 uppercase">
                  Showroom
                </div>
                <div className="mt-1.5 text-neutral-200">
                  Via Aurelia Antica 42, Costa Smeralda
                </div>
              </div>
              <div>
                <div className="text-[10px] font-medium tracking-[0.24em] text-white/50 uppercase">
                  Direct Concierge
                </div>
                <div className="mt-1.5 text-neutral-200">
                  concierge@aureliamarble.studio
                </div>
              </div>
              <div>
                <div className="text-[10px] font-medium tracking-[0.24em] text-white/50 uppercase">
                  Viewing Hours
                </div>
                <div className="mt-1.5 text-neutral-400">
                  Monday – Saturday, 09:30 – 18:30 CET
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-7 backdrop-blur-md sm:p-10">
              {submitted ? (
                <div className="flex min-h-[320px] flex-col items-start justify-center gap-4">
                  <span className="font-mono text-[11px] tracking-[0.25em] text-white/60 uppercase">
                    Inquiry Received
                  </span>
                  <h3 className="text-2xl font-light text-white">
                    Thank you, {name}.
                  </h3>
                  <p className="max-w-md text-sm leading-relaxed text-neutral-400">
                    Our showroom concierge will respond to{" "}
                    <span className="text-neutral-200">{email}</span> within one
                    business day regarding your {interest.toLowerCase()} request.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-4 cursor-pointer rounded-full border border-[#D4AF37]/50 px-6 py-2.5 text-[11px] font-medium tracking-[0.22em] text-[#F3E29F] uppercase transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[10px] font-medium tracking-[0.24em] text-white/60 uppercase"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Elena Rostova"
                        className="mt-2.5 w-full rounded-xl border border-white/12 bg-neutral-950/60 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white/35 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[10px] font-medium tracking-[0.24em] text-white/60 uppercase"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="elena@atelier.com"
                        className="mt-2.5 w-full rounded-xl border border-white/12 bg-neutral-950/60 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white/35 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="block text-[10px] font-medium tracking-[0.24em] text-white/60 uppercase"
                    >
                      Area of Interest
                    </label>
                    <select
                      id="contact-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="mt-2.5 w-full rounded-xl border border-white/12 bg-neutral-950/80 px-4 py-3 text-sm text-white focus:border-white/35 focus:outline-none"
                    >
                      <option value="Private Viewing">Private Viewing</option>
                      <option value="Slab &amp; Tile Dossier">
                        Slab &amp; Tile Dossier
                      </option>
                      <option value="Material Sample Box">
                        Material Sample Box
                      </option>
                      <option value="Bespoke Fabrication">
                        Bespoke Fabrication
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[10px] font-medium tracking-[0.24em] text-white/60 uppercase"
                    >
                      Notes
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Preferred dates or specific slab / tile inquiries..."
                      className="mt-2.5 w-full resize-none rounded-xl border border-white/12 bg-neutral-950/60 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-white/35 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-full border border-[#F3E29F]/40 bg-[#D4AF37] px-7 py-3.5 text-[11px] font-semibold tracking-[0.24em] text-neutral-950 uppercase shadow-[0_0_24px_rgba(212,175,55,0.22)] transition-all duration-300 hover:bg-[#E5C65C] sm:w-auto"
                  >
                    Request Private Viewing
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
