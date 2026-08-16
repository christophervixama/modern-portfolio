'use client';

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-900 text-neutral-100 p-6 flex flex-col justify-between">
      <div className="max-w-4xl mx-auto pt-20 w-full">
        {/* FIXED: Text scales smoothly using modern clamp fluid sizes or breakpoints, avoiding overflow */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter text-white mb-6 leading-none">
          Christopher Vixama
        </h1>
        
        <p className="text-lg md:text-xl text-neutral-400 max-w-md leading-relaxed mb-8">
          A minimalist creative portfolio built with absolute modern execution and flawless mobile responsiveness.
        </p>
        
        {/* Navigation / Links Section */}
        <div className="flex gap-6 mt-12">
          <a href="https://linkedin.com/in/christophervixama" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">
            Work
          </a>
          {/* FIXED: Updated link destination placeholder to be valid and changed colors for better accessibility contrast */}
          <a href="https://github.com/christophervixama" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors underline decoration-2 underline-offset-4">
            GitHub Profile
          </a>
        </div>
      </div>

      {/* Footer addition to round out the professional layout */}
      <footer className="max-w-4xl mx-auto w-full py-8 border-t border-neutral-800 text-xs text-neutral-500">
        © {new Date().getFullYear()} Christopher Vixama. All rights reserved.
      </footer>
    </main>
  );
}
