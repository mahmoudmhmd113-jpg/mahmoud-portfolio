export default function Home() {
  return (
    <main className="relative w-full overflow-x-hidden bg-slate-950 text-white">
      <header className="fixed left-0 top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-4 md:flex-row md:items-center md:justify-between">
          <a href="#" className="text-center text-lg font-bold text-white md:text-left">
            Mahmoud
          </a>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-slate-300 md:justify-end">
            <a href="#about" className="transition hover:text-cyan-300">
              About
            </a>

            <a href="#services" className="transition hover:text-cyan-300">
              Services
            </a>

            <a href="#projects" className="transition hover:text-cyan-300">
              Projects
            </a>

            <a href="#contact" className="transition hover:text-cyan-300">
              Contact
            </a>
          </div>
        </nav>
      </header>
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
        <div className="absolute -left-24 top-16 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl sm:left-20 sm:h-72 sm:w-72" />
        <div className="absolute -right-24 bottom-16 h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl sm:right-20 sm:h-72 sm:w-72" />

        <div className="relative z-10 w-full max-w-3xl px-5 py-16 text-center sm:px-6">
          <span className="mb-6 inline-block rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300">
            Available for freelance projects
          </span>

          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-300">
            Hi, I&apos;m Mahmoud
          </p>

          <h1 className="mb-4 bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-4xl font-bold leading-tight text-transparent sm:text-5xl md:text-6xl">
            Creative Video Editor & AI Content Creator
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            I create cinematic videos, motion graphics, and AI-powered content
            that helps creators and brands stand out.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#projects"
              className="rounded-full bg-blue-600 px-7 py-3 font-medium text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-1 hover:bg-blue-500"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="rounded-full border border-slate-600 px-7 py-3 font-medium text-white transition hover:-translate-y-1 hover:border-cyan-400 hover:bg-slate-800"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 backdrop-blur transition hover:-translate-y-1 hover:border-blue-500/50">
              <h3 className="text-2xl font-bold text-white">20+</h3>
              <p className="mt-1 text-sm text-slate-400">
                Projects Completed
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-500/50">
              <h3 className="text-2xl font-bold text-white">New</h3>
              <p className="mt-1 text-sm text-slate-400">
                Learning & Building
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 backdrop-blur transition hover:-translate-y-1 hover:border-purple-500/50">
              <h3 className="text-2xl font-bold text-white">AI</h3>
              <p className="mt-1 text-sm text-slate-400">Powered Workflow</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 border-t border-slate-800 px-5 py-24 sm:px-6">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-300">
              About Me
            </p>

            <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
              I turn ideas into clear, engaging visual stories.
            </h2>

            <p className="text-base leading-8 text-slate-300 sm:text-lg">
              I am building my creative portfolio step by step, combining video
              editing, motion graphics, and AI-assisted workflows to create content
              that feels modern, clear, and memorable.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:-translate-y-1 hover:border-blue-500/50">
              <h3 className="mb-2 font-semibold text-white">Creative Editing</h3>
              <p className="text-sm leading-6 text-slate-400">
                Clean cuts, pacing, storytelling, and visual rhythm.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:-translate-y-1 hover:border-cyan-500/50">
              <h3 className="mb-2 font-semibold text-white">AI Workflow</h3>
              <p className="text-sm leading-6 text-slate-400">
                Using AI tools to improve ideas, speed, and production quality.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:-translate-y-1 hover:border-purple-500/50">
              <h3 className="mb-2 font-semibold text-white">Learning Mindset</h3>
              <p className="text-sm leading-6 text-slate-400">
                Building skills through real projects, practice, and iteration.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="services" className="scroll-mt-24 border-t border-slate-800 px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-3xl">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-300">
              Services
            </p>

            <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
              Creative services built for modern content.
            </h2>

            <p className="text-base leading-8 text-slate-300 sm:text-lg">
              I help creators and brands produce clean, engaging, and visually
              polished content using editing, motion design, and AI-assisted
              creative workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-7 transition hover:-translate-y-1 hover:border-blue-500/50">
              <p className="mb-4 text-3xl">🎬</p>
              <h3 className="mb-3 text-xl font-semibold text-white">
                Video Editing
              </h3>
              <p className="text-sm leading-7 text-slate-400">
                Professional cuts, pacing, transitions, sound alignment, and
                storytelling structure for social media, YouTube, and brand
                videos.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-7 transition hover:-translate-y-1 hover:border-cyan-500/50">
              <p className="mb-4 text-3xl">✨</p>
              <h3 className="mb-3 text-xl font-semibold text-white">
                Motion Graphics
              </h3>
              <p className="text-sm leading-7 text-slate-400">
                Animated titles, lower thirds, visual accents, and motion
                elements that make videos feel more dynamic and premium.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-7 transition hover:-translate-y-1 hover:border-purple-500/50">
              <p className="mb-4 text-3xl">🤖</p>
              <h3 className="mb-3 text-xl font-semibold text-white">
                AI Content Creation
              </h3>
              <p className="text-sm leading-7 text-slate-400">
                Using AI tools to improve ideas, scripts, visuals, prompts,
                production planning, and creative direction.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-7 transition hover:-translate-y-1 hover:border-emerald-500/50">
              <p className="mb-4 text-3xl">📺</p>
              <h3 className="mb-3 text-xl font-semibold text-white">
                YouTube Production
              </h3>
              <p className="text-sm leading-7 text-slate-400">
                Structuring videos, improving hooks, organizing episodes, and
                creating content that keeps viewers watching.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="projects" className="scroll-mt-24 border-t border-slate-800 px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-3xl">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-300">
              Selected Work
            </p>

            <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
              Projects that show my creative direction.
            </h2>

            <p className="text-base leading-8 text-slate-300 sm:text-lg">
              A selection of creative projects focused on storytelling, editing,
              visual structure, and AI-powered production workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/50 transition hover:-translate-y-1 hover:border-blue-500/50">
              <video
                controls
                preload="metadata"
                className="h-48 w-full bg-black object-cover"
              >
                <source src="/videos/cinematic-promo1.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="p-6">
                <p className="mb-2 text-sm text-cyan-300">Video Editing</p>

                <h3 className="mb-3 text-xl font-semibold text-white">
                  Cinematic Promo Edit
                </h3>

                <p className="mb-5 text-sm leading-7 text-slate-400">
                  A polished promotional video concept focused on pacing,
                  transitions, and clean visual storytelling.
                </p>

                <a
                  href="/videos/cinematic-promo1.mp4"
                  download
                  className="text-sm font-medium text-cyan-300 hover:text-cyan-200"
                >
                  Download Video →
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/50 transition hover:-translate-y-1 hover:border-purple-500/50">
              <video
                controls
                preload="metadata"
                className="h-48 w-full bg-black object-cover"
              >
                <source src="/videos/motion-graphics-demo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="p-6">
                <p className="mb-2 text-sm text-purple-300">
                  Motion Graphics
                </p>

                <h3 className="mb-3 text-xl font-semibold text-white">
                  Animated Title Package
                </h3>

                <p className="mb-5 text-sm leading-7 text-slate-400">
                  A motion graphics package with animated titles, lower thirds,
                  and modern visual accents.
                </p>

                <a
                  href="/videos/motion-graphics-demo.mp4"
                  download
                  className="text-sm font-medium text-purple-300 hover:text-purple-200"
                >
                  Download Motion Demo →
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/50 transition hover:-translate-y-1 hover:border-emerald-500/50">
              <video
                controls
                preload="metadata"
                className="h-48 w-full bg-black object-cover"
              >
                <source src="/videos/ai-content-demo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="p-6">
                <p className="mb-2 text-sm text-emerald-300">AI Workflow</p>

                <h3 className="mb-3 text-xl font-semibold text-white">
                  AI Content Production System
                </h3>

                <p className="mb-5 text-sm leading-7 text-slate-400">
                  A structured AI-assisted workflow for generating ideas,
                  scripts, visuals, and production plans.
                </p>

                <a
                  href="/videos/ai-content-demo.mp4"
                  download
                  className="text-sm font-medium text-emerald-300 hover:text-emerald-200"
                >
                  Download AI Demo →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="contact" className="scroll-mt-24 border-t border-slate-800 px-5 py-24 sm:px-6">
        <div className="mx-auto max-w-5xl rounded-3xl border border-slate-800 bg-slate-900/50 p-8 text-center sm:p-12">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-300">
            Contact
          </p>

          <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
            Let&apos;s build something creative together.
          </h2>

          <p className="mx-auto mb-10 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            If you need video editing, motion graphics, YouTube production, or
            AI-assisted creative content, I am ready to help you shape the idea
            into a polished final result.
          </p>

          <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <p className="mb-2 text-2xl">📧</p>
              <h3 className="mb-1 font-semibold text-white">Email</h3>
              <a
                href="mailto:mahmoudmhmd113@gmail.com"
                className="text-sm text-slate-400 transition hover:text-cyan-300"
              >
                mahmoudmhmd113@gmail.com
              </a>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <p className="mb-2 text-2xl">💬</p>
              <h3 className="mb-1 font-semibold text-white">WhatsApp</h3>
              <a
                href="https://wa.me/201028406603"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-400 transition hover:text-cyan-300"
              >
                +20 1028406603
              </a>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <p className="mb-2 text-2xl">📍</p>
              <h3 className="mb-1 font-semibold text-white">Location</h3>
              <p className="text-sm text-slate-400">
                Egypt
              </p>
            </div>
          </div>

          <a
            href="mailto:mahmoudmhmd113@gmail.com"
            className="inline-block rounded-full bg-cyan-500 px-8 py-3 font-medium text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:-translate-y-1 hover:bg-cyan-400"
          >
            Start a Project
          </a>
        </div>
      </section>
      <footer className="border-t border-slate-800 px-5 py-8 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-semibold text-white">Mahmoud Saleh</p>
            <p className="text-sm text-slate-400">
              Creative Video Editor & AI Content Creator
            </p>
          </div>

          <p className="text-sm text-slate-500">
            © 2026 Mahmoud Saleh. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}