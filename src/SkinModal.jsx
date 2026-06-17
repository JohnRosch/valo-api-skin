import React from 'react';

const TIER_CONFIG = {
  "0cebb8be-46d7-c12a-3b63-19b442be46f4": { name: "Select Edition", color: "bg-blue-500/10 text-blue-500 border-blue-500/20" },
  "6074e73b-4c2f-abfb-a5d8-32a76f25aa74": { name: "Deluxe Edition", color: "bg-green-500/10 text-green-500 border-green-500/20" },
  "dbe4b352-4e1e-223e-17eb-90c8a7c595d0": { name: "Premium Edition", color: "bg-purple-500/10 text-purple-500 border-purple-500/20" },
  "05594edf-4652-07a1-bc11-9f9e3b4d4f55": { name: "Ultra Edition", color: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20" },
  "e046854e-406c-37f4-66c8-88f36d2416b2": { name: "Exclusive Edition", color: "bg-orange-500/10 text-orange-500 border-orange-500/20" }
};

export default function SkinModal({ skin, onClose, activeChromaIdx, setActiveChromaIdx, darkMode }) {
  if (!skin) return null;

  const activeChroma = skin.chromas?.[activeChromaIdx] || skin;
  const videoLevel = skin.levels?.find((lvl) => lvl.streamedVideo);
  const tier = TIER_CONFIG[skin.contentTierUuid] || { name: "Skin Line", color: "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-zinc-300 dark:border-zinc-700" };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 dark:bg-black/90 backdrop-blur-sm animate-fade-in">
      
      {/* Container scales from full screen mobile column stack to widescreen horizontal desk layout */}
      <div className="relative w-full max-w-5xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row max-h-[92vh] lg:max-h-[85vh] overflow-y-auto text-zinc-900 dark:text-zinc-100">
        
        {/* LEFT PANEL: Skin Render Image & Variant Toggles (Full width on mobile, 45% on desktop) */}
        <div className="p-4 sm:p-6 lg:w-[45%] flex flex-col justify-between items-center border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40">
          <div className="w-full flex justify-between items-center mb-3">
            <span className={`px-2 py-0.5 text-xs uppercase font-bold tracking-wider rounded border ${tier.color}`}>
              {tier.name}
            </span>
            {/* Top Close Button for Mobile Views */}
            <button 
              onClick={onClose} 
              className="lg:hidden text-zinc-500 dark:text-zinc-400 hover:text-red-500 font-bold bg-zinc-200/60 dark:bg-zinc-800 px-3 py-1 rounded-md text-xs transition-colors cursor-pointer"
            >
              ✕ Close
            </button>
          </div>

          <div className="my-4 lg:my-6 h-36 sm:h-44 flex items-center justify-center w-full">
            <img
              src={activeChroma.displayIcon || skin.displayIcon}
              alt={activeChroma.displayName}
              className="max-h-full max-w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.12)] dark:drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]"
            />
          </div>

          <div className="w-full mt-2">
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-wider mb-2 text-center lg:text-left">Chroma Variants</p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
              {skin.chromas?.map((chroma, idx) => (
                <button
                  key={chroma.uuid}
                  onClick={() => setActiveChromaIdx(idx)}
                  className={`p-1 rounded-lg border bg-zinc-50 dark:bg-zinc-900 transition-all cursor-pointer w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center hover:border-zinc-400 dark:hover:border-zinc-500 ${
                    activeChromaIdx === idx ? 'border-red-500 ring-2 ring-red-500/20 scale-105' : 'border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  <img
                    src={chroma.swatch || chroma.displayIcon || skin.displayIcon}
                    alt={chroma.displayName}
                    className="max-h-full max-w-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Massive Video Previewer Screen (Spacious margins on mobile, 55% on desktop) */}
        <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between bg-white dark:bg-zinc-900">
          <div className="w-full flex flex-col h-full justify-between gap-4">
            
            {/* Header Text Descriptions */}
            <div>
              <div className="flex justify-between items-start mb-1 lg:mb-2">
                <h2 className="text-xl lg:text-2xl font-black tracking-tight text-zinc-900 dark:text-white uppercase">
                  {activeChroma.displayName || skin.displayName}
                </h2>
                {/* Fixed Hidden Desktop Close Button */}
                <button
                  onClick={onClose}
                  className="hidden lg:block text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-white font-bold bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 px-2.5 py-1 rounded-md text-sm transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <p className="text-xs text-zinc-400 dark:text-zinc-500 leading-relaxed">
                Inspecting weapon level updates. Premium weapon builds contain personalized reload signatures, active muzzle flashes, and finish cinematics.
              </p>
            </div>

            {/* HIGH-DEFINITION VIDEO LAYOUT WRAPPER (Fully fluid aspect ratio on mobile devices) */}
            <div className="flex-1 flex flex-col justify-center mt-1 lg:mt-2">
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-wider mb-2">VFX Gameplay Demonstration</p>
              {videoLevel?.streamedVideo ? (
                <div className="w-full rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 aspect-video bg-black shadow-inner relative">
                  <video
                    key={videoLevel.streamedVideo}
                    controls
                    muted
                    autoPlay
                    loop
                    playsInline
                    className="w-full h-full object-contain"
                  >
                    <source src={videoLevel.streamedVideo} type="video/mp4" />
                  </video>
                </div>
              ) : (
                <div className="w-full aspect-video rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center text-center p-4">
                  <div className="text-xl mb-1">🎬</div>
                  <span className="text-[10px] text-zinc-400 dark:text-zinc-600 uppercase tracking-widest font-black">No Preview Video Available</span>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
