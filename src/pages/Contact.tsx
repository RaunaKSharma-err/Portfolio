import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, Copy, Download, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send, Globe } from 'lucide-react';
import { SEO } from '@/components/layout/SEO';
import { Reveal } from '@/components/ui/Reveal';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { profile } from '@/data/profile';

const formSchema = z.object({
  name: z.string().min(2, 'Please enter your name (at least 2 characters).'),
  email: z.string().email('Please enter a valid email address.'),
  subject: z.string().min(3, 'Please add a subject (at least 3 characters).'),
  message: z.string().min(10, 'Your message should be at least 10 characters.'),
});

type FormValues = z.infer<typeof formSchema>;

const inputClasses =
  'focus-ring w-full rounded border border-border bg-surface-2 px-4 py-3 text-sm placeholder:text-muted/70';

function ContactField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-error">
          {error}
        </p>
      )}
    </div>
  );
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — no-op
    }
  };
  return (
    <button
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="focus-ring rounded p-1.5 text-muted transition-colors hover:text-accent"
    >
      {copied ? <Check size={15} className="text-success" /> : <Copy size={15} />}
    </button>
  );
}

export function Contact() {
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [submitState, setSubmitState] = useState<'idle' | 'loading'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(formSchema) });

  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;

  const showToast = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const fallbackMailto = (data: FormValues) => {
    const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(data.subject)}&body=${body}`;
  };

  const onSubmit = async (data: FormValues) => {
    setSubmitState('loading');
    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...data, _honeypot: '' }),
        });
        if (!res.ok) throw new Error('Send failed');
        showToast('success', "Message sent! I'll get back to you soon.");
        reset();
      } else {
        fallbackMailto(data);
        showToast('success', 'Opening your email client with the message pre-filled.');
      }
    } catch {
      showToast('error', 'Something went wrong. Please email me directly instead.');
    } finally {
      setSubmitState('idle');
    }
  };

  const contactCards = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: 'Location', value: profile.location },
    { icon: Globe, label: 'Portfolio', value: profile.website, href: `https://${profile.website}` },
  ];

  return (
    <>
      <SEO
        title="Contact"
        description={`Get in touch with ${profile.name} — ${profile.pitch}`}
        path="/contact"
      />

      <section className="container-site py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left column */}
          <Reveal>
            <Badge variant="success" className="mb-5">
              {profile.availability}
            </Badge>
            <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
              Let's build something great
            </h1>
            <p className="mt-4 max-w-md text-muted leading-relaxed">
              Have a project in mind, a role to fill, or just want to talk shop about React, RAG
              pipelines or Nepal's tech scene? My inbox is always open.
            </p>

            <div className="mt-8 space-y-3">
              {contactCards.map((c) => {
                const Icon = c.icon;
                const inner = (
                  <>
                    <div className="rounded border border-accent/30 bg-accent-soft p-2.5 text-accent">
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-xs uppercase tracking-wider text-muted">
                        {c.label}
                      </p>
                      <p className="truncate text-sm">{c.value}</p>
                    </div>
                    {c.href && <CopyButton text={c.value} label={c.label} />}
                  </>
                );
                return c.href ? (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.label === 'Portfolio' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="focus-ring block rounded"
                  >
                    <Card className="flex items-center gap-4 p-4 glow-hover">{inner}</Card>
                  </a>
                ) : (
                  <Card key={c.label} className="flex items-center gap-4 p-4">
                    {inner}
                  </Card>
                );
              })}
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="focus-ring rounded border border-border p-3 text-muted transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
              >
                <Github size={20} />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="focus-ring rounded border border-border p-3 text-muted transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
              >
                <Linkedin size={20} />
              </a>
            </div>

            <a
              href={profile.cvUrl}
              download
              className="focus-ring mt-8 inline-flex items-center gap-2 rounded bg-accent px-6 py-3 text-sm font-semibold text-[#0A0E14] shadow-[0_0_24px_-6px_rgb(var(--c-accent)/0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
            >
              <Download size={17} />
              Download CV
            </a>
          </Reveal>

          {/* Right column: form */}
          <Reveal delay={0.15}>
            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold">Send a message</h2>
              <p className="mt-1 text-sm text-muted">
                I usually reply within a day or two.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
                {/* Honeypot — hidden from humans, catches bots */}
                <div aria-hidden="true" className="hidden">
                  <label htmlFor="honeypot">Leave this field empty</label>
                  <input id="honeypot" name="_honeypot" tabIndex={-1} autoComplete="off" />
                </div>

                <ContactField label="Name" error={errors.name?.message}>
                  <input
                    type="text"
                    className={inputClasses}
                    placeholder="Your name"
                    {...register('name')}
                  />
                </ContactField>

                <ContactField label="Email" error={errors.email?.message}>
                  <input
                    type="email"
                    className={inputClasses}
                    placeholder="you@example.com"
                    {...register('email')}
                  />
                </ContactField>

                <ContactField label="Subject" error={errors.subject?.message}>
                  <input
                    type="text"
                    className={inputClasses}
                    placeholder="What's this about?"
                    {...register('subject')}
                  />
                </ContactField>

                <ContactField label="Message" error={errors.message?.message}>
                  <textarea
                    rows={5}
                    className={`${inputClasses} resize-y`}
                    placeholder="Tell me about your project or role..."
                    {...register('message')}
                  />
                </ContactField>

                <Button type="submit" disabled={submitState === 'loading'} className="w-full">
                  {submitState === 'loading' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send message
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 rounded border px-5 py-3 text-sm shadow-xl backdrop-blur ${
            toast.type === 'success'
              ? 'border-success/50 bg-surface text-success'
              : 'border-error/50 bg-surface text-error'
          }`}
        >
          {toast.text}
        </div>
      )}
    </>
  );
}
