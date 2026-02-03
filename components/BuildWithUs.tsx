export default function BuildWithUs() {
  return (
    <section className="w-full px-6 md:px-12 py-16 md:py-24 bg-carrara-dark text-carrara-cream">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-normal mb-6">
          Build with us
        </h2>
        
        <p className="text-lg md:text-xl text-carrara-cream/80 mb-8 max-w-2xl mx-auto">
          Have a hunch that could be a product? We partner with operators and founders to test ideas fast.
        </p>
        
        <a
          href="mailto:nic@carrara.is?subject=Let's%20Build%20Together"
          className="inline-flex items-center px-6 py-3 bg-carrara-cream text-carrara-dark font-medium hover:bg-carrara-cream/90 transition-colors"
        >
          Get in touch
          <svg
            className="ml-2 w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
