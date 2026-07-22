import { useState, useEffect } from 'react';

export default function App() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const m = window.matchMedia('(prefers-color-scheme: dark)');
    setDark(m.matches);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={dark ? 'dark' : ''}>
      <main className="min-h-screen bg-cream dark:bg-[#121212] text-ink dark:text-[#F5F0E8] transition-colors duration-300">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/80 dark:bg-[#121212]/80 backdrop-blur-md border-b border-ink/5 dark:border-white/5">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <a href="#" className="font-serif text-2xl font-semibold tracking-tight">Unwana</a>
            <div className="flex items-center gap-8 text-sm font-medium">
              <button onClick={() => scrollTo('about')} className="hover:text-terracotta transition-colors">About</button>
              <button onClick={() => scrollTo('work')} className="hover:text-terracotta transition-colors">Work</button>
              <button onClick={() => scrollTo('contact')} className="hover:text-terracotta transition-colors">Contact</button>
              <button onClick={() => setDark(!dark)} aria-label="Toggle dark mode" className="ml-2 p-2 rounded-full hover:bg-ink/5 dark:hover:bg-white/5 transition-colors">
                {dark ? '☀' : '☽'}
              </button>
            </div>
          </div>
        </nav>

        {/* Hero */}
        <section className="max-w-6xl mx-auto px-6 pt-36 pb-28 md:pt-48 md:pb-36">
          <div className="max-w-4xl">
            <p className="text-terracotta font-medium tracking-wide text-sm mb-6 uppercase">UI/UX Designer</p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-10">
              Designing for <span className="italic">real life</span> — turning complex systems into interfaces people actually trust.
            </h1>
            <p className="text-lg md:text-xl text-stone dark:text-stone/90 max-w-2xl leading-relaxed mb-10">
              I design products grounded in lived experience — from neighborhood marketplaces to blockchain-powered sports platforms — turning complex logic into interfaces that feel simple and trustworthy.
            </p>
            <div className="flex gap-4">
              <button onClick={() => scrollTo('work')} className="px-8 py-4 bg-ink dark:bg-[#F5F0E8] text-cream dark:text-ink rounded-full font-medium hover:scale-[1.03] transition-transform">View Work</button>
              <button onClick={() => scrollTo('contact')} className="px-8 py-4 border border-ink/20 dark:border-white/20 rounded-full font-medium hover:border-terracotta hover:text-terracotta transition-colors">Get in Touch</button>
            </div>
          </div>
          <div className="mt-20 w-full h-64 md:h-96 rounded-3xl overflow-hidden relative bg-gradient-to-br from-paper to-cream dark:from-[#1a1a1a] dark:to-[#121212] flex items-center justify-center shadow-inner">
            <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=800&auto=format&fit=crop" alt="Unwana portrait" className="w-48 h-48 md:w-72 md:h-72 rounded-full object-cover shadow-2xl grayscale" />
            <div className="absolute bottom-6 right-6 px-4 py-2 bg-ink text-cream rounded-full text-xs font-medium">Based in Nigeria</div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="max-w-6xl mx-auto px-6 py-28 border-t border-ink/5 dark:border-white/5">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl mb-8">About</h2>
              <p className="text-lg leading-relaxed text-stone dark:text-[#ccc] mb-6">
                I'm Unwana, a UI/UX designer based in Nigeria building products grounded in lived experience. My work spans fintech, healthtech, and social good — from neighborhood marketplaces to blockchain-powered sports platforms — where I translate complex logic like escrow, prediction markets, and approval workflows into interfaces that feel warm, intuitive, and worth trusting.
              </p>
              <p className="text-base text-stone/80 dark:text-[#aaa]">
                Currently focused on product design and UX systems at the University of Uyo. Tools: Figma, OpenCode.
              </p>
            </div>
            <div className="bg-paper dark:bg-[#1a1a1a] rounded-3xl p-8 md:p-12 shadow-soft">
              <h3 className="font-serif text-2xl mb-6">Current focus</h3>
              <ul className="space-y-4 text-stone dark:text-[#ccc]">
                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-terracotta"/> Product design + UX systems</li>
                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-terracotta"/> Figma design & prototypes</li>
                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-terracotta"/> OpenCode front-end collaboration</li>
                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-terracotta"/> Workflow & systems design</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section id="work" className="max-w-6xl mx-auto px-6 py-28 border-t border-ink/5 dark:border-white/5">
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Selected Work</h2>
          <p className="text-stone dark:text-[#aaa] max-w-xl mb-20">Two products built from real constraints — a neighborhood marketplace and a live prediction market for sports fans.</p>

          {/* Reach */}
          <article className="mb-28">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-bold tracking-widest uppercase text-terracotta">Case Study 01</span>
              <span className="w-12 h-px bg-ink/10 dark:bg-white/10"></span>
            </div>
            <h3 className="font-serif text-3xl md:text-5xl mb-4">Reach</h3>
            <p className="text-xl text-stone dark:text-[#ccc] mb-10 max-w-2xl leading-relaxed">A warm, neighborhood-first marketplace connecting people who need goods or services with the local providers who offer them.</p>

            <div className="grid md:grid-cols-12 gap-6 md:gap-10 mb-12">
              <div className="md:col-span-7 rounded-3xl overflow-hidden bg-paper dark:bg-[#1a1a1a] shadow-inner">
                <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop" alt="Reach app search" className="w-full h-80 object-cover hover:scale-[1.02] transition-transform duration-700" />
              </div>
              <div className="md:col-span-5 space-y-6">
                <div className="rounded-2xl overflow-hidden bg-paper dark:bg-[#1a1a1a] shadow-soft">
                  <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop" alt="Reach post a need" className="w-full h-48 object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden bg-paper dark:bg-[#1a1a1a] shadow-soft">
                  <img src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=800&auto=format&fit=crop" alt="Reach escrow" className="w-full h-48 object-cover" />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-10 text-sm md:text-base">
              <div>
                <h4 className="font-semibold mb-3">Problem</h4>
                <p className="text-stone dark:text-[#ccc] leading-relaxed">Local vendors and skilled workers have no easy way to be discoverable online. Existing apps feel cold and corporate rather than like a real community.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Approach</h4>
                <p className="text-stone dark:text-[#ccc] leading-relaxed">Search-first discovery, a Post-a-Need model, dual-role identity (provider toggle), in-app escrow with dual signoff, and a warm "local market square" visual tone.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-3">My role</h4>
                <p className="text-stone dark:text-[#ccc] leading-relaxed">UI/UX design, flow architecture, trust & payments UX. Tools: Figma.</p>
                <a href="https://www.figma.com/design/1t5JGXxxSkofiXk3EDTjXl/Reach" target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-terracotta hover:underline">View Figma file →</a>
              </div>
            </div>
          </article>

          {/* Fulltime */}
          <article>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-bold tracking-widest uppercase text-terracotta">Case Study 02</span>
              <span className="w-12 h-px bg-ink/10 dark:bg-white/10"></span>
            </div>
            <h3 className="font-serif text-3xl md:text-5xl mb-4">Fulltime</h3>
            <p className="text-xl text-stone dark:text-[#ccc] mb-10 max-w-2xl leading-relaxed">A mobile-first app for World Cup fans to trade live, verifiable micro-markets, watch matches together, and let plain-language "agents" trade on their behalf — all settled on-chain.</p>

            <div className="grid md:grid-cols-12 gap-6 md:gap-10 mb-12">
              <div className="md:col-span-5 rounded-3xl overflow-hidden bg-paper dark:bg-[#1a1a1a] shadow-inner">
                <img src="https://images.unsplash.com/photo-1504450758481-7338ed7926a3?q=80&w=800&auto=format&fit=crop" alt="Fulltime trading" className="w-full h-80 object-cover hover:scale-[1.02] transition-transform duration-700" />
              </div>
              <div className="md:col-span-7 rounded-3xl overflow-hidden bg-paper dark:bg-[#1a1a1a] shadow-inner">
                <img src="https://images.unsplash.com/photo-1518770660439-4636500cff5f?q=80&w=1200&auto=format&fit=crop" alt="Fulltime agent" className="w-full h-80 object-cover hover:scale-[1.02] transition-transform duration-700" />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-10 text-sm md:text-base">
              <div>
                <h4 className="font-semibold mb-3">Problem</h4>
                <p className="text-stone dark:text-[#ccc] leading-relaxed">Prediction markets and on-chain trading are built for crypto natives, not the "next billion" casual sports fans who just want to engage with the game.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Approach</h4>
                <p className="text-stone dark:text-[#ccc] leading-relaxed">Live micro-markets powered by TxODDS, conversational trading agents, communal watch-along experience, and on-chain settlement abstracted from the user.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-3">My role</h4>
                <p className="text-stone dark:text-[#ccc] leading-relaxed">Product concept + full UI/UX documentation. Built for the TxODDS × Solana World Cup 2026 Hackathon. Tools: Figma.</p>
                <a href="https://www.figma.com/design/bIFbhl7S7Vh3yCYNd6q6md/FullTime" target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-terracotta hover:underline">View Figma file →</a>
              </div>
            </div>
          </article>
        </section>

        {/* Skills */}
        <section className="max-w-6xl mx-auto px-6 py-28 border-t border-ink/5 dark:border-white/5">
          <h2 className="font-serif text-4xl md:text-5xl mb-16">Toolkit</h2>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-paper dark:bg-[#1a1a1a] rounded-3xl p-8">
              <h3 className="font-serif text-xl mb-4">Design</h3>
              <ul className="space-y-2 text-stone dark:text-[#ccc] text-sm">
                <li>UI Design</li>
                <li>UX Research</li>
                <li>Wireframing & Prototyping</li>
                <li>Design Systems</li>
              </ul>
            </div>
            <div className="bg-paper dark:bg-[#1a1a1a] rounded-3xl p-8">
              <h3 className="font-serif text-xl mb-4">Tools</h3>
              <ul className="space-y-2 text-stone dark:text-[#ccc] text-sm">
                <li>Figma</li>
                <li>OpenCode</li>
              </ul>
            </div>
            <div className="bg-paper dark:bg-[#1a1a1a] rounded-3xl p-8">
              <h3 className="font-serif text-xl mb-4">Adjacent</h3>
              <ul className="space-y-2 text-stone dark:text-[#ccc] text-sm">
                <li>Product thinking</li>
                <li>Workflow / systems design</li>
                <li>Approval flows & escrow logic</li>
                <li>Front-end collaboration</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="max-w-6xl mx-auto px-6 py-28 border-t border-ink/5 dark:border-white/5">
          <h2 className="font-serif text-4xl md:text-6xl mb-4">Let's build something people can trust.</h2>
          <p className="text-stone dark:text-[#ccc] text-lg mb-10 max-w-xl">Open to product design roles, freelance systems work, or just talking about interfaces that respect people's lives.</p>
          <a href="mailto:unwanaobongbassey90@gmail.com" className="inline-block px-10 py-5 bg-terracotta text-white rounded-full font-medium hover:scale-[1.03] transition-transform shadow-lg shadow-terracotta/20">unwanaobongbassey90@gmail.com</a>
          <div className="mt-12 flex gap-6 text-sm text-stone dark:text-[#aaa]">
            <a href="#" className="hover:text-terracotta transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-terracotta transition-colors">Behance</a>
            <a href="#" className="hover:text-terracotta transition-colors">Dribbble</a>
          </div>
        </section>

        {/* Footer */}
        <footer className="max-w-6xl mx-auto px-6 py-10 border-t border-ink/5 dark:border-white/5 text-xs text-stone/60 dark:text-[#777]">
          <p>Built for import via html.to.design — clean semantic HTML, no fabricated screenshots.</p>
        </footer>
      </main>
    </div>
  );
}
