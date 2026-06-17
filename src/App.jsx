import React, { useState, useEffect } from 'react';
import SkinModal from './SkinModal';

const TIER_CONFIG = {
  "0cebb8be-46d7-c12a-3b63-19b442be46f4": { name: "Select", color: "bg-blue-500/10 text-blue-500 dark:text-blue-400 border-blue-500/20" },
  "6074e73b-4c2f-abfb-a5d8-32a76f25aa74": { name: "Deluxe", color: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20" },
  "dbe4b352-4e1e-223e-17eb-90c8a7c595d0": { name: "Premium", color: "bg-purple-500/10 text-purple-500 dark:text-purple-400 border-purple-500/20" },
  "05594edf-4652-07a1-bc11-9f9e3b4d4f55": { name: "Ultra", color: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20" },
  "e046854e-406c-37f4-66c8-88f36d2416b2": { name: "Exclusive", color: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20" }
};

export default function App() {
  const [skins, setSkins] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSkin, setSelectedSkin] = useState(null);
  const [activeChromaIdx, setActiveChromaIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true); // Light & Dark theme state

  const categories = ['All', 'Vandal', 'Phantom', 'Operator', 'Melee', 'Sheriff', 'Spectre', 'Odin'];

  useEffect(() => {
    fetch('/skins.json')
      .then((res) => res.json())
      .then((data) => {
        const premiumSkins = data.data.filter(
          (skin) => !skin.displayName.startsWith('Standard') && skin.displayIcon
        );
        setSkins(premiumSkins);
        setLoading(false);
      });
  }, []);

  // Sync dark class on the HTML document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setActiveSearch(inputValue);
  };

  const filteredSkins = skins.filter((skin) => {
    const matchesSearch = skin.displayName.toLowerCase().includes(activeSearch.toLowerCase());
    if (selectedCategory === 'Melee') {
      return matchesSearch && (skin.displayName.toLowerCase().includes('melee') || skin.displayName.toLowerCase().includes('knife'));
    }
    const matchesCategory = selectedCategory === 'All' || skin.displayName.toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-white">
        <p className="text-xl font-black tracking-widest animate-pulse text-red-500">LOADING ARSENAL...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans antialiased transition-colors duration-300">
      
           {/* FULLY RESPONSIVE MOBILE-OPTIMIZED NAVIGATION BAR */}
      <nav className="sticky top-0 z-40 w-full border-b border-zinc-200 dark:border-zinc-900 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md py-4 md:py-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:h-20 items-center justify-between gap-4">
            
            {/* Brand Logo Info Column */}
            <div className="flex flex-shrink-0 flex-col justify-center items-center md:items-start text-center md:text-left w-full md:w-auto">
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-2.5 bg-red-500 rotate-45" />
                <h1 className="text-xl font-black uppercase tracking-wider text-zinc-900 dark:text-white md:text-2xl">
                  Valo<span className="text-red-500">Skin</span>
                </h1>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono font-bold mt-0.5">Created by JtobiasDev</span>
            </div>

            {/* Form Input Utilities Box - Fixed Mobile Compression */}
            <div className="flex flex-row items-center gap-3 w-full md:w-auto md:flex-1 md:justify-end md:max-w-xl">
              <form onSubmit={handleSearchSubmit} className="relative flex flex-1 md:max-w-sm items-center bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden focus-within:border-red-500 transition-all">
                <input
                  type="text"
                  placeholder="Search arsenal..."
                  className="w-full px-4 py-2 text-sm bg-transparent text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none"
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    if (e.target.value === '') setActiveSearch('');
                  }}
                />
                <button type="submit" className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-black uppercase tracking-wider transition-colors cursor-pointer self-stretch flex items-center">
                  Search
                </button>
              </form>

              {/* Theme Toggle Button */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-red-500 dark:hover:text-zinc-200 transition-colors cursor-pointer text-sm whitespace-nowrap h-[38px] flex items-center"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </div>

          </div>
        </div>
      </nav>


      {/* FIXED STICKY CATEGORY TOOLBAR BAR */}
      <div className="bg-white/40 dark:bg-zinc-900/40 border-b border-zinc-200 dark:border-zinc-900 sticky top-20 z-30 backdrop-blur-sm py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar scroll-smooth pb-1 sm:pb-0">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 text-xs font-black uppercase tracking-widest rounded transition-all cursor-pointer border whitespace-nowrap ${
                    isActive 
                      ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-500/20 scale-102' 
                      : 'bg-zinc-100 dark:bg-transparent border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-red-500 dark:hover:text-zinc-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* CORE SKINS WEAPON GRID WITH PREMIUM HOVER EFFECTS */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredSkins.map((skin) => {
            const tier = TIER_CONFIG[skin.contentTierUuid] || { name: "Edition", color: "bg-zinc-200 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border-zinc-300 dark:border-zinc-700" };
            return (
              <div
                key={skin.uuid}
                onClick={() => { setSelectedSkin(skin); setActiveChromaIdx(0); }}
                className="group relative bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 rounded-xl p-5 flex flex-col justify-between shadow-sm dark:shadow-lg cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:border-red-500/40 dark:hover:border-red-500/30 hover:shadow-xl hover:shadow-red-500/5 group"
              >
                {/* Visual Ambient Background Hover Glow */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-red-500/0 to-red-500/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="mb-3">
                  <span className={`px-2 py-0.5 text-[9px] uppercase font-black tracking-widest rounded border ${tier.color}`}>
                    {tier.name}
                  </span>
                </div>

                {/* Animated Weapon Render Space */}
                <div className="h-32 flex items-center justify-center mb-4 overflow-hidden relative">
                  <img 
                    src={skin.displayIcon} 
                    alt={skin.displayName} 
                    className="max-h-full max-w-full object-contain transform group-hover:scale-110 group-hover:rotate-1 transition-transform duration-500 filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)]" 
                  />
                </div>

                <div>
                  <h3 className="font-bold text-base line-clamp-1 text-zinc-800 dark:text-zinc-200 group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors">{skin.displayName}</h3>
                  <div className="flex justify-between mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/60 text-xs text-zinc-400 dark:text-zinc-500">
                    <span>{skin.chromas?.length || 1} Chromas</span>
                    <span className="font-medium text-zinc-500 dark:text-zinc-400">{skin.levels?.length > 1 ? 'Upgradable' : 'Base'}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <SkinModal 
        skin={selectedSkin} 
        onClose={() => setSelectedSkin(null)} 
        activeChromaIdx={activeChromaIdx}
        setActiveChromaIdx={setActiveChromaIdx}
        darkMode={darkMode}
      />
    </div>
  );
}
