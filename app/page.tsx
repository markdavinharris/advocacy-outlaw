export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Logo/Title */}
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-bold text-outlaw-red tracking-tight">
            ADVOCACY<br/>OUTLAW
          </h1>
          <p className="text-xl md:text-2xl text-outlaw-tan font-light">
            Insider takes. Tactical advice. Behind-the-scenes stories.
          </p>
        </div>

        {/* Description */}
        <div className="max-w-2xl mx-auto space-y-4 text-gray-300">
          <p className="text-lg">
            For advocacy professionals who want the real story — not the sanitized press release.
          </p>
          <p className="text-lg">
            Lobbying tactics. Campaign strategies. DC insider knowledge. No BS.
          </p>
        </div>

        {/* CTA */}
        <div className="space-y-6 pt-8">
          <a
            href="https://twitter.com/AdvocacyOutlaw"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-outlaw-red hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors"
          >
            Follow on X/Twitter →
          </a>
          
          <div className="flex items-center justify-center gap-8 text-sm text-gray-400">
            <span>Daily threads</span>
            <span className="text-outlaw-tan">•</span>
            <span>Industry analysis</span>
            <span className="text-outlaw-tan">•</span>
            <span>Tactical insights</span>
          </div>
        </div>

        {/* Newsletter signup (placeholder) */}
        <div className="pt-12 max-w-md mx-auto">
          <p className="text-sm text-gray-500 mb-3">
            Newsletter launching soon
          </p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded bg-gray-800 border border-gray-700 focus:border-outlaw-red focus:outline-none text-white placeholder-gray-500"
              disabled
            />
            <button
              type="submit"
              disabled
              className="px-6 py-3 bg-gray-800 text-gray-500 rounded font-medium cursor-not-allowed"
            >
              Join Waitlist
            </button>
          </form>
        </div>

        {/* Footer */}
        <footer className="pt-16 text-sm text-gray-600">
          <p>© 2026 Advocacy Outlaw. Built for the pros who move the needle.</p>
        </footer>
      </div>
    </main>
  )
}
