import React from 'react';
import { StartupStage } from '../types';
import { Sparkles, ShieldCheck, Home, CheckCircle2, ArrowRight } from 'lucide-react';

interface StartupScreenProps {
  stage: StartupStage;
  isDefaultHome: boolean;
  shizukuGranted: boolean;
  onAdvanceFromSplash: () => void;
  onOpenDefaultHomeChooser: () => void;
  onConfirmDefaultHomeReady: () => void;
  onRequestShizuku: () => void;
  onFinishSetupToHome: () => void;
  onSkipPermissionsForNow: () => void;
}

export const StartupScreen: React.FC<StartupScreenProps> = ({
  stage,
  isDefaultHome,
  shizukuGranted,
  onAdvanceFromSplash,
  onOpenDefaultHomeChooser,
  onConfirmDefaultHomeReady,
  onRequestShizuku,
  onFinishSetupToHome,
  onSkipPermissionsForNow
}) => {
  return (
    <div className="fixed inset-0 bg-[#0b0f19] text-white flex flex-col items-center justify-center p-6 z-50">
      <div className="max-w-md w-full bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl flex flex-col items-center text-center">
        
        {stage === StartupStage.SPLASH_MOTION && (
          <>
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20 mb-6 animate-bounce">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight mb-2">Raizocher Launcher</h1>
            <p className="text-slate-400 text-sm mb-8 leading-relaxed">
              Experience the native Android home launcher powered by intelligent page organization, fluid motion, and Shizuku bridge.
            </p>
            <button
              onClick={onAdvanceFromSplash}
              className="w-full py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-600 font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/25"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </button>
          </>
        )}

        {stage === StartupStage.DEFAULT_HOME_PROMPT && (
          <>
            <div className="w-16 h-16 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center mb-6 text-blue-400">
              <Home className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold mb-2">Set as Default Home</h2>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              To use Raizocher as your primary launcher, set it as your default home app in system settings.
            </p>
            <div className="flex items-center gap-2 mb-6 text-xs text-slate-300 bg-white/5 py-2 px-3 rounded-lg border border-white/10">
              <span className={`w-2.5 h-2.5 rounded-full ${isDefaultHome ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              Current Status: {isDefaultHome ? 'Default Home Active' : 'Not Default Yet'}
            </div>
            <div className="flex flex-col gap-3 w-full">
              <button
                onClick={onOpenDefaultHomeChooser}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold transition-all"
              >
                Open System Home Settings
              </button>
              <button
                onClick={onConfirmDefaultHomeReady}
                className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 font-semibold transition-all"
              >
                Continue <ArrowRight className="w-4 h-4 inline ml-1" />
              </button>
            </div>
          </>
        )}

        {stage === StartupStage.PERMISSIONS_SETUP && (
          <>
            <div className="w-16 h-16 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center mb-6 text-purple-400">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold mb-2">Shizuku & Permissions</h2>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              Grant Shizuku bridge access to enable advanced system integration, density adjustments, and auto-sorting.
            </p>
            <div className="flex items-center gap-2 mb-6 text-xs text-slate-300 bg-white/5 py-2 px-3 rounded-lg border border-white/10">
              {shizukuGranted ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              )}
              Shizuku Status: {shizukuGranted ? 'Connected' : 'Not Connected'}
            </div>
            <div className="flex flex-col gap-3 w-full">
              {!shizukuGranted && (
                <button
                  onClick={onRequestShizuku}
                  className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 font-semibold transition-all"
                >
                  Grant Shizuku Permission
                </button>
              )}
              <button
                onClick={onFinishSetupToHome}
                className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 font-semibold transition-all shadow-lg shadow-emerald-500/20"
              >
                Launch Home Screen
              </button>
              <button
                onClick={onSkipPermissionsForNow}
                className="text-xs text-slate-500 hover:text-slate-400 mt-2"
              >
                Skip for now
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
};
