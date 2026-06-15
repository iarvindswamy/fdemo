import { motion } from 'motion/react';
import type { Category } from './Dashboard';

interface DesignItem {
  id: string;
  category: string;
  imageUrl: string;
  title: string;
  creator: string;
  tier: 'economy' | 'standard' | 'luxury';
  cost: number;
}

const DESIGNS: DesignItem[] = [
  { id: '1', category: 'Kitchen', imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop', title: 'Minimalist Wood Kitchen', creator: 'Studio A', tier: 'standard', cost: 12000 },
  { id: '2', category: 'Kitchen', imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop', title: 'Opulent Marble Isle', creator: 'Aura Design', tier: 'luxury', cost: 35000 },
  { id: '3', category: 'Living', imageUrl: 'https://images.unsplash.com/photo-1583847268964-b28cb8f50bf1?q=80&w=800&auto=format&fit=crop', title: 'Japandi Lounge', creator: 'Zenith', tier: 'standard', cost: 8500 },
  { id: '4', category: 'Living', imageUrl: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop', title: 'Industrial Loft Space', creator: 'Raw Est.', tier: 'economy', cost: 4000 },
  { id: '5', category: 'Living', imageUrl: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=800&auto=format&fit=crop', title: 'Modern Estate Hall', creator: 'Lumina Premium', tier: 'luxury', cost: 28000 },
  { id: '6', category: 'Bedroom', imageUrl: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=800&auto=format&fit=crop', title: 'Cozy Neutral Retreat', creator: 'Sleep Co.', tier: 'economy', cost: 2500 },
  { id: '7', category: 'Bedroom', imageUrl: 'https://images.unsplash.com/photo-1522771731478-44eb10e5c776?q=80&w=800&auto=format&fit=crop', title: 'Boutique Hotel Master', creator: 'Vanguard', tier: 'luxury', cost: 18000 },
  { id: '8', category: 'Bathroom', imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop', title: 'Spa-Inspired Wet Room', creator: 'Aqua', tier: 'standard', cost: 9000 },
  { id: '9', category: 'Office', imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop', title: 'Executive Studio', creator: 'WorkFlow', tier: 'standard', cost: 6500 },
];

export default function DesignGrid({ category, budget }: { category: Category, budget: number }) {
  // Filter logic
  const filtered = DESIGNS.filter(item => {
    // Category match
    if (category !== 'All' && item.category !== category) return false;
    
    // Budget logic (if budget is set, recommend items under or around budget)
    if (budget > 0) {
      if (item.cost > budget * 1.3) return false; // Hide items way over budget
    }
    
    return true;
  });

  if (filtered.length === 0) {
    return (
      <div className="py-20 text-center flex flex-col items-center">
        <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-4">
           🤦‍♂️
        </div>
        <h4 className="text-xl font-medium text-stone-900 mb-2">No concepts found</h4>
        <p className="text-stone-500">Try adjusting your budget or category to see more designs.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filtered.map((item, i) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05, duration: 0.4 }}
          whileHover={{ y: -5 }}
          className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-xl transition-all duration-300"
        >
          <div className="aspect-[4/3] bg-stone-200 relative overflow-hidden">
            <img 
              src={item.imageUrl} 
              alt={item.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Tag */}
            <div className="absolute top-4 right-4 text-xs font-semibold uppercase tracking-wider bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-stone-900 shadow-sm">
              ${item.cost.toLocaleString()}
            </div>
            {/* Hover overlay for 'Try in AR' hint */}
            <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button className="bg-white/90 backdrop-blur text-stone-900 font-medium px-6 py-2.5 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                View Details
              </button>
            </div>
          </div>
          <div className="p-5">
            <span className="text-[#d4a373] text-xs font-bold uppercase tracking-wider mb-1 block">
              {item.category} • {item.tier}
            </span>
            <h4 className="text-lg font-serif font-medium text-stone-900 mb-1">{item.title}</h4>
            <p className="text-sm text-stone-500">by {item.creator}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
