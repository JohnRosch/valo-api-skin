import React, { useState, useEffect } from 'react';
import SkinModal from './SkinModal';
import useSkinLoader from './useSkinLoader'; // Import our 12-item logic engine

const TIER_CONFIG = {
  "0cebb8be-46d7-c12a-3b63-19b442be46f4": { name: "Select", color: "bg-blue-500/10 text-blue-500 dark:text-blue-400 border-blue-500/20" },
  "6074e73b-4c2f-abfb-a5d8-32a76f25aa74": { name: "Deluxe", color: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20" },
  "dbe4b352-4e1e-223e-17eb-90c8a7c595d0": { name: "Premium", color: "bg-purple-500/10 text-purple-500 dark:text-purple-400 border-purple-500/20" },
  "05594edf-4652-07a1-bc11-9f9e3b4d4f55": { name: "Ultra", color: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20" },
  "e046854e-406c-37f4-66c8-88f36d2416b2": { name: "Exclusive", color: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20" }
};

export default function App() {
  const [allSkins, setAllSkins] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSkin, setSelectedSkin] = useState(null);
  const [activeChromaIdx, setActiveChromaIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const categories = ['All', 'Vandal', 'Phantom', 'Operator', 'Melee', 'Sheriff', 'Spectre', 'Odin'];

  useEffect(() => {
    fetch('/skins.json')
      .then((res) => res.json())
      .then((data) => {
        const premiumSkins = data.data.filter(
          (skin) => !skin.displayName.startsWith('Standard') && skin.displayIcon
        );
        setAllSkins(premiumSkins);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const filteredSkins = allSkins.filter((skin) => {
    const matchesSearch = skin.displayName.toLowerCase().includes(activeSearch.toLowerCase());
    if (selectedCategory === 'Melee') {
      return matchesSearch && (skin.displayName.toLowerCase().includes('melee') || skin.displayName.toLowerCase().includes('knife'));
    }
    return matchesSearch && (selectedCategory === 'All' || skin.displayName.toLowerCase().includes(selectedCategory.toLowerCase()));
  });

  // Load exactly 12 items initially through our split helper hook
  const visibleSkins = useSkinLoader(filteredSkins);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950 text-red-500 font-black tracking-widest animate-pulse">
        LOADING ARSENAL...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans antialiased transition-colors duration-300">
      
      {/* Brand Navigation Row */}
      <nav className="sticky top-0 z-40 w-full border-b border-zinc-200 dark:border-zinc-900 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 flex h-20 items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-black uppercase text-zinc-900 dark:text-white">Valo<span className="text-red-500">Skin</span></h1>
            <span className="text-[10px] tracking-widest text-zinc-400 font-mono block">Created by JtobiasDev</span>
          </div>
          <div className="flex items-center gap-4 flex-1 justify-end max-w-xl">
            <form onSubmit={(e) => { e.preventDefault(); setActiveSearch(inputValue); }} className="flex bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden w-full max-w-xs">
              <input type="text" placeholder="Search..." className="w-full px-4 py-2 text-sm bg-transparent outline-none text-zinc-900 dark:text-zinc-100" value={inputValue} onChange={(e) => { setInputValue(e.target.value); if(e.target.value === '') setActiveSearch(''); }} />
              <button type="submit" className="px-4 py-2 bg-red-600 text-white text-xs font-black uppercase">Search</button>
            </form>
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 border border-zinc-200 dark:border-zinc-800 rounded-lg text-xs font-bold">{darkMode ? '☀️ Light' : '🌙 Dark'}</button>
          </div>
        </div>
      </nav>

      {/* Categories Sub-nav Toolbar */}
      <div className="bg-white/40 dark:bg-zinc-900/40 border-b border-zinc-200 dark:border-zinc-900 sticky top-20 z-30 backdrop-blur-sm py-4">
        <div className="mx-auto max-w-7xl px-4 flex gap-2 overflow-x-auto justify-start sm:justify-center">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-4 py-2 text-xs font-black uppercase rounded border ${selectedCategory === cat ? 'bg-red-600 text-white border-red-600' : 'bg-zinc-100 dark:bg-transparent border-zinc-200 dark:border-zinc-800 text-zinc-400'}`}>{cat}</button>
          ))}
        </div>
      </div>

      {/* Main Weapon Deck Inventory Grid */}
      <main className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {visibleSkins.map((skin) => {
            const tier = TIER_CONFIG[skin.contentTierUuid] || { name: "Edition", color: "bg-zinc-200 dark:bg-zinc-800 text-zinc-500 border-zinc-300" };
            return (
              <div key={skin.uuid} onClick={() => { setSelectedSkin(skin); setActiveChromaIdx(0); }} className="group relative bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 flex flex-col justify-between shadow-sm transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:border-red-500/40 cursor-pointer">
                <div className="mb-3"><span className={`px-2 py-0.5 text-[9px] font-black uppercase rounded border ${tier.color}`}>{tier.name}</span></div>
                <div className="h-32 flex items-center justify-center mb-4 overflow-hidden"><img src={skin.displayIcon} alt={skin.displayName} className="max-h-full max-w-full object-contain transform group-hover:scale-110 transition-transform duration-500" /></div>
                <div>
                  <h3 className="font-bold text-base line-clamp-1 group-hover:text-red-500 transition-colors">{skin.displayName}</h3>
                  <div className="flex justify-between mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800 text-xs text-zinc-400"><span>{skin.chromas?.length || 1} Chromas</span><span>{skin.levels?.length > 1 ? 'Upgradable' : 'Base'}</span></div>
                </div>
              </div>
            );
          })}
        </div>
        {filteredSkins.length === 0 && <div className="text-center py-20 text-zinc-500">No weapon finishes matched your criteria.</div>}
      </main>

      <SkinModal skin={selectedSkin} onClose={() => setSelectedSkin(null)} activeChromaIdx={activeChromaIdx} setActiveChromaIdx={setActiveChromaIdx} darkMode={darkMode} />
    </div>
  );
}
