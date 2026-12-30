"use client";

import { FileDown, Github, Linkedin, Mail } from "lucide-react";
import { FormEvent, useState } from "react";
import { ActionLink } from "@/components/ActionLink";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/lib/content";

const channels = [
  {
    label: "LinkedIn",
    href: profile.linkedin,
    value: profile.linkedin ? "Open profile" : "Not added yet",
    icon: Linkedin,
    pendingTitle: "LinkedIn is not linked yet.",
    pendingBody: "A LinkedIn URL has not been added to this portfolio.",
  },
  {
    label: "GitHub",
    href: profile.github,
    value: profile.github ? "Open profile" : "Not added yet",
    icon: Github,
    pendingTitle: "GitHub is not linked yet.",
    pendingBody: "A GitHub URL has not been added to this portfolio.",
  },
  {
    label: "Email",
    href: profile.email ? `mailto:${profile.email}` : "",
    value: profile.email || "Not added yet",
    icon: Mail,
    pendingTitle: "Email is not listed yet.",
    pendingBody: "A contact email has not been added, so there is no address to open.",
  },
  {
    label: "Resume",
    href: profile.resume,
    value: profile.resume ? "View PDF" : "Not added yet",
    icon: FileDown,
    pendingTitle: "Resume is not uploaded yet.",
    pendingBody: "A resume file has not been added, so there is nothing to download.",
  },
];

export function Contact() {
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setError("Name, email, and a message are required.");
      setStatus("");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      setStatus("");
      return;
    }

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    setError("");

    if (profile.email) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio note from ${name}`)}&body=${encodeURIComponent(body)}`;
      setStatus("Your mail app should open with your note.");
    } else {
      setError("A contact email has not been added yet.");
      return;
    }
    form.reset();
  }

  return (
    <section id="contact" className="relative z-10 mx-auto w-full max-w-6xl px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="section-title mt-3 text-4xl font-extrabold tracking-[-0.04em] sm:text-6xl">Let&apos;s connect.</h2>
          <p className="mt-5 text-base leading-relaxed text-gray-400 sm:text-lg">
            LinkedIn, GitHub, email, and the resume are here. A link that is not listed yet opens a short note instead of a broken page.
          </p>
        </Reveal>
      </div>

      <Reveal className="mx-auto mt-12 max-w-3xl">
        <div className="glass rounded-[28px] p-5 sm:p-8">
          <div className="grid gap-3 sm:grid-cols-2">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <ActionLink
                  key={channel.label}
                  href={channel.href || undefined}
                  pendingTitle={channel.pendingTitle}
                  pendingBody={channel.pendingBody}
                  className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-4 text-left transition hover:border-cyan-300/30 hover:bg-white/[0.04]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10">
                    <Icon size={18} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">{channel.label}</span>
                    <span className="mt-1 block truncate font-mono text-[11px] text-gray-500">{channel.value}</span>
                  </span>
                </ActionLink>
              );
            })}
          </div>
          <a href={profile.resume} download className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-200">
            <FileDown size={16} aria-hidden /> Download resume
          </a>

          {!profile.email && <p className="mt-6 text-center text-sm text-gray-400">Contact email will be available when the profile is updated.</p>}
          {profile.email && <form onSubmit={onSubmit} className="mt-8 border-t border-white/8 pt-8" noValidate>
            <p className="text-center text-sm font-semibold">Send a note</p>
            <div className="mt-5 space-y-4">
              <label className="block">
                <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-gray-500">Your name</span>
                <input className="field" name="name" autoComplete="name" placeholder="Name" />
              </label>
              <label className="block">
                <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-gray-500">Email address</span>
                <input className="field" name="email" type="email" autoComplete="email" placeholder="you@email.com" />
              </label>
              <label className="block">
                <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-gray-500">Message</span>
                <textarea className="field min-h-32 resize-y" name="message" placeholder="What would you like to talk about?" />
              </label>
            </div>
            {error ? <p className="mt-4 text-sm text-rose-300">{error}</p> : null}
            {status ? <p className="mt-4 text-sm text-cyan-200">{status}</p> : null}
            <button type="submit" className="btn-primary mt-6 w-full">
              Send message
            </button>
          </form>}
        </div>
      </Reveal>
    </section>
  );
}
