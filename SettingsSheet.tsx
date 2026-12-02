import React from 'react';
import { 
  RaizocherConfig, 
  RaizocherMotionConfig, 
  IconShapeMode, 
  GlassStyleMode, 
  LabelBgStyle, 
  EdgeWidgetMode, 
  PulseColorPair, 
  PageTransitionStyle, 
  PageTransitionSpeed, 
  IconMotionStyle 
} from '../types';
import { X, RotateCcw, Sliders, Palette, Zap } from 'lucide-react';

interface SettingsSheetProps {
  config: RaizocherConfig;
  motionConfig: RaizocherMotionConfig;
  shizukuConnected: boolean;
  onConfigChange: (c: RaizocherConfig) => void;
  onMotionChange: (m: RaizocherMotionConfig) => void;
  onResetAll: (c: RaizocherConfig, m: RaizocherMotionConfig) => void;
  onRequestShizuku: () => void;
  onTriggerAutoSort: () => void;
  onClose: () => void;
}

export const SettingsSheet: React.FC<SettingsSheetProps> = ({
  config,
  motionConfig,
  shizukuConnected,
  onConfigChange,
  onMotionChange,
  onResetAll,
  onRequestShizuku,
  onTriggerAutoSort,
  onClose
}) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-end">
      <div className="w-full max-w-lg bg-[#121826] text-white h-full flex flex-col shadow-2xl border-l border-white/10 animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-slate-900/50">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-bold">Raizocher Settings</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Shizuku Bridge Section */}
          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="font-semibold text-sm">Shizuku Bridge & Clarity</div>
                <div className="text-xs text-slate-400">
                  Status: {shizukuConnected ? 'Connected & Authorized' : 'Disconnected'}
                </div>
              </div>
              <span className={`w-3 h-3 rounded-full ${shizukuConnected ? 'bg-emerald-500 shadow-lg shadow-emerald-500/50' : 'bg-amber-500'}`} />
            </div>
            <div className="flex gap-2">
              <button 
                onClick={onRequestShizuku}
                className="flex-1 py-2 px-3 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/30 text-purple-300 text-xs font-medium transition-colors"
              >
                Grant Shizuku
              </button>
              <button 
                onClick={onTriggerAutoSort}
                className="flex-1 py-2 px-3 rounded-xl bg-emerald-600/30 hover:bg-emerald-600/50 border border-emerald-500/30 text-emerald-300 text-xs font-medium transition-colors"
              >
                Auto-Sort Pages
              </button>
            </div>
          </div>

          {/* Appearance Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
              <Palette className="w-4 h-4" /> Appearance & Theme
            </div>

            {/* Icon Shape */}
            <div>
              <label className="text-xs text-slate-400 block mb-2 font-medium">Icon Shape</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(IconShapeMode).map((shape) => (
                  <button
                    key={shape}
                    onClick={() => onConfigChange({ ...config, iconShape: shape })}
                    className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                      config.iconShape === shape 
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' 
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {shape}
                  </button>
                ))}
              </div>
            </div>

            {/* Icon Size */}
            <div>
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Icon Size</span>
                <span className="font-mono text-emerald-400">{config.iconSizeDp} dp</span>
              </div>
              <input 
                type="range" 
                min={40} 
                max={74} 
                value={config.iconSizeDp}
                onChange={(e) => onConfigChange({ ...config, iconSizeDp: Number(e.target.value) })}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            {/* Font Scale */}
            <div>
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Font Scale</span>
                <span className="font-mono text-emerald-400">{config.fontScaleSp} sp</span>
              </div>
              <input 
                type="range" 
                min={11} 
                max={20} 
                value={config.fontScaleSp}
                onChange={(e) => onConfigChange({ ...config, fontScaleSp: Number(e.target.value) })}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            {/* Glass Mode */}
            <div>
              <label className="text-xs text-slate-400 block mb-2 font-medium">Glass Style Mode</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(GlassStyleMode).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => onConfigChange({ ...config, glassStyle: mode })}
                    className={`py-2 px-3 rounded-xl text-xs font-medium border text-left truncate transition-all ${
                      config.glassStyle === mode 
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' 
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Camera Cutout Pulse */}
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold">Camera Cutout Pulse</div>
                  <div className="text-xs text-slate-400">Green & Rose-Red lock-screen glow</div>
                </div>
                <input 
                  type="checkbox"
                  checked={config.cameraPulse.enabledOnScreenLock}
                  onChange={(e) => onConfigChange({
                    ...config,
                    cameraPulse: { ...config.cameraPulse, enabledOnScreenLock: e.target.checked }
                  })}
                  className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(PulseColorPair).map((pair) => (
                  <button
                    key={pair}
                    onClick={() => onConfigChange({
                      ...config,
                      cameraPulse: { ...config.cameraPulse, colorPair: pair }
                    })}
                    className={`py-1.5 px-2 rounded-lg text-xs font-medium border transition-all ${
                      config.cameraPulse.colorPair === pair
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {pair}
                  </button>
                ))}
              </div>
            </div>

          </div>

          <hr className="border-white/10" />

          {/* Motion & Reset Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
              <Zap className="w-4 h-4" /> Motion, Page Loop & Reset
            </div>

            <div className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/10">
              <span className="text-xs font-medium">Wrap-Around Page Loop</span>
              <input 
                type="checkbox"
                checked={motionConfig.loopPagesEnabled}
                onChange={(e) => onMotionChange({ ...motionConfig, loopPagesEnabled: e.target.checked })}
                className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
              />
            </div>

            {/* Page Transition Style */}
            <div>
              <label className="text-xs text-slate-400 block mb-2 font-medium">Page Transition Style</label>
              <div className="grid grid-cols-3 gap-2">
                {Object.values(PageTransitionStyle).map((style) => (
                  <button
                    key={style}
                    onClick={() => onMotionChange({ ...motionConfig, pageTransitionStyle: style })}
                    className={`py-2 px-2 rounded-xl text-xs font-medium border text-center transition-all ${
                      motionConfig.pageTransitionStyle === style 
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' 
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            {/* Transition Speed */}
            <div>
              <label className="text-xs text-slate-400 block mb-2 font-medium">Transition Speed</label>
              <div className="grid grid-cols-3 gap-2">
                {Object.values(PageTransitionSpeed).map((speed) => (
                  <button
                    key={speed}
                    onClick={() => onMotionChange({ ...motionConfig, pageTransitionSpeed: speed })}
                    className={`py-2 px-2 rounded-xl text-xs font-medium border text-center transition-all ${
                      motionConfig.pageTransitionSpeed === speed 
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' 
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {speed}
                  </button>
                ))}
              </div>
            </div>

            {/* Icon Motion Style */}
            <div>
              <label className="text-xs text-slate-400 block mb-2 font-medium">Icon Press Motion</label>
              <div className="grid grid-cols-3 gap-2">
                {Object.values(IconMotionStyle).map((im) => (
                  <button
                    key={im}
                    onClick={() => onMotionChange({ ...motionConfig, iconMotionStyle: im })}
                    className={`py-2 px-2 rounded-xl text-xs font-medium border text-center transition-all ${
                      motionConfig.iconMotionStyle === im 
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' 
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {im}
                  </button>
                ))}
              </div>
            </div>

            {/* Reset Button */}
            <button
              onClick={() => {
                // reset to default config & motion
                import('../mockData').then(({ defaultRaizocherConfig, defaultRaizocherMotionConfig }) => {
                  onResetAll(defaultRaizocherConfig, defaultRaizocherMotionConfig);
                });
              }}
              className="w-full py-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 font-semibold text-sm flex items-center justify-center gap-2 transition-all mt-4"
            >
              <RotateCcw className="w-4 h-4" /> Reset All to Defaults
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};
