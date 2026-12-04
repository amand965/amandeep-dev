import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, m, LazyMotion, domAnimation, useReducedMotion } from 'motion/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { CheckCircle2, ExternalLink, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { WhatsAppShaderStage } from './WhatsAppShaderStage';

gsap.registerPlugin(useGSAP);

const WHATSAPP_NUMBER = '919149701709';
const TOPICS = [
  'Full Stack Web App',
  'ASP.NET / SQL System',
  '3D / Interactive Portfolio',
  'Hiring / Freelance',
] as const;

const QUICK_PROMPTS = [
  "Hi Amandeep, I'd like to discuss a project.",
  'Are you available for a full-time developer role?',
  'Looking to build an interactive 3D web experience.',
];

interface WhatsAppModalProps {
  open: boolean;
  onClose: () => void;
}

export function WhatsAppModal({ open, onClose }: WhatsAppModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [dispatchedUrl, setDispatchedUrl] = useState<string | null>(null);

  const panelRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    setDispatchedUrl(null);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => nameInputRef.current?.focus(), 80);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  useGSAP(
    () => {
      if (!open || reduceMotion) return;
      gsap.from('.wa-stagger', {
        y: 16,
        opacity: 0,
        duration: 0.48,
        stagger: 0.055,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    },
    { scope: panelRef, dependencies: [open], revertOnUpdate: true },
  );

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hello Amandeep!`,
      `Name: ${name.trim()}`,
      contact.trim() ? `Contact: ${contact.trim()}` : null,
      topic.trim() ? `Topic: ${topic.trim()}` : null,
      `Message: ${message.trim()}`,
    ].filter(Boolean);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    const url = buildWhatsAppUrl();
    setDispatchedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <LazyMotion features={domAnimation}>
      <AnimatePresence>
        {open && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="wa-modal-title"
            className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6"
          >
            <m.div
              aria-hidden
              onClick={onClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
              className="absolute inset-0 bg-[#07070b]/80 backdrop-blur-md"
            />

            <m.div
              ref={panelRef}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
              }
              className="relative z-10 grid max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-[#101016] text-[#f4f4f6] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)] md:grid-cols-12 md:overflow-hidden"
            >
              {/* Left 3D Shader Graphics Showcase */}
              <div className="relative flex min-h-[210px] flex-col justify-between border-b border-white/10 md:col-span-5 md:min-h-[500px] md:border-r md:border-b-0">
                <div className="absolute inset-0">
                  <WhatsAppShaderStage />
                </div>

                <div className="relative z-10 flex items-center justify-between p-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3 py-1 font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-[0.16em] text-[#22d3ee] backdrop-blur">
                    <Sparkles className="h-3 w-3" aria-hidden />
                    Direct Line
                  </span>
                </div>

                <div className="relative z-10 p-5 sm:p-6">
                  <p className="font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-[0.18em] text-white/65">
                    Instant WhatsApp Dispatch
                  </p>
                  <h2
                    id="wa-modal-title"
                    className="mt-1.5 font-['Inter',sans-serif] text-2xl font-black tracking-tight text-white sm:text-3xl"
                  >
                    Start a Conversation
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                    Your inquiry opens directly in WhatsApp to{' '}
                    <span className="font-['IBM_Plex_Mono',monospace] font-semibold text-[#22d3ee]">
                      +91 91497 01709
                    </span>
                    .
                  </p>
                </div>
              </div>

              {/* Right Interactive Form */}
              <div className="relative flex flex-col justify-between p-5 sm:p-7 md:col-span-7">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close WhatsApp form"
                  className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition hover:border-[#ff4829] hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>

                <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                  <div className="wa-stagger grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="wa-name"
                        className="mb-1.5 block font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-[0.14em] text-white/65"
                      >
                        Your Name *
                      </label>
                      <input
                        ref={nameInputRef}
                        id="wa-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#22d3ee] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="wa-contact"
                        className="mb-1.5 block font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-[0.14em] text-white/65"
                      >
                        Email / Phone
                      </label>
                      <input
                        id="wa-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="Optional reply contact"
                        className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#a855f7] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="wa-stagger">
                    <label
                      htmlFor="wa-topic"
                      className="mb-1.5 block font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-[0.14em] text-white/65"
                    >
                      Topic
                    </label>
                    <input
                      id="wa-topic"
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder="Write any custom topic or pick a preset below"
                      className="mb-2.5 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#a855f7] focus:outline-none"
                    />
                    <div className="flex flex-wrap gap-2">
                      {TOPICS.map((item) => {
                        const active = topic === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTopic(active ? '' : item)}
                            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                              active
                                ? 'border-transparent bg-gradient-to-r from-[#0a45ff] via-[#a855f7] to-[#ff4829] text-white shadow-sm'
                                : 'border-white/15 bg-white/[0.03] text-white/75 hover:border-white/35 hover:text-white'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="wa-stagger">
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <label
                        htmlFor="wa-message"
                        className="font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-[0.14em] text-white/65"
                      >
                        Message *
                      </label>
                      <span className="text-[11px] text-white/45">Quick fill:</span>
                    </div>

                    <div className="mb-2 flex flex-wrap gap-1.5">
                      {QUICK_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => setMessage(prompt)}
                          className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-left text-[11px] text-white/65 transition hover:border-[#22d3ee]/50 hover:text-white"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>

                    <textarea
                      id="wa-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project, timeline, or role..."
                      className="w-full resize-none rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#ff4829] focus:outline-none"
                    />
                  </div>

                  {dispatchedUrl && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#10b981]/35 bg-[#10b981]/10 px-3.5 py-2.5 text-xs text-[#6ee7b7]">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />
                        WhatsApp chat prepared for +91 91497 01709
                      </span>
                      <a
                        href={dispatchedUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold underline hover:text-white"
                      >
                        Open WhatsApp <ExternalLink className="h-3 w-3" aria-hidden />
                      </a>
                    </div>
                  )}

                  <div className="wa-stagger flex flex-wrap items-center justify-between gap-3 pt-2">
                    <span className="inline-flex items-center gap-1.5 text-xs text-white/55">
                      <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" aria-hidden />
                      Opens wa.me/919149701709
                    </span>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#22d3ee] via-[#a855f7] to-[#ff4829] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#09090d] shadow-[0_0_28px_-6px_rgba(34,211,238,0.65)] transition hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden />
                      <span>Send on WhatsApp</span>
                    </button>
                  </div>
                </form>
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
