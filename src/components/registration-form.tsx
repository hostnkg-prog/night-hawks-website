"use client";

import { useState, type FormEvent } from "react";

type RegistrationFormProps = {
  tournamentName: string;
  contactEmail: string;
};

const inputClass =
  "w-full rounded-xl border border-red-900/80 bg-[#090909] px-4 py-3 text-[#F5F5F5] outline-none transition placeholder:text-[#777] focus:border-[#FFC400] focus:ring-2 focus:ring-[#FFC400]/20";

const labelClass = "mb-2 block text-xs uppercase tracking-[0.2em] text-[#A8A8A8]";

export function RegistrationForm({ tournamentName, contactEmail }: RegistrationFormProps) {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const fields = [
      ["Tournament", tournamentName],
      ["Team name", data.get("teamName")],
      ["Team captain", data.get("captain")],
      ["Captain email", data.get("email")],
      ["Contact number", data.get("phone")],
      ["Free Fire MAX UID / Game ID", data.get("gameId")],
      ["Discord ID", data.get("discordId") || "Not provided"],
      ["Additional information", data.get("notes") || "None"],
    ];

    const body = fields.map(([label, value]) => `${label}: ${String(value ?? "").trim()}`).join("\n");
    const subject = `Tournament registration — ${tournamentName}`;

    setMessage("Your email app should open with your registration details. Please send that email to complete your request. This website does not store registrations.");
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-10 grid gap-6 lg:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="teamName">Team Name *</label>
          <input id="teamName" name="teamName" required minLength={2} maxLength={60} autoComplete="organization" className={inputClass} placeholder="Your team name" />
        </div>
        <div>
          <label className={labelClass} htmlFor="captain">Team Captain *</label>
          <input id="captain" name="captain" required minLength={2} maxLength={80} autoComplete="name" className={inputClass} placeholder="Captain's full name" />
        </div>
        <div>
          <label className={labelClass} htmlFor="email">Captain Email *</label>
          <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className={inputClass} placeholder="captain@example.com" />
        </div>
        <div>
          <label className={labelClass} htmlFor="phone">Contact Number *</label>
          <input id="phone" name="phone" type="tel" required minLength={7} maxLength={20} autoComplete="tel" pattern="[+0-9() .-]{7,20}" title="Enter a valid phone number using digits, spaces, +, brackets or hyphens." className={inputClass} placeholder="+91 98765 43210" />
        </div>
        <div>
          <label className={labelClass} htmlFor="gameId">Free Fire MAX UID / Game ID *</label>
          <input id="gameId" name="gameId" required minLength={3} maxLength={40} className={inputClass} placeholder="Captain's in-game UID" />
        </div>
        <div>
          <label className={labelClass} htmlFor="discordId">Discord ID</label>
          <input id="discordId" name="discordId" maxLength={100} className={inputClass} placeholder="Your Discord username (optional)" />
        </div>
        <div className="lg:col-span-2">
          <label className={labelClass} htmlFor="notes">Additional Information</label>
          <textarea id="notes" name="notes" rows={4} maxLength={1000} className={inputClass} placeholder="Roster details or questions (optional)" />
        </div>
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm leading-6 text-[#A8A8A8]">
          Submitting opens your device's email app with the details filled in. You must send the email to submit your request. No registration is stored by this website.
        </div>
        {message && (
          <p role="status" aria-live="polite" className="lg:col-span-2 rounded-xl border border-[#FFC400]/40 bg-[#FFC400]/10 p-4 text-sm leading-6 text-[#F5F5F5]">
            {message} If your email app did not open, email <a className="text-[#FFC400] underline" href={`mailto:${contactEmail}`}>{contactEmail}</a> and include your registration details.
          </p>
        )}
        <div className="lg:col-span-2 flex flex-wrap gap-3">
          <button type="submit" className="inline-flex rounded-full bg-[#FFC400] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#090909] transition hover:bg-[#ffe071] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC400]">
            Continue to Email
          </button>
          <a href="/tournaments" className="inline-flex rounded-full border border-red-700 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F5F5F5] transition hover:border-[#FFC400]">
            Back to Tournaments
          </a>
        </div>
      </form>
    </>
  );
}
