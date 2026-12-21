"use client";

import { useState, type FormEvent } from "react";
import { Check, Send } from "lucide-react";
import { SOCIALS } from "../lib/constants";
import { PixelCat } from "./Characters";
import styles from "./Contact.module.css";

function Courier({ sent }: { sent: boolean }) {
  return (
    <svg aria-hidden="true" className={styles.scene} viewBox="0 0 360 195">
      <g fill="none" stroke="#fffbee" strokeLinecap="round" strokeWidth="2">
        <path className={styles.trail} strokeDasharray="5 7"
          d="M-4 168C80 172 76 110 36 122S70 182 137 121" />
        <path d="M80 33v18m-9-9h18M304 135v16m-8-8h16M55 79h28m-15 11h22" />
        <circle cx="15" cy="44" r="3" />
        <circle cx="259" cy="147" r="3" />
      </g>
      <g stroke="#191925" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <path fill="#ffdb6a" d="M286 14q3 24 22 26-19 2-22 26-3-24-22-26 19-2 22-26ZM94 141q3 15 14 17-11 2-14 17-3-15-14-17 11-2 14-17Z" />
        <g className={sent ? styles.depart : styles.float}>
          <g transform="rotate(-11 184 106)">
            <path fill="#fffbee" d="M137 117C110 74 72 59 60 68C50 76 76 94 88 97C61 93 62 110 94 113C75 116 86 134 137 127ZM226 117C253 74 291 59 303 68C313 76 287 94 275 97C302 93 301 110 269 113C288 116 277 134 226 127Z" />
            <g transform="translate(119 6) scale(1.24)">
              <PixelCat />
            </g>
            <rect x="111" y="93" width="142" height="82" rx="9" fill="#191925" />
            <rect x="109" y="88" width="142" height="82" rx="9" fill="#fffbee" />
            <path d="M112 166l47-42h42l47 42" fill="#f0e8d3" />
            <path d="M111 92l64 46q5 3 10 0l64-46" fill="#fffbee" />
            <circle cx="180" cy="135" r="13" fill="#ff795b" />
            <path d="M174 135h12m-6-6v12" strokeWidth="2" />
            {[123, 208].map((x) => (
              <g key={x} transform={`translate(${x} 78)`}>
                <rect width="29" height="22" rx="10" fill="#ff9457" />
                <path d="M10 15v6m9-6v6" strokeWidth="2" />
              </g>
            ))}
          </g>
        </g>
      </g>
    </svg>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status !== "idle") return;
    const form = event.currentTarget;
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        setError(result?.error || "Your message couldn’t be sent. Try again.");
        setStatus("idle");
        return;
      }
      form.reset();
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 2500);
    } catch {
      setStatus("idle");
      setError("Couldn’t connect. Please try again.");
    }
  }

  return (
    <section id="contact" className="section" aria-label="Contact">
      <div className={styles.postcard}>
        <div className={styles.front}>
          <div>
            <span className={styles.caption}>06 / Contact</span>
            <h2>Drop me a line.</h2>
            <p>Have a project in mind or a question about my work? I’d love to hear from you.</p>
          </div>
          <Courier sent={status === "sent"} />
          <div className={styles.socials}>
            {SOCIALS.map((social) => (
              <a key={social.label} href={social.href}
                target={social.label === "Email" ? undefined : "_blank"}
                rel="noreferrer" aria-label={social.label}>
                <social.icon size={19} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <form className={styles.form} onSubmit={submit}>
          <div className={styles.sender}>
            <label>Name
              <input id="name" name="name" autoComplete="name" placeholder="Your name" required />
            </label>
            <label>Email
              <input type="email" id="email" name="email" autoComplete="email" placeholder="you@example.com" required />
            </label>
          </div>
          <label>Subject
            <input id="subject" name="subject" placeholder="Project discussion" required />
          </label>
          <label>Message
            <textarea id="message" name="message" rows={4} placeholder="Tell me about your idea…" required />
          </label>
          <input type="text" name="_gotcha" hidden tabIndex={-1} autoComplete="off" />
          <button type="submit" disabled={status !== "idle"} aria-live="polite">
            {status === "sent" ? <><Check size={18} /> Message sent</> :
              status === "sending" ? "Sending…" : <>Send message <Send size={16} /></>}
          </button>
          {error && (
            <p role="alert">
              {error}{" "}
              <a className="underline" href="mailto:contact@anshjadhav.in">Email me directly</a>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
