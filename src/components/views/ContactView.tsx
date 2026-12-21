import { useState, type FormEvent } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Download,
  Eye,
  Check,
  Copy,
  Send,
  Linkedin,
  ArrowUpRight,
  Loader2,
} from 'lucide-react';
import {
  CONTACT_INFO,
  type PortfolioContent,
  type ViewMode,
} from '../../data/portfolioData';

interface ContactViewProps {
  content: PortfolioContent;
  effectiveMode: ViewMode;
  onOpenCvPreview: () => void;
  onDownloadCv: () => void;
  isDownloadingCv: boolean;
}

export function ContactView({
  content,
  effectiveMode,
  onOpenCvPreview,
  onDownloadCv,
  isDownloadingCv,
}: ContactViewProps) {
  const isMobile = effectiveMode === 'mobile';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [drafted, setDrafted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedEmail.includes('@') || !trimmedMsg) {
      setError(content.contact.validationError);
      return;
    }

    setError(null);
    setDrafted(true);
  };

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted iframe
    }
  };

  return (
    <div className="flex flex-col gap-12">
      <section className="flex flex-col gap-4 pt-2">
        <h1
          className={`font-display font-bold tracking-[-0.03em] text-[#F4F4F5] ${
            isMobile ? 'text-3xl' : 'text-[clamp(2.25rem,3.6vw,3rem)]'
          }`}
        >
          {content.contact.title}
        </h1>
        <p className="text-[15px] leading-[1.7] text-[#A1A1AA] max-w-2xl">
          {content.contact.subtitle}
        </p>
      </section>

      {/* Two-column layout matching reference Contact screenshot */}
      <div
        className={`grid gap-10 ${
          isMobile ? 'grid-cols-1' : 'grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)]'
        }`}
      >
        {/* Left: Message Form */}
        <section className="flex flex-col gap-5">
          <h2 className="font-display text-lg font-semibold text-[#F4F4F5]">
            {content.contact.formTitle}
          </h2>

          {drafted ? (
            <div className="p-6 rounded-2xl bg-[#141414] border border-[#0E4A31] flex flex-col gap-4">
              <div className="flex items-center gap-2.5 text-[#4BE8A1]">
                <Check className="w-5 h-5" />
                <h3 className="font-display text-base font-semibold">
                  {content.contact.successTitle}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[#A1A1AA]">
                {content.contact.successBody}
              </p>
              <div className="flex items-center gap-3 flex-wrap pt-1">
                <a
                  href={mailtoHref}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#4BE8A1] text-[#071A11] text-xs font-semibold hover:bg-[#62EEAF] transition-colors whitespace-nowrap"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{content.actions.openMailClient}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setDrafted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="px-4 py-2.5 rounded-xl border border-[#2C2C2C] text-xs text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors cursor-pointer"
                >
                  New message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <div className={`grid gap-4 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={content.contact.namePlaceholder}
                  aria-label={content.contact.namePlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-[#141414] border border-[#242424] text-sm text-[#F4F4F5] placeholder-[#6B6B73] focus:outline-none focus:border-[#4BE8A1] transition-colors"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={content.contact.emailPlaceholder}
                  aria-label={content.contact.emailPlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-[#141414] border border-[#242424] text-sm text-[#F4F4F5] placeholder-[#6B6B73] focus:outline-none focus:border-[#4BE8A1] transition-colors"
                />
              </div>

              <textarea
                rows={7}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={content.contact.messagePlaceholder}
                aria-label={content.contact.messagePlaceholder}
                className="w-full px-4 py-3.5 rounded-xl bg-[#141414] border border-[#242424] text-sm text-[#F4F4F5] placeholder-[#6B6B73] focus:outline-none focus:border-[#4BE8A1] transition-colors resize-none"
              />

              {error && (
                <p className="text-xs text-rose-400" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-[#4BE8A1] text-[#071A11] text-sm font-semibold hover:bg-[#62EEAF] transition-colors cursor-pointer"
              >
                {content.actions.sendMessage}
              </button>
            </form>
          )}
        </section>

        {/* Right: Contact Details & CV */}
        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-lg font-semibold text-[#F4F4F5]">
              {content.contact.contactInfoTitle}
            </h2>

            <div className="flex flex-col gap-3.5 text-sm text-[#A1A1AA]">
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-3 hover:text-[#4BE8A1] transition-colors min-w-0 truncate"
                >
                  <Mail className="w-4 h-4 text-[#4BE8A1] shrink-0" />
                  <span className="truncate">{CONTACT_INFO.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={content.contact.copyEmail}
                  title={copied ? content.contact.copied : content.contact.copyEmail}
                  className="p-1.5 rounded-lg border border-[#242424] text-[#8A8A93] hover:text-[#4BE8A1] hover:border-[#3A3A3A] transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#4BE8A1]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-3 hover:text-[#4BE8A1] transition-colors font-mono-tech"
              >
                <Phone className="w-4 h-4 text-[#4BE8A1] shrink-0" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="font-display text-lg font-semibold text-[#F4F4F5]">
              {content.contact.detailsTitle}
            </h2>

            <div className="flex items-start gap-3 text-sm text-[#A1A1AA] leading-relaxed">
              <MapPin className="w-4 h-4 text-[#4BE8A1] shrink-0 mt-1" />
              <span>{CONTACT_INFO.address}</span>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#141414] border border-[#2A2A2A] hover:border-[#4BE8A1] text-[#F4F4F5] hover:text-[#4BE8A1] text-xs font-medium transition-colors whitespace-nowrap"
              >
                <Linkedin className="w-3.5 h-3.5 shrink-0" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-75" />
              </a>
              <button
                type="button"
                onClick={onDownloadCv}
                disabled={isDownloadingCv}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#141414] border border-[#2A2A2A] hover:border-[#4BE8A1] text-[#F4F4F5] hover:text-[#4BE8A1] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer disabled:opacity-70"
              >
                {isDownloadingCv ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5" />
                )}
                <span>{content.contact.cvLabel}</span>
              </button>
              <button
                type="button"
                onClick={onOpenCvPreview}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-transparent border border-[#222222] hover:border-[#3A3A3A] text-[#A1A1AA] hover:text-[#F4F4F5] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{content.actions.previewCv}</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
