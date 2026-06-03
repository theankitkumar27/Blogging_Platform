const team = [
  { name: "Anika Reyes", role: "Founder & Editor-in-Chief", initial: "A" },
  { name: "Leo Strauss", role: "Head of Design", initial: "L" },
  { name: "Sofia Park", role: "Senior Writer", initial: "S" },
  { name: "Dr. Ira Bloom", role: "Science Editor", initial: "I" },
];

const stats = [
  { label: "Active writers", value: "12,400+" },
  { label: "Articles published", value: "48,000+" },
  { label: "Monthly readers", value: "2.1M" },
  { label: "Countries reached", value: "130+" },
];

export default function Abouts() {
  return (
    <main className="bg-[#0f0e0e] min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">

        {/* Hero */}
        <div className="max-w-3xl mb-20">
          <div className="inline-block bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest">
            Our Story
          </div>
          <h1 className="text-5xl sm:text-6xl font-black leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            Writing that{" "}
            <span className="text-amber-400 italic">outlasts</span>{" "}
            the scroll.
          </h1>
          <p className="text-zinc-400 text-xl leading-relaxed">
            Inkwell was founded in 2022 on a simple belief: the internet needs more depth and less noise. We built a home for writers who care about ideas more than metrics.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {stats.map((stat) => (
            <div key={stat.label}
              className="bg-[#141212] border border-[#1e1c1c] rounded-2xl p-6 text-center">
              <div className="text-3xl sm:text-4xl font-black text-amber-400 mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                {stat.value}
              </div>
              <div className="text-zinc-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Mission */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black mb-5"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Why we built Inkwell
            </h2>
            <div className="space-y-4 text-zinc-400 leading-relaxed">
              <p>
                Social media rewards speed and controversy. We reward clarity and craft. Inkwell is a publishing platform built for people who believe a well-argued 2,000-word essay is worth more than a hundred hot takes.
              </p>
              <p>
                We've designed every detail — from our editor to our reader experience — to make the act of writing and reading feel unhurried. No infinite scroll. No engagement-bait. No algorithmic suppression.
              </p>
              <p>
                Our writers keep 100% of their voice. Our readers read without distraction. That's the whole deal.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "✍️", title: "Independent voices", desc: "No editorial agenda. Every writer owns their perspective." },
              { icon: "🚫", title: "No ads, ever", desc: "We're funded by readers who believe good writing is worth paying for." },
              { icon: "🌍", title: "Global community", desc: "Writers and readers from over 130 countries." },
              { icon: "♾️", title: "Always accessible", desc: "Free to read. Simple to write. No paywalls on discovery." },
            ].map((item) => (
              <div key={item.title}
                className="bg-[#141212] border border-[#1e1c1c] rounded-2xl p-5 hover:border-amber-500/20 transition-colors">
                <div className="text-2xl mb-3">{item.icon}</div>
                <h4 className="font-bold text-sm text-zinc-200 mb-1">{item.title}</h4>
                <p className="text-zinc-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <h2 className="text-3xl font-black mb-8"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            The team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((member) => (
              <div key={member.name}
                className="bg-[#141212] border border-[#1e1c1c] rounded-2xl p-6 text-center hover:border-amber-500/20 transition-colors">
                <div className="w-16 h-16 rounded-full bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-amber-400 text-2xl font-black mx-auto mb-4">
                  {member.initial}
                </div>
                <h3 className="text-zinc-100 font-bold text-sm mb-1">{member.name}</h3>
                <p className="text-zinc-500 text-xs">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-br from-[#1a1710] to-[#151210] border border-amber-500/20 rounded-2xl p-10 sm:p-14 text-center">
          <h3 className="text-3xl sm:text-4xl font-black mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            Ready to write something real?
          </h3>
          <p className="text-zinc-400 mb-7 max-w-lg mx-auto">
            Join Inkwell and publish your first article today. We'll handle the platform — you focus on the words.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button className="px-8 py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-full transition-colors text-sm">
              Create Free Account
            </button>
            <button className="px-8 py-3 bg-[#1c1a1a] hover:bg-[#242222] text-white border border-[#2e2c2c] font-semibold rounded-full transition-colors text-sm">
              Read the Manifesto
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}