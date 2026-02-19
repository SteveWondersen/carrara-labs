export default function Footer() {
  return (
    <footer className="w-full px-6 md:px-12 py-8 border-t border-carrara-dark/10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-carrara-muted">
          © 2026 Carrara
        </p>
        
        <div className="flex items-center gap-6">
          <a
            href="https://carrara.is"
            className="text-sm text-carrara-muted hover:text-carrara-dark transition-colors"
          >
            carrara.is
          </a>
          <a
            href="https://x.com/carrara"
            className="text-sm text-carrara-muted hover:text-carrara-dark transition-colors flex items-center gap-1"
          >
            X
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
          <a
            href="https://linkedin.com/company/carrara"
            className="text-sm text-carrara-muted hover:text-carrara-dark transition-colors flex items-center gap-1"
          >
            LinkedIn
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
          <a
            href="mailto:hello@carrara.is"
            className="text-sm text-carrara-muted hover:text-carrara-dark transition-colors"
          >
            hello@carrara.is
          </a>
        </div>
      </div>
    </footer>
  );
}
