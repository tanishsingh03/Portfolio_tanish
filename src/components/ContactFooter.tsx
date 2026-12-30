import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Moon, Send, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactFooterProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function ContactFooter({ theme, onToggleTheme }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`);
    const mailBody = encodeURIComponent(
      `${name.trim() ? `Hi Tanish,\n\nMy name is ${name.trim()}.\n\n` : 'Hi Tanish,\n\n'}${message.trim()}`
    );
    const link = document.createElement('a');
    link.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    link.click();
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4000);
  };

  return (
    <footer
      id="contact"
      className="border-t border-[#E4E4E0] dark:border-[#242426] bg-[#F3F3EF] dark:bg-[#0F0F11]"
    >
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-[#141413] dark:text-[#F4F4F1] max-w-lg">
                Let’s build something reliable together.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.65] text-[#52524E] dark:text-[#A1A1AA] max-w-[48ch]">
                Open to backend engineering internships, software development roles, and interesting
                systems collaborations.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{PROFILE.email}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#141413] dark:text-[#F4F4F1] border border-[#D4D4CE] dark:border-[#2E2E32] hover:bg-[#E8E8E3] dark:hover:bg-[#1A1A1E] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <p className="mt-5 text-sm text-[#5A5A55] dark:text-[#9CA3AF] flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <a
                  href={PROFILE.phoneHref}
                  className="font-mono hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors"
                >
                  {PROFILE.phone}
                </a>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.location}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl p-6 md:p-8 bg-white dark:bg-[#131316] border border-[#E4E4E0] dark:border-[#242426] space-y-4"
            >
              <h3 className="font-display text-lg font-semibold text-[#141413] dark:text-[#F4F4F1]">
                Draft a message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#52524E] dark:text-[#A1A1AA] mb-1.5">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F8F8F6] dark:bg-[#0B0B0C] border border-[#E0E0DA] dark:border-[#27272A] text-[#141413] dark:text-[#F4F4F1] placeholder:text-[#8A8A84] dark:placeholder:text-[#52525B] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-[#52524E] dark:text-[#A1A1AA] mb-1.5">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Backend role / Project"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F8F8F6] dark:bg-[#0B0B0C] border border-[#E0E0DA] dark:border-[#27272A] text-[#141413] dark:text-[#F4F4F1] placeholder:text-[#8A8A84] dark:placeholder:text-[#52525B] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#52524E] dark:text-[#A1A1AA] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a quick note about what you are building or hiring for."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F8F8F6] dark:bg-[#0B0B0C] border border-[#E0E0DA] dark:border-[#27272A] text-[#141413] dark:text-[#F4F4F1] placeholder:text-[#8A8A84] dark:placeholder:text-[#52525B] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#141413] hover:bg-[#2A2A28] dark:bg-[#F4F4F1] dark:text-[#141413] dark:hover:bg-[#E4E4E0] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <Send className="w-4 h-4" />
                  <span>Open in Email App</span>
                </button>

                {sentNotice && (
                  <span className="text-xs text-[#1D4ED8] dark:text-[#60A5FA]">
                    Email draft opened in your mail client.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#DFDFD9] dark:border-[#242426] flex flex-col sm:flex-row sm:items-center justify-between gap-5 text-sm text-[#5A5A55] dark:text-[#9CA3AF]">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#141413] dark:hover:text-[#F4F4F1] transition-colors whitespace-nowrap"
            >
              Resume
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#141413] dark:hover:text-[#F4F4F1] transition-colors whitespace-nowrap"
            >
              GitHub
            </a>
            <a
              href={PROFILE.codeforcesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#141413] dark:hover:text-[#F4F4F1] transition-colors whitespace-nowrap"
            >
              Codeforces
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#141413] dark:hover:text-[#F4F4F1] transition-colors whitespace-nowrap"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#141413] dark:hover:text-[#F4F4F1] transition-colors whitespace-nowrap"
            >
              LeetCode
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex items-center gap-1.5 text-sm text-[#52524E] dark:text-[#A1A1AA] hover:text-[#141413] dark:hover:text-[#F4F4F1] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
