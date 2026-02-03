export default function Hero() {
  return (
    <section className="w-full px-6 md:px-12 py-16 md:py-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal leading-tight mb-8">
          Carrara Labs
        </h1>
        
        <div className="space-y-6 text-lg md:text-xl leading-relaxed text-carrara-dark/90">
          <p className="font-serif text-2xl md:text-3xl leading-snug">
            We believe the best way to understand the future is to build it — or at least to live in it.
          </p>
          
          <p>
            Carrara Labs is where we experiment. We test the latest AI models, evaluate new productivity tools, and build our own when nothing else fits.
          </p>
          
          <p>
            Some experiments become products. Some become internal workflows. Some just become lessons. All of them make us sharper operators.
          </p>
          
          <p>
            This isn't R&D for its own sake. Our consulting, venture building, and experiments form a feedback loop: what we learn from testing flows into how we work, then into how we advise clients. Before we recommend a tool or approach, we've usually run it ourselves — found the edges, hit the limits, figured out what's actually worth adopting.
          </p>
          
          <p>
            We think of this as <em>orchestrating intelligence</em> — finding where AI and process can give humans more leverage.
          </p>
          
          <p>
            Part of that is making sure our entire team stays current on the best tools available right now, not six months ago. We run regular sessions to pressure-test new AI products, share workflows that actually stick, and keep everyone operating at the edge.
          </p>
        </div>
        
        <div className="mt-12 pt-8 border-t border-carrara-dark/10">
          <p className="text-lg">
            <span className="font-medium">Want this for your team?</span>{" "}
            <a 
              href="mailto:nic@carrara.is?subject=AI%20Sessions%20for%20Our%20Team" 
              className="text-carrara-orange hover:underline"
            >
              Email us
            </a>{" "}
            to see how we could share and run this for your organization.
          </p>
        </div>
      </div>
    </section>
  );
}
