import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import { motion } from 'motion/react';
import defaultPrivacyMarkdown from '../../public/privacy-policy.md?raw';

interface PrivacyPolicyPageProps {
  showBackButton?: boolean;
  onNavigateToHelp: () => void;
}

export function PrivacyPolicyPage({
  showBackButton = false,
  onNavigateToHelp,
}: PrivacyPolicyPageProps) {
  const [markdown, setMarkdown] = useState<string>(defaultPrivacyMarkdown);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    fetch('./privacy-policy.md', { cache: 'no-cache' })
      .then((res) => (res.ok ? res.text() : Promise.reject()))
      .then((text) => {
        if (text && text.trim().length > 0) {
          setMarkdown(text);
        }
      })
      .catch(() => {
        // Fallback to bundled markdown if offline
      });
  }, []);

  return (
    <div className="min-h-screen bg-light-1 text-brand-dark font-sans selection:bg-brand-blue selection:text-white flex flex-col">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-brand-blue to-brand-dark shadow-md border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <div className="inline-flex items-center gap-3 text-white whitespace-nowrap shrink-0">
            {showBackButton && (
              <button
                type="button"
                onClick={() => window.history.back()}
                aria-label="Go back"
                className="w-9 h-9 rounded-full flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 active:bg-white/15 transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0 shadow-sm border border-white/20">
              <img
                src="./logo.jpg"
                alt="Shorts Blocker"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-bold text-white tracking-tight">Shorts Blocker</span>
          </div>

          <span className="text-xs sm:text-sm font-medium text-white/80 whitespace-nowrap shrink-0">
            Privacy Policy
          </span>
        </div>
      </header>

      {/* Main Legal Document Rendered from /public/privacy-policy.md */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <motion.article
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-2xl border border-light-2 p-6 sm:p-10 md:p-12 text-brand-dark/80 leading-relaxed"
        >
          <ReactMarkdown
            rehypePlugins={[rehypeRaw]}
            components={{
              h1: ({ node, ...props }) => (
                <h1
                  className="text-3xl sm:text-4xl font-display font-extrabold text-brand-dark tracking-tight mb-4"
                  {...props}
                />
              ),
              h2: ({ node, ...props }) => (
                <h2
                  className="text-lg sm:text-xl font-display font-bold text-brand-dark mt-8 mb-3 first:mt-0"
                  {...props}
                />
              ),
              h3: ({ node, ...props }) => (
                <h3
                  className="text-base sm:text-lg font-display font-bold text-brand-dark mt-6 mb-2"
                  {...props}
                />
              ),
              p: ({ node, ...props }) => (
                <p className="text-sm sm:text-base text-brand-dark/80 leading-relaxed mb-4 last:mb-0" {...props} />
              ),
              ul: ({ node, ...props }) => (
                <ul className="list-disc pl-5 space-y-2 mb-4 text-sm sm:text-base text-brand-dark/80" {...props} />
              ),
              ol: ({ node, ...props }) => (
                <ol className="list-decimal pl-5 space-y-2.5 mb-4 text-sm sm:text-base text-brand-dark/80" {...props} />
              ),
              li: ({ node, ...props }) => <li className="leading-relaxed" {...props} />,
              hr: ({ node, ...props }) => <hr className="my-8 border-light-2/70" {...props} />,
              strong: ({ node, ...props }) => <strong className="font-bold text-brand-dark" {...props} />,
              code: ({ node, ...props }) => (
                <code
                  className="bg-light-1 px-1.5 py-0.5 rounded font-mono text-xs border border-light-2 text-brand-dark"
                  {...props}
                />
              ),
              a: ({ node, href, ...props }) => {
                const isMailto = href?.startsWith('mailto:');
                return (
                  <a
                    href={href}
                    target={isMailto ? undefined : '_blank'}
                    rel={isMailto ? undefined : 'noopener noreferrer'}
                    className="text-brand-blue font-semibold hover:underline break-words"
                    {...props}
                  />
                );
              },
            }}
          >
            {markdown}
          </ReactMarkdown>
        </motion.article>
      </main>

      {/* Quiet Standalone Footer */}
      <footer className="w-full bg-gradient-to-r from-brand-blue to-brand-dark text-white py-8 px-4 sm:px-6 border-t border-white/10 mt-12">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-white/65">
          <span>&copy; {new Date().getFullYear()} Esech &middot; Hari Om Bhadana. All rights reserved.</span>
          <div className="flex items-center gap-5 text-white/80">
            <button
              onClick={onNavigateToHelp}
              className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Help Center
            </button>
            <span aria-hidden="true">&middot;</span>
            <a
              href="https://github.com/hariom2008h/Block-scroll/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Report Issue
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
