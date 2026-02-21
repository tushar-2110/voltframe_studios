import { StudioLogo } from './StudioLogo'

const WHATSAPP_LINK = import.meta.env.VITE_WHATSAPP_LINK || 'https://wa.me/1234567890'
const INSTAGRAM_LINK = import.meta.env.VITE_INSTAGRAM_LINK || 'https://instagram.com/yourstudiohandle'

const highlights = [
  'Cinematic brand films',
  'Social-first reels that convert',
  'Ultra-fast turnaround workflows',
]

const stats = [
  { value: '340+', label: 'Projects Edited' },
  { value: '72h', label: 'Typical Delivery' },
  { value: '98%', label: 'Client Retention' },
]

export default function App() {
  return (
    <main className="text-white">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 pb-12 pt-6 sm:px-8">
        <header className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur">
          <div className="flex items-center gap-3">
            <StudioLogo className="h-11 w-11 shrink-0" />
            <div>
              <p className="font-display text-lg font-bold tracking-wide">VoltFrame Studio</p>
              <p className="text-xs text-white/65">Edit energy into every frame</p>
            </div>
          </div>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-neon/50 bg-neon/15 px-4 py-2 text-sm font-semibold text-neon transition hover:shadow-glow"
          >
            Start on WhatsApp
          </a>
        </header>

        <div className="mt-14 grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="inline-block rounded-full border border-haze/50 bg-haze/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-haze">
              Advanced Post Production
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              We craft <span className="text-neon">high-impact edits</span> that make your brand impossible to ignore.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              VoltFrame Studio builds cinematic stories, viral short-form cuts, and polished commercial edits with strategy-first pacing.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {highlights.map((item) => (
                <span key={item} className="rounded-full border border-white/20 bg-white/5 px-3 py-2 text-sm text-white/90">
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-neon px-6 py-3 text-sm font-bold uppercase tracking-wide text-ink transition hover:opacity-90"
              >
                Book a Free Call
              </a>
              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/30 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white/10"
              >
                View Instagram
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-neon/25 blur-3xl" />
            <div className="absolute -bottom-8 -right-8 h-48 w-48 rounded-full bg-punch/25 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-2xl backdrop-blur-md">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-semibold text-white/85">Live Production Dashboard</p>
                <span className="rounded-full bg-neon/25 px-2 py-1 text-xs font-semibold text-neon">Online</span>
              </div>

              <div className="space-y-3">
                {['Brand Film / 4K Master', 'Podcast Highlights Batch', 'IG Reel Campaign x12'].map((project) => (
                  <div key={project} className="rounded-xl border border-white/10 bg-black/25 p-3">
                    <p className="text-sm font-semibold">{project}</p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-neon to-haze" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/15 bg-white/5 p-5 text-center">
              <p className="font-display text-3xl font-bold text-neon">{stat.value}</p>
              <p className="mt-1 text-sm text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
