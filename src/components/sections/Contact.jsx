import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Mail,
  Github,
  Linkedin,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData.js';
import SectionHeading from '../ui/SectionHeading.jsx';
import GlassCard from '../ui/GlassCard.jsx';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: false,
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botcheck) return;

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setStatus({ type: 'loading', text: 'Sending message...' });

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: PROFILE.web3formsKey,
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim() || 'New message from 3D Portfolio',
          message: form.message.trim(),
          from_name: 'Arya 3D Portfolio',
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus({
          type: 'success',
          text: "Message sent! Thanks for reaching out — I'll reply soon.",
        });
        setForm({ name: '', email: '', subject: '', message: '', botcheck: false });
      } else {
        setStatus({
          type: 'error',
          text: data.message || 'Unable to send right now. Please email me directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        text: 'Network error. Please try emailing me directly at aryachauhan515@gmail.com.',
      });
    }
  };

  return (
    <section id="contact" className="relative z-10 px-5 pb-28 pt-24 sm:px-8 lg:pt-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          eyebrow="Get In Touch"
          title="Let's build something"
          highlight="extraordinary."
          subtitle="Open to Full-Stack / MERN internships, entry-level roles, collaborations, and ambitious product ideas."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct Channels Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <GlassCard glowColor="cyan" className="p-6 sm:p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-electric">
                Direct Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-2 block break-all font-display text-lg font-bold text-white transition-colors hover:text-cyan-electric sm:text-xl"
              >
                {PROFILE.email}
              </a>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[#e2dff7] transition-colors hover:border-cyan-electric/50 hover:text-cyan-electric"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Email
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-electric/35 bg-cyan-electric/10 px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-cyan-electric transition-colors hover:bg-cyan-electric/20"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Open Mail
                </a>
              </div>
            </GlassCard>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel group flex items-center justify-between rounded-2xl p-5 transition-colors hover:border-cyan-electric/45"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white group-hover:text-cyan-electric">
                  <Github className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-white">GitHub</div>
                  <div className="font-mono text-xs text-[#9b95be]">
                    Aryabardhansinghchauhan · 29 repos
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#9b95be] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-electric" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel group flex items-center justify-between rounded-2xl p-5 transition-colors hover:border-violet-electric/50"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white group-hover:text-violet-electric">
                  <Linkedin className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-white">LinkedIn</div>
                  <div className="font-mono text-xs text-[#9b95be]">in/aryabchauhan</div>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#9b95be] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-electric" />
            </a>
          </motion.div>

          {/* Working Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <GlassCard glowColor="violet" tilt={false} className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={form.botcheck}
                  onChange={handleChange}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#a8a2ca]"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/15 bg-[#080314]/75 px-4 py-3 text-sm text-white placeholder:text-[#665f8e] transition-colors focus:border-cyan-electric focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#a8a2ca]"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/15 bg-[#080314]/75 px-4 py-3 text-sm text-white placeholder:text-[#665f8e] transition-colors focus:border-cyan-electric focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#a8a2ca]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Internship opportunity, collaboration, or project idea"
                    className="w-full rounded-xl border border-white/15 bg-[#080314]/75 px-4 py-3 text-sm text-white placeholder:text-[#665f8e] transition-colors focus:border-cyan-electric focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#a8a2ca]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about what you're building or the role you have in mind..."
                    className="w-full resize-y rounded-xl border border-white/15 bg-[#080314]/75 px-4 py-3 text-sm text-white placeholder:text-[#665f8e] transition-colors focus:border-cyan-electric focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status.type === 'loading'}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-electric to-violet-electric px-6 py-3.5 font-display text-sm font-bold text-[#05020d] shadow-glowCyan transition-all hover:scale-[1.02] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {status.type === 'loading' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </button>

                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#7f79a6]">
                    Powered by Web3Forms API
                  </span>
                </div>

                {status.type !== 'idle' && status.type !== 'loading' && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                      status.type === 'success'
                        ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200'
                        : 'border-rose-400/40 bg-rose-400/10 text-rose-200'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
