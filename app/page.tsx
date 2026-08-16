'use client';

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-900 text-neutral-100 p-6 flex flex-col justify-between">
      <div className="max-w-4xl mx-auto pt-16 w-full space-y-12">
        
        {/* Hero Section */}
        <div>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter text-white mb-4 leading-none">
            Christopher Vixama
          </h1>
          {/* MUST-FIX 1: Clarified professional title and role instantly */}
          <p className="text-xl md:text-2xl text-blue-400 font-medium tracking-tight mb-3">
            Front-End Developer
          </p>
          <p className="text-base md:text-lg text-neutral-400 max-w-xl leading-relaxed">
            Building minimalist, high-performance web applications with absolute modern execution and flawless mobile responsiveness.
          </p>
        </div>

        {/* MUST-FIX 2: Added a Featured Work section to prove technical skill depth */}
        <div className="space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
            Featured Projects
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="p-6 bg-neutral-800/50 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-colors">
              <h3 className="text-lg font-bold text-white mb-1">Secure Contact Application</h3>
              <p className="text-sm text-neutral-400 mb-4">
                A serverless Next.js web application utilizing Resend API handlers to securely process communications.
              </p>
              <span className="text-xs bg-neutral-800 text-neutral-300 px-2 py-1 rounded-md font-mono">
                Next.js / Tailwind / API
              </span>
            </div>
            
            <div className="p-6 bg-neutral-800/50 border border-neutral-800 rounded-xl hover:border-neutral-700 transition-colors opacity-70">
              <h3 className="text-lg font-bold text-white mb-1">Interactive UI Kit</h3>
              <p className="text-sm text-neutral-400 mb-4">
                A collection of responsive, accessible interface components built focused on mobile-first architecture.
              </p>
              <span className="text-xs bg-neutral-800 text-neutral-300 px-2 py-1 rounded-md font-mono">
                TypeScript / React
              </span>
            </div>
          </div>
        </div>
        
        {/* Navigation / Links Section */}
        <div className="flex gap-6 pt-4">
          <a href="https://linkedin.com/in/christophervixama" target="_blank" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">
            Work
          </a>
          {/* FIXED: Updated link destination placeholder to be valid and changed colors for better accessibility contrast */}
          <a href="https://github.com/christophervixama" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors underline decoration-2 underline-offset-4">
            GitHub Profile
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto w-full py-8 border-t border-neutral-800 text-xs text-neutral-500 mt-12">
        © {new Date().getFullYear()} Christopher Vixama. All rights reserved.
      </footer>
    </main>
  );
}
