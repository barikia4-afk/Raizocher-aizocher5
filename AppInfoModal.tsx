import React from 'react';
import { AppItem, HomePage } from '../types';
import { Info, Trash2, EyeOff, MoveRight, X } from 'lucide-react';

interface AppInfoModalProps {
  app: AppItem;
  pages: HomePage[];
  onClose: () => void;
  onUninstall: (app: AppItem) => void;
  onHide: (app: AppItem) => void;
  onMoveToPage: (app: AppItem, targetPageIndex: number) => void;
}

export const AppInfoModal: React.FC<AppInfoModalProps> = ({
  app,
  pages,
  onClose,
  onUninstall,
  onHide,
  onMoveToPage
}) => {
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-[#121826] text-white rounded-3xl p-6 border border-white/10 shadow-2xl animate-in zoom-in-95 duration-200">
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-lg">
              {app.label.charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-base">{app.label}</h3>
              <p className="text-xs text-slate-400 font-mono truncate max-w-[180px]">{app.packageName}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-white/10">
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        <div className="space-y-2 mt-6">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Launcher Actions</div>
          
          <button
            onClick={() => { alert(`App Info for ${app.label}\nPackage: ${app.packageName}`); onClose(); }}
            className="w-full py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 flex items-center gap-3 text-sm transition-colors"
          >
            <Info className="w-4 h-4 text-blue-400" /> App Info
          </button>

          <button
            onClick={() => { onHide(app); onClose(); }}
            className="w-full py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 flex items-center gap-3 text-sm transition-colors"
          >
            <EyeOff className="w-4 h-4 text-amber-400" /> Hide App
          </button>

          <button
            onClick={() => { onUninstall(app); onClose(); }}
            className="w-full py-2.5 px-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 flex items-center gap-3 text-sm transition-colors"
          >
            <Trash2 className="w-4 h-4" /> Uninstall App
          </button>

          <div className="pt-2">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Move to Page</div>
            <div className="grid grid-cols-2 gap-2">
              {pages.map((p) => (
                <button
                  key={p.pageIndex}
                  onClick={() => { onMoveToPage(app, p.pageIndex); onClose(); }}
                  className="py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium border border-white/10 flex items-center justify-between"
                >
                  <span className="truncate">{p.title}</span>
                  <MoveRight className="w-3 h-3 text-emerald-400" />
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
