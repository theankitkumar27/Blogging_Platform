import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0909] border-t border-[#1e1c1c] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <span className="text-black font-black text-sm">I</span>
              </div>
              <span className="text-white font-bold text-lg"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                Inkwell
              </span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed">
              A space for thoughtful writing. Publish your ideas, discover new perspectives, and connect with curious minds.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-zinc-300 font-semibold text-sm mb-4 uppercase tracking-widest">
              Navigate
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", path: "/" },
                { label: "Blogs", path: "/blogs" },
                { label: "About", path: "/abouts" },
                { label: "Login", path: "/login" },
              ].map((l) => (
                <li key={l.path}>
                  <Link to={l.path}
                    className="text-zinc-500 hover:text-amber-400 text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Topics */}
          <div>
            <h4 className="text-zinc-300 font-semibold text-sm mb-4 uppercase tracking-widest">
              Topics
            </h4>
            <ul className="space-y-3">
              {["Technology", "Design", "Culture", "Science", "Travel", "Philosophy"].map((t) => (
                <li key={t}>
                  <span className="text-zinc-500 hover:text-amber-400 text-sm transition-colors cursor-pointer">
                    {t}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-zinc-300 font-semibold text-sm mb-4 uppercase tracking-widest">
              Stay in the loop
            </h4>
            <p className="text-zinc-500 text-sm mb-4">
              Get the best articles delivered to your inbox every week.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-[#1c1a1a] text-zinc-200 placeholder-zinc-600 px-3 py-2 rounded-lg text-sm border border-[#2e2c2c] focus:outline-none focus:border-amber-500 transition-colors min-w-0"
              />
              <button className="px-3 py-2 bg-amber-500 hover:bg-amber-400 text-black text-sm font-semibold rounded-lg transition-colors flex-shrink-0">
                →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1e1c1c] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-xs text-center sm:text-left">
            © {year} Inkwell. All rights reserved. Unauthorized reproduction or distribution is prohibited.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Use", "Cookie Policy"].map((item) => (
              <span key={item}
                className="text-zinc-600 hover:text-zinc-400 text-xs cursor-pointer transition-colors">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}