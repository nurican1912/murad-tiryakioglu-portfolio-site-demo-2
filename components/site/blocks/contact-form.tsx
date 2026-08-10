"use client";

// Tarayıcı adası: form durumu ve gönderim sonrası mesaj.
// Etiketler sunucudan hazır gelir.
import { ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";

export interface ContactFormLabels {
  name: string;
  email: string;
  subject: string;
  message: string;
  send: string;
  success: string;
}

export function ContactForm({ labels }: { labels: ContactFormLabels }) {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <ContactField label={labels.name} name="name" />
      <ContactField label={labels.email} name="email" type="email" />
      <ContactField label={labels.subject} name="subject" />
      <label className="block">
        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.11em] text-white/85">
          {labels.message}
        </span>
        <textarea
          name="message"
          required
          rows={5}
          className="w-full resize-none border-0 border-b border-white/35 bg-transparent px-0 py-3 text-white placeholder:text-white/70 focus:border-white focus:ring-0"
        />
      </label>
      <button
        type="submit"
        className="inline-flex min-h-12 items-center gap-3 bg-white px-6 py-4 text-xs font-bold uppercase tracking-[0.09em] text-rust"
      >
        {labels.send}
        <ArrowRight size={16} />
      </button>
      <AnimatePresence>
        {sent && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
            className="flex gap-3 border border-white/25 p-4 text-sm leading-6 text-white/85"
          >
            <Check size={18} className="mt-0.5 shrink-0" />
            {labels.success}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}

function ContactField({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.11em] text-white/85">
        {label}
      </span>
      <input
        name={name}
        type={type}
        required
        className="min-h-12 w-full border-0 border-b border-white/35 bg-transparent px-0 text-white focus:border-white focus:ring-0"
      />
    </label>
  );
}
