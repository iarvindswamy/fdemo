import { Home, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b-0 border-stone-200/50 supports-backdrop-blur:bg-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-stone-900 flex items-center justify-center">
            <Home className="w-5 h-5 text-[#fdfbf7]" />
          </div>
          <span className="font-serif text-2xl font-semibold tracking-tight text-stone-900">
            Lumina
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end mr-2">
            <span className="text-sm font-medium text-stone-900">Designer Workspace</span>
            <span className="text-xs text-stone-500">Pro Plan</span>
          </div>
          <button className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center overflow-hidden hover:opacity-80 transition-opacity">
            <User className="w-5 h-5 text-stone-600" />
          </button>
        </div>
      </div>
    </header>
  );
}
