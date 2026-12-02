import React, { useState } from 'react';
import { 
  AppItem, 
  BrowserTopMenuAction, 
  HomePage, 
  IconShapeMode, 
  GlassStyleMode, 
  LabelBgStyle, 
  RaizocherConfig, 
  RaizocherMotionConfig, 
  PageTransitionStyle 
} from '../types';
import { EdgeWidget } from './EdgeWidget';
import { CameraPulseOverlay } from './CameraPulseOverlay';
import { Search, MoreVertical, Settings, Terminal, GitBranch, Cpu, FolderCode, Command, Sparkles, ShoppingBag, Package, Layers, DownloadCloud, Palette, Image as ImageIcon, Camera, Wand2, PlaySquare, Video, Tv, Music, Radio, Volume2, Mic, Globe, Calculator, Files, Clock, Calendar } from 'lucide-react';

interface HomeScreenProps {
  pages: HomePage[];
  dockApps: AppItem[];
  config: RaizocherConfig;
  motion: RaizocherMotionConfig;
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
  onSearchSubmit: () => void;
  onAppClick: (app: AppItem) => void;
  onAppLongPress: (app: AppItem) => void;
  onOpenLauncherSettings: () => void;
  onBrowserMenuAction: (action: BrowserTopMenuAction) => void;
  isScreenLockedPulseActive?: boolean;
}

// Icon helper mapper
export function renderAppIcon(iconName: string, className: string = "w-7 h-7 text-white") {
  switch (iconName) {
    case 'Terminal': return <Terminal className={className} />;
    case 'GitBranch': return <GitBranch className={className} />;
    case 'Cpu': return <Cpu className={className} />;
    case 'FolderCode': return <FolderCode className={className} />;
    case 'Command': return <Command className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    case 'ShoppingBag': return <ShoppingBag className={className} />;
    case 'Package': return <Package className={className} />;
    case 'Layers': return <Layers className={className} />;
    case 'DownloadCloud': return <DownloadCloud className={className} />;
    case 'Palette': return <Palette className={className} />;
    case 'Image': return <ImageIcon className={className} />;
    case 'Camera': return <Camera className={className} />;
    case 'Wand2': return <Wand2 className={className} />;
    case 'Youtube': return <PlaySquare className={className} />;
    case 'Video': return <Video className={className} />;
    case 'PlaySquare': return <PlaySquare className={className} />;
    case 'Tv': return <Tv className={className} />;
    case 'Music': return <Music className={className} />;
    case 'Radio': return <Radio className={className} />;
    case 'Volume2': return <Volume2 className={className} />;
    case 'Mic': return <Mic className={className} />;
    case 'Globe': return <Globe className={className} />;
    case 'Calculator': return <Calculator className={className} />;
    case 'Files': return <Files className={className} />;
    case 'Clock': return <Clock className={className} />;
    case 'Calendar': return <Calendar className={className} />;
    default: return <Settings className={className} />;
  }
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  pages,
  dockApps,
  config,
  motion,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onAppClick,
  onAppLongPress,
  onOpenLauncherSettings,
  onBrowserMenuAction,
  isScreenLockedPulseActive = false
}) => {
  const [currentPageIndex, setCurrentPageIndex] = useState<number>(0);
  const [menuExpanded, setMenuExpanded] = useState<boolean>(false);

  const realCount = pages.length > 0 ? pages.length : 1;
  const activePage = pages[currentPageIndex % realCount] || pages[0];

  const handleNextPage = () => {
    if (currentPageIndex + 1 < realCount) {
      setCurrentPageIndex(currentPageIndex + 1);
    } else if (motion.loopPagesEnabled) {
      setCurrentPageIndex(0);
    }
  };

  const handlePrevPage = () => {
    if (currentPageIndex > 0) {
      setCurrentPageIndex(currentPageIndex - 1);
    } else if (motion.loopPagesEnabled) {
      setCurrentPageIndex(realCount - 1);
    }
  };

  const glassSurfaceColor = 
    config.glassStyle === GlassStyleMode.OFF ? 'bg-transparent' :
    config.glassStyle === GlassStyleMode.CLEAR ? 'bg-white/10 backdrop-blur-md' :
    config.glassStyle === GlassStyleMode.DROP_GLASS ? 'bg-sky-500/15 backdrop-blur-md border border-sky-400/20' :
    'bg-white/20 backdrop-blur-lg border border-white/10';

  const getShapeClass = (shape: IconShapeMode) => {
    switch (shape) {
      case IconShapeMode.SQUARE: return 'rounded-md';
      case IconShapeMode.CIRCLE: return 'rounded-full';
      case IconShapeMode.NATIVE: return 'rounded-xl';
      case IconShapeMode.SQUIRCLE: default: return 'rounded-2xl';
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-[#0b0f19] via-[#111827] to-[#0f172a] flex flex-col select-none">
      
      {/* Camera cutout pulse overlay */}
      <CameraPulseOverlay config={config.cameraPulse} active={isScreenLockedPulseActive} />

      {/* Main Container */}
      <div className="flex-1 flex flex-col p-4 max-w-3xl mx-auto w-full justify-between pt-8 pb-4">
        
        {/* Top Section: Smart Browser / Search & Top Menu */}
        {config.smartBrowserEnabled && (
          <div className="flex items-center gap-2 relative">
            <div className="flex-1 relative flex items-center">
              <Search className="absolute left-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') onSearchSubmit(); }}
                placeholder="Search apps, fonts, or web..."
                className="w-full bg-black/30 backdrop-blur-md border border-white/10 rounded-2xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-colors shadow-lg"
              />
            </div>

            {/* Menu Button */}
            <div className="relative">
              <button
                onClick={() => setMenuExpanded(!menuExpanded)}
                className="p-3 rounded-2xl bg-black/30 backdrop-blur-md border border-white/10 hover:bg-white/10 text-white transition-colors shadow-lg"
              >
                <MoreVertical className="w-5 h-5" />
              </button>

              {menuExpanded && (
                <div className="absolute right-0 mt-2 w-72 bg-[#121826] border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden py-1 animate-in fade-in-50 zoom-in-95 duration-150">
                  {Object.values(BrowserTopMenuAction).map((action) => (
                    <button
                      key={action}
                      onClick={() => {
                        setMenuExpanded(false);
                        onBrowserMenuAction(action);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0"
                    >
                      <div className="font-semibold text-xs text-white">{action}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Settings Button */}
            <button
              onClick={onOpenLauncherSettings}
              className="p-3 rounded-2xl bg-black/30 backdrop-blur-md border border-white/10 hover:bg-white/10 text-white transition-colors shadow-lg"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Edge Widget */}
        {config.edgeWidgetEnabled && (
          <div className="mt-3">
            <EdgeWidget config={config} />
          </div>
        )}

        {/* Pager / Pages Content Grid */}
        <div className="flex-1 flex flex-col my-4 relative overflow-hidden"
          onTouchStart={(e) => { (e.currentTarget as any)._x = e.touches[0].clientX; }}
          onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - ((e.currentTarget as any)._x ?? 0); if (dx < -50) handleNextPage(); else if (dx > 50) handlePrevPage(); }}>
          
          {activePage && (
            <div className={`flex-1 flex flex-col transition-all duration-300 ${
              motion.pageTransitionStyle === PageTransitionStyle.WAVE ? 'animate-pulse' : ''
            }`}>
              
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-sm font-semibold tracking-wide text-white/90">
                  {activePage.title}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {currentPageIndex + 1} / {realCount}
                </span>
              </div>

              {/* App Grid */}
              <div 
                className="flex-1 grid gap-4 overflow-y-auto p-2"
                style={{ gridTemplateColumns: `repeat(${config.columnsCount}, minmax(0, 1fr))` }}
              >
                {activePage.apps.map((app) => {
                  const shapeClass = getShapeClass(config.iconShape);
                  return (
                    <div
                      key={app.packageName + (app.activityName || '')}
                      onClick={() => onAppClick(app)}
                      onContextMenu={(e) => { e.preventDefault(); onAppLongPress(app); }}
                      className="flex flex-col items-center group cursor-pointer transition-transform active:scale-95"
                    >
                      <div 
                        className={`flex items-center justify-center bg-gradient-to-br from-white/15 to-white/5 border border-white/10 shadow-lg group-hover:scale-105 transition-all ${shapeClass}`}
                        style={{ width: `${config.iconSizeDp}px`, height: `${config.iconSizeDp}px` }}
                      >
                        {renderAppIcon(app.iconName, "w-7 h-7 text-emerald-400 group-hover:text-white transition-colors")}
                      </div>

                      {config.showAppLabels && (
                        <span 
                          className="mt-1.5 text-center truncate max-w-full px-1 font-medium transition-colors"
                          style={{ 
                            fontSize: `${config.fontScaleSp}px`, 
                            color: `#${config.textColorHex.toString(16).padStart(8, '0').slice(2)}`,
                            backgroundColor: config.labelBgStyle === LabelBgStyle.SOLID_CUSTOM ? `#${config.labelBgColorHex.toString(16).padStart(8, '0').slice(2)}` : 'transparent',
                            borderRadius: '4px'
                          }}
                        >
                          {app.label}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

            </div>
          )}

          {/* Page dots (pages change by swiping) */}
          <div className="flex justify-center items-center px-4 py-2">
            
            {/* Page Indicator Dots */}
            <div className="flex items-center gap-1.5">
              {pages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentPageIndex(idx)}
                  className={`rounded-full transition-all ${
                    idx === currentPageIndex 
                      ? 'w-6 h-2 bg-emerald-400 shadow-md shadow-emerald-400/50' 
                      : 'w-2 h-2 bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

        </div>

        {/* Dock Apps */}
        {dockApps.length > 0 && (
          <div className={`w-full ${glassSurfaceColor} rounded-3xl p-3 flex items-center justify-around shadow-2xl`}>
            {dockApps.slice(0, 5).map((app) => {
              const shapeClass = getShapeClass(config.iconShape);
              return (
                <div
                  key={'dock_' + app.packageName}
                  onClick={() => onAppClick(app)}
                  onContextMenu={(e) => { e.preventDefault(); onAppLongPress(app); }}
                  className="flex flex-col items-center group cursor-pointer transition-transform active:scale-95"
                >
                  <div 
                    className={`flex items-center justify-center bg-white/10 border border-white/15 shadow-md group-hover:scale-105 transition-all ${shapeClass}`}
                    style={{ width: `${Math.max(42, config.iconSizeDp - 6)}px`, height: `${Math.max(42, config.iconSizeDp - 6)}px` }}
                  >
                    {renderAppIcon(app.iconName, "w-6 h-6 text-emerald-400 group-hover:text-white transition-colors")}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

    </div>
  );
};
