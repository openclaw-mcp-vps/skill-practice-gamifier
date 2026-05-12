export default function Home() {
  const faqs = [
    {
      q: 'What skills can I practice?',
      a: 'Typing with classic novels, coding with real open-source repos, and language reading with native articles. More skills added regularly.'
    },
    {
      q: 'How does the gamification work?',
      a: 'Earn XP for every session, maintain daily streaks, unlock achievements, and climb leaderboards against other learners.'
    },
    {
      q: 'Can I cancel anytime?',
      a: 'Yes. Cancel with one click from your dashboard. No questions asked, no hidden fees.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold tracking-widest uppercase">
          Gamified Learning
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Learn any skill by practicing with{' '}
          <span className="text-[#58a6ff]">real content</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Type classic novels, code real open-source projects, read native articles.
          Earn XP, build streaks, and actually get good — fast.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Practicing — $8/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">Cancel anytime. No credit card required to explore.</p>

        {/* Social proof pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm text-[#8b949e]">
          {['🏆 Streaks & XP', '📚 Real-world content', '🚀 Instant progress tracking', '🎯 Skill-specific drills'].map((item) => (
            <span key={item} className="px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d]">{item}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center shadow-xl">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#58a6ff] mb-2">Pro Plan</p>
          <div className="flex items-end justify-center gap-1 mb-1">
            <span className="text-5xl font-extrabold text-white">$8</span>
            <span className="text-[#8b949e] mb-2">/mo</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to master any skill</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited practice sessions',
              'All skill tracks (typing, coding, languages)',
              'XP, streaks & achievements',
              'Real-world content library',
              'Progress analytics dashboard',
              'Priority support'
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-[#30363d] bg-[#161b22] p-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#6e7681] pb-8">
        © {new Date().getFullYear()} SkillForge. All rights reserved.
      </footer>
    </main>
  )
}
