import { useState } from 'react';
import { Mail, ArrowRight, Home } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      onLogin();
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-xl shadow-stone-200/50 mb-6">
          <Home className="w-8 h-8 text-[#d4a373]" />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-medium tracking-tight text-stone-900 mb-4">
          Lumina
        </h1>
        <p className="text-stone-500 text-lg font-light max-w-xs mx-auto">
          Elevate your interior design workflow with modern spaces.
        </p>
      </div>

      <div className="glass-panel rounded-3xl p-8 shadow-xl shadow-stone-200/40">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-stone-600 block pl-1">
              Email Address / Client ID
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-stone-400" />
              </div>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="designer@studio.com"
                className="w-full pl-12 pr-4 py-4 bg-white/50 border border-stone-200 rounded-2xl focus:ring-2 focus:ring-[#d4a373] focus:border-transparent outline-none transition-all placeholder:text-stone-400"
                required
              />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full flex items-center justify-center gap-3 bg-stone-900 text-white py-4 px-8 rounded-2xl font-medium hover:bg-stone-800 transition-colors group"
          >
            <span>Enter Studio</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </form>

        <p className="text-center text-sm tracking-wide text-stone-400 mt-8 mt-6">
          By continuing, you agree to our Terms of Service.
        </p>
      </div>
    </div>
  );
}
