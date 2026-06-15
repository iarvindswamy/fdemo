import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  Sparkles, 
  Smartphone, 
  LayoutTemplate,
  Sofa,
  BedDouble,
  Bath,
  Briefcase
} from 'lucide-react';
import DesignGrid from './DesignGrid';
import Header from './Header';
import AbstractDecor from './AbstractDecor';

export type Category = 'All' | 'Kitchen' | 'Living' | 'Bedroom' | 'Bathroom' | 'Office';

const CATEGORIES: { label: Category; icon: React.FC<any> }[] = [
  { label: 'All', icon: LayoutTemplate },
  { label: 'Kitchen', icon: Sparkles },
  { label: 'Living', icon: Sofa },
  { label: 'Bedroom', icon: BedDouble },
  { label: 'Bathroom', icon: Bath },
  { label: 'Office', icon: Briefcase },
];

export default function Dashboard() {
  const [budget, setBudget] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [isBudgetFocused, setIsBudgetFocused] = useState(false);

  const parsedBudget = useMemo(() => {
    const val = parseInt(budget.replace(/\D/g, ''), 10);
    return isNaN(val) ? 0 : val;
  }, [budget]);

  return (
    <div className="flex-1 flex flex-col min-h-screen relative pb-32">
      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* Hero Section with 3D Abstract Decor */}
        <section className="relative h-[300px] md:h-[400px] rounded-[2rem] overflow-hidden bg-stone-100 flex items-center shadow-inner">
          <div className="absolute inset-0 z-0">
            <AbstractDecor />
          </div>
          <div className="relative z-10 p-8 md:p-12 max-w-2xl pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-5xl font-serif text-stone-900 mb-4 leading-tight">
                Design the future of living spaces.
              </h2>
              <p className="text-stone-600 font-light text-lg">
                Interactive real-time previews for premium interior concepts.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Tools & Filters Section */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            {/* Budget Input */}
            <div className="w-full md:w-auto relative group">
              <label className="text-xs font-medium uppercase tracking-wider text-stone-400 mb-2 block">
                Target Budget ($)
              </label>
              <div className={`relative flex items-center p-1 rounded-2xl bg-white border transition-colors ${isBudgetFocused ? 'border-[#d4a373] shadow-md shadow-[#d4a373]/10' : 'border-stone-200'}`}>
                <div className="pl-4 pr-2 text-stone-400">
                  <Calculator className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={budget}
                  onFocus={() => setIsBudgetFocused(true)}
                  onBlur={() => setIsBudgetFocused(false)}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g. 15000"
                  className="w-full md:w-64 py-3 bg-transparent outline-none text-xl font-medium text-stone-800 placeholder:text-stone-300"
                />
              </div>
            </div>

            {/* Category Selector */}
            <div className="w-full md:w-auto overflow-x-auto no-scrollbar pb-2">
              <div className="flex gap-3">
                {CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = activeCategory === cat.label;
                  return (
                    <button
                      key={cat.label}
                      onClick={() => setActiveCategory(cat.label)}
                      className={`flex items-center gap-2 whitespace-nowrap px-6 py-4 rounded-2xl font-medium transition-all duration-300 ${isActive ? 'bg-stone-900 text-white shadow-lg' : 'bg-white text-stone-600 hover:bg-stone-100'}`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-[#d4a373]' : ''}`} />
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Results Grid */}
          <div className="pt-4">
            <div className="flex justify-between items-end mb-6">
              <h3 className="text-2xl font-serif text-stone-900">
                {activeCategory === 'All' ? 'Curated Designs' : `${activeCategory} Concepts`}
              </h3>
              <p className="text-stone-500 text-sm">
                {parsedBudget > 0 ? `Optimized for $${parsedBudget.toLocaleString()}` : 'Showing all options'}
              </p>
            </div>
            <DesignGrid category={activeCategory} budget={parsedBudget} />
          </div>
        </section>
      </main>

      {/* Persistent CTA Banner */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 pointer-events-none">
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, type: "spring", damping: 20 }}
          className="max-w-4xl mx-auto glass-panel rounded-3xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 pointer-events-auto border border-stone-200/50 shadow-2xl"
        >
           <div className="flex items-center gap-4">
             <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4a373] to-stone-800 flex items-center justify-center shadow-lg">
               <Smartphone className="w-6 h-6 text-white" />
             </div>
             <div>
               <h4 className="font-semibold text-stone-900">Get the Full Experience</h4>
               <p className="text-sm text-stone-600 font-light">AR Previews & 3D Materials available on Mobile App.</p>
             </div>
           </div>
           
           <button className="w-full sm:w-auto px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-medium transition-colors whitespace-nowrap">
             Download App
           </button>
        </motion.div>
      </div>
    </div>
  );
}
