export default function Landing({ onGetStarted }) {
  const features = [
    {
      icon: '💡',
      title: 'Smart Recommendations',
      desc: 'Instantly get a tailored cloud stack from 20+ real providers based on your workload, team size, and SLA needs.',
    },
    {
      icon: '💰',
      title: 'Real 2025 Pricing',
      desc: 'Compare actual costs across Vercel, Render, Supabase, Cloudflare, Modal, Neon, PlanetScale, and more.',
    },
    {
      icon: '🗺️',
      title: 'Deployment Pathways',
      desc: 'Get step-by-step deployment guides with time estimates, tool recommendations, and documentation links.',
    },
    {
      icon: '⚖️',
      title: 'vs AWS Default',
      desc: 'See exactly how much you save compared to the standard AWS baseline — monthly and annually.',
    },
    {
      icon: '🏗️',
      title: 'Architecture Diagrams',
      desc: 'Visualize your full stack as a layered architecture diagram from users down to your database.',
    },
    {
      icon: '💾',
      title: 'Save & Manage Pipelines',
      desc: 'Save unlimited architecture configs, revisit them anytime, edit requirements, and compare stacks.',
    },
  ]

  const stats = [
    { value: '20+', label: 'Cloud Providers' },
    { value: '7',   label: 'Workload Types' },
    { value: '3',   label: 'Pricing Tiers' },
    { value: '100%', label: 'Free to Start' },
  ]

  const workloads = [
    { icon: '🌐', name: 'Web App' },
    { icon: '⚡', name: 'API / Backend' },
    { icon: '📄', name: 'Static Site' },
    { icon: '🔄', name: 'Data Pipeline' },
    { icon: '🤖', name: 'ML Inference' },
    { icon: '🛍️', name: 'E-commerce' },
    { icon: '📱', name: 'Mobile Backend' },
  ]

  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ── Nav ── */}
      <nav className="border-b border-blue-100 bg-white/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-blue-200">
              ✦
            </div>
            <span className="text-blue-700 font-extrabold text-lg tracking-tight">StackPilot</span>
          </div>
          <button
            onClick={onGetStarted}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-xl transition-all shadow-md shadow-blue-200 hover:shadow-blue-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            Get started free →
          </button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-60" />
          <div className="absolute top-20 right-1/4 w-72 h-72 bg-sky-100 rounded-full blur-3xl opacity-50" />
        </div>

        <div className="max-w-4xl mx-auto px-6 pt-20 pb-24 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 shadow-sm">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            AI Cloud Architecture Assistant — 2025
          </div>

          <h1 className="text-5xl sm:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight mb-6">
            Build the right cloud stack{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">
              without the guesswork
            </span>
          </h1>

          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed mb-10">
            Input your workload specs and instantly get a cost-optimized cloud architecture
            with real pricing, deployment guides, and a side-by-side AWS comparison.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onGetStarted}
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold px-8 py-4 rounded-2xl text-base transition-all shadow-xl shadow-blue-200 hover:shadow-blue-300 hover:-translate-y-1 active:translate-y-0"
            >
              Start for free →
            </button>
            <button
              onClick={onGetStarted}
              className="w-full sm:w-auto border-2 border-blue-200 hover:border-blue-400 text-blue-600 font-semibold px-8 py-4 rounded-2xl text-base transition-all hover:bg-blue-50"
            >
              Sign in to your account
            </button>
          </div>

          <p className="text-xs text-slate-400 mt-4">No credit card required · Free to start</p>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-blue-600 py-12">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {stats.map(s => (
              <div key={s.label}>
                <div className="text-4xl font-extrabold text-white">{s.value}</div>
                <div className="text-blue-200 text-sm mt-1 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Workloads ── */}
      <section className="bg-blue-50 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Supports every workload type</h2>
          <p className="text-slate-500 text-sm mb-8">From static sites to GPU-powered ML inference</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {workloads.map(w => (
              <div
                key={w.name}
                className="flex items-center gap-2 bg-white border border-blue-200 text-slate-700 font-medium text-sm px-4 py-2.5 rounded-full shadow-sm hover:border-blue-400 hover:shadow-md transition-all cursor-default"
              >
                <span className="text-base">{w.icon}</span>
                {w.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-3">
              Everything you need to architect with confidence
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              StackPilot does the research so you don't have to — real pricing, real providers, real paths to production.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => (
              <div
                key={f.title}
                className="bg-white border border-blue-100 rounded-2xl p-6 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-50 transition-all group"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:bg-blue-100 transition-colors">
                  {f.icon}
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="bg-blue-50 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-3">How it works</h2>
            <p className="text-slate-500">Three steps from zero to a production-ready architecture</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { step: '1', icon: '📋', title: 'Describe your app', desc: 'Enter your workload type, expected traffic, storage needs, team size, and SLA requirement.' },
              { step: '2', icon: '⚡', title: 'Get your stack', desc: 'StackPilot instantly generates an optimized architecture using real 2025 provider pricing.' },
              { step: '3', icon: '🚀', title: 'Deploy with confidence', desc: 'Follow the step-by-step deployment pathway with tool links and time estimates.' },
            ].map(item => (
              <div key={item.step} className="bg-white border border-blue-100 rounded-2xl p-6 text-center shadow-sm">
                <div className="w-10 h-10 bg-blue-600 text-white text-sm font-extrabold rounded-full flex items-center justify-center mx-auto mb-4 shadow-md shadow-blue-200">
                  {item.step}
                </div>
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-700 py-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">
            Ready to optimize your cloud costs?
          </h2>
          <p className="text-blue-200 text-lg mb-8">
            Create a free account and build your first cost-optimized stack in under 2 minutes.
          </p>
          <button
            onClick={onGetStarted}
            className="bg-white text-blue-700 hover:bg-blue-50 font-bold px-10 py-4 rounded-2xl text-base transition-all shadow-xl hover:-translate-y-1 active:translate-y-0"
          >
            Create free account →
          </button>
          <p className="text-blue-300 text-xs mt-4">Already have an account?{' '}
            <button onClick={onGetStarted} className="underline text-white hover:text-blue-100">
              Sign in here
            </button>
          </p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center text-white text-xs font-bold">✦</div>
            <span className="text-white font-bold text-sm">StackPilot</span>
          </div>
          <p className="text-xs text-slate-500">
            Built for FAU AI HootCamp Summer 2026 · Week 2
          </p>
          <a
            href="https://stackpilot-yash.netlify.app"
            className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
          >
            stackpilot-yash.netlify.app
          </a>
        </div>
      </footer>

    </div>
  )
}
