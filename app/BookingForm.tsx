"use client";

import { useState, type FormEvent } from "react";

const TREATMENTS = [
  "Dental Implants",
  "Smile Makeover & Veneers",
  "Clear Aligners & Braces",
  "Teeth Whitening",
  "Root Canal Treatment",
  "Gum Treatment",
  "Kids Dentistry",
  "Dentures & Crowns",
  "General Check-up",
];

const field =
  "w-full rounded-xl border border-[#D9D3C3] bg-white px-4 py-3 text-sm text-[#242A2B] outline-none transition placeholder:text-[#9AA0A1] focus:border-[#102C35] focus:ring-2 focus:ring-[#D7C19A]/60";
const label = "mb-1.5 block text-xs font-semibold uppercase tracking-[0.15em] text-[#5B6567]";

function prettyDate(v: string) {
  if (!v) return "-";
  const d = new Date(`${v}T00:00:00`);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

function prettyTime(v: string) {
  if (!v) return "-";
  const [h, m] = v.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(m).padStart(2, "0")} ${suffix}`;
}

export default function BookingForm({
  whatsappNumber,
  phoneDisplay,
  phoneRaw,
}: {
  whatsappNumber: string;
  phoneDisplay: string;
  phoneRaw: string;
}) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();

    const lines = [
      "Hello Aurelia Dental Studio, I would like to request an appointment.",
      "",
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Email: ${get("email") || "-"}`,
      `Treatment: ${get("treatment")}`,
      `Preferred date: ${prettyDate(get("date"))}`,
      `Preferred time: ${prettyTime(get("time"))}`,
      `Message: ${get("message") || "-"}`,
    ];

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Full name
          </label>
          <input id="name" name="name" required placeholder="Ananya Sharma" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className={label}>
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            inputMode="tel"
            pattern="[0-9+ ]{10,15}"
            title="Enter a 10 digit phone number"
            placeholder="9876543210"
            className={field}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className={label}>
            Email
          </label>
          <input id="email" name="email" type="email" placeholder="ananya@gmail.com" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="treatment" className={label}>
            Treatment
          </label>
          <select id="treatment" name="treatment" defaultValue={TREATMENTS[0]} className={field}>
            {TREATMENTS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="date" className={label}>
            Preferred date
          </label>
          <input id="date" name="date" type="date" required className={field} />
        </div>
        <div>
          <label htmlFor="time" className={label}>
            Preferred time
          </label>
          <input id="time" name="time" type="time" min="09:00" max="19:30" defaultValue="11:00" className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="message" className={label}>
          Message
        </label>
        <textarea id="message" name="message" rows={3} placeholder="I want a consultation" className={field} />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-[#102C35] px-8 py-4 text-sm font-bold tracking-wide text-[#D7C19A] transition hover:bg-[#0B2027]"
      >
        Request appointment on WhatsApp
      </button>

      {sent ? (
        <p role="status" className="rounded-2xl border border-[#D7C19A] bg-[#FBF7EC] p-4 text-sm leading-relaxed text-[#242A2B]">
          Thank you for choosing Aurelia Dental Studio. Your appointment request has been received. Our reception team
          will contact you shortly to confirm your appointment.
        </p>
      ) : (
        <p className="text-center text-xs text-[#5B6567]" role="status">
          This opens WhatsApp with your details filled in. Prefer to talk?{" "}
          <a href={`tel:+${phoneRaw}`} className="font-semibold text-[#102C35] underline underline-offset-4">
            Call {phoneDisplay}
          </a>
        </p>
      )}
    </form>
  );
}