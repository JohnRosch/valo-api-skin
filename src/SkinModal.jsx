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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 dark:bg-black/85 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible text-zinc-900 dark:text-zinc-100">
        
        {/* Left Side: Visual Previews */}
        <div className="p-6 flex-1 flex flex-col justify-between items-center border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40">
          <span className={`self-start px-2.5 py-0.5 text-xs uppercase font-bold tracking-wider rounded border ${tier.color}`}>
            {tier.name}
          </span>

          <div className="my-8 h-48 flex items-center justify-center w-full">
            <img
              src={activeChroma.displayIcon || skin.displayIcon}
              alt={activeChroma.displayName}
              className="max-h-full max-w-full object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]"
            />
          </div>

          <div className="w-full">
            <p className="text-xs text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-wider mb-2 text-center md:text-left">Select Chroma Variant</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              {skin.chromas?.map((chroma, idx) => (
                <button
                  key={chroma.uuid}
                  onClick={() => setActiveChromaIdx(idx)}
                  className={`p-1.5 rounded-lg border bg-zinc-50 dark:bg-zinc-900 transition-all cursor-pointer w-14 h-14 flex items-center justify-center hover:border-zinc-400 dark:hover:border-zinc-500 ${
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

        {/* Right Side: Metadata & Video Player */}
        <div className="p-6 w-full md:w-96 flex flex-col justify-between bg-white dark:bg-zinc-900">
          <div>
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-white uppercase">
                {activeChroma.displayName || skin.displayName}
              </h2>
              <button
                onClick={onClose}
                className="text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-white font-bold bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 px-2.5 py-1 rounded-md text-sm transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6">
              Viewing details for this cosmetic profile finish. Upgraded tier features custom inspection triggers, reload signatures, muzzle VFX patterns, and finishing animations.
            </p>
          </div>

          <div className="mt-4">
            <p className="text-xs text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-wider mb-2">VFX Gameplay Demonstration</p>
            {videoLevel?.streamedVideo ? (
              <div className="w-full rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 aspect-video bg-black relative">
                <video
                  key={videoLevel.streamedVideo}
                  controls
                  muted
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src={videoLevel.streamedVideo} type="video/mp4" />
                </video>
              </div>
            ) : (
              <div className="w-full aspect-video rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center text-center p-4">
                <span className="text-xs text-zinc-400 dark:text-zinc-600 uppercase tracking-widest font-bold">No Preview Video</span>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
