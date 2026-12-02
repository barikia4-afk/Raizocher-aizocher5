import React, { useState, useEffect } from 'react';
import { 
  AppItem, 
  HomePage, 
  RaizocherConfig, 
  RaizocherMotionConfig, 
  StartupStage, 
  BrowserTopMenuAction 
} from './types';
import { initialApps, buildPages, defaultRaizocherConfig, defaultRaizocherMotionConfig } from './mockData';
import { HomeScreen } from './components/HomeScreen';
import { StartupScreen } from './components/StartupScreen';
import { SettingsSheet } from './components/SettingsSheet';
import { AppInfoModal } from './components/AppInfoModal';

const PREFS_KEY = 'raizocher_web_config_v1';
const MOTION_KEY = 'raizocher_web_motion_v1';
const SETUP_DONE_KEY = 'raizocher_setup_done_v1';

export default function App() {
  // Load persisted config or default
  const [config, setConfig] = useState<RaizocherConfig>(() => {
    try {
      const saved = localStorage.getItem(PREFS_KEY);
      return saved ? JSON.parse(saved) : defaultRaizocherConfig;
    } catch {
      return defaultRaizocherConfig;
    }
  });

  const [motion, setMotion] = useState<RaizocherMotionConfig>(() => {
    try {
      const saved = localStorage.getItem(MOTION_KEY);
      return saved ? JSON.parse(saved) : defaultRaizocherMotionConfig;
    } catch {
      return defaultRaizocherMotionConfig;
    }
  });

  const [setupDone, setSetupDone] = useState<boolean>(() => {
    return localStorage.getItem(SETUP_DONE_KEY) === 'true';
  });

  const [apps, setApps] = useState<AppItem[]>(initialApps);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [startupStage, setStartupStage] = useState<StartupStage>(
    setupDone ? StartupStage.READY_HOME : StartupStage.SPLASH_MOTION
  );
  const [shizukuGranted, setShizukuGranted] = useState<boolean>(true);
  const [defaultHomeHeld, setDefaultHomeHeld] = useState<boolean>(true);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [longPressedApp, setLongPressedApp] = useState<AppItem | null>(null);

  // Save config & motion on change
  useEffect(() => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(config));
    } catch {}
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem(MOTION_KEY, JSON.stringify(motion));
    } catch {}
  }, [motion]);

  const finishSetup = () => {
    localStorage.setItem(SETUP_DONE_KEY, 'true');
    setSetupDone(true);
    setStartupStage(StartupStage.READY_HOME);
  };

  const pages = buildPages(apps);
  const dockApps = pages[0]?.apps?.slice(0, 5) || [];

  // Filtered pages for search
  const visiblePages = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return pages;
    return pages
      .map(page => ({
        ...page,
        apps: page.apps.filter(app => 
          app.label.toLowerCase().includes(q) || app.packageName.toLowerCase().includes(q)
        )
      }))
      .filter(page => page.apps.length > 0);
  }, [pages, searchQuery]);

  const handleAppClick = (app: AppItem) => {
    alert(`Launching ${app.label} (${app.packageName})...`);
  };

  const handleUninstallApp = (target: AppItem) => {
    setApps(prev => prev.filter(a => a.packageName !== target.packageName));
  };

  const handleHideApp = (target: AppItem) => {
    setApps(prev => prev.map(a => a.packageName === target.packageName ? { ...a, isHidden: true } : a));
  };

  const handleMoveAppToPage = (target: AppItem, targetPageIndex: number) => {
    // In web version, we can update category or reorder
    const targetCategory = pages[targetPageIndex]?.title;
    if (targetCategory) {
      setApps(prev => prev.map(a => a.packageName === target.packageName ? { ...a, category: targetCategory as any } : a));
    }
  };

  const handleBrowserMenuAction = (action: BrowserTopMenuAction) => {
    switch (action) {
      case BrowserTopMenuAction.SORT_PAGES:
        setApps([...initialApps]);
        break;
      case BrowserTopMenuAction.SHIZUKU_STATUS:
        setShizukuGranted(true);
        alert("Shizuku bridge is connected and authorized.");
        break;
      case BrowserTopMenuAction.ASK_AI:
        alert("AI Assistant ready. Use search bar to ask AI or run queries.");
        break;
      default:
        setSettingsOpen(true);
        break;
    }
  };

  return (
    <div className="w-screen h-screen overflow-hidden bg-[#0b0f19]">
      {startupStage !== StartupStage.READY_HOME ? (
        <StartupScreen
          stage={startupStage}
          isDefaultHome={defaultHomeHeld}
          shizukuGranted={shizukuGranted}
          onAdvanceFromSplash={() => setStartupStage(StartupStage.DEFAULT_HOME_PROMPT)}
          onOpenDefaultHomeChooser={() => alert("System Home Settings: Raizocher is set as default home.")}
          onConfirmDefaultHomeReady={() => setStartupStage(StartupStage.PERMISSIONS_SETUP)}
          onRequestShizuku={() => { setShizukuGranted(true); alert("Shizuku permission granted successfully!"); }}
          onFinishSetupToHome={finishSetup}
          onSkipPermissionsForNow={finishSetup}
        />
      ) : (
        <HomeScreen
          pages={visiblePages}
          dockApps={dockApps}
          config={config}
          motion={motion}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSearchSubmit={() => {
            if (searchQuery.trim() && visiblePages.length === 0) {
              window.open(`https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`, '_blank');
            }
          }}
          onAppClick={handleAppClick}
          onAppLongPress={setLongPressedApp}
          onOpenLauncherSettings={() => setSettingsOpen(true)}
          onBrowserMenuAction={handleBrowserMenuAction}
        />
      )}

      {settingsOpen && (
        <SettingsSheet
          config={config}
          motionConfig={motion}
          shizukuConnected={shizukuGranted}
          onConfigChange={setConfig}
          onMotionChange={setMotion}
          onResetAll={(cfg, mot) => {
            setConfig(cfg);
            setMotion(mot);
          }}
          onRequestShizuku={() => setShizukuGranted(true)}
          onTriggerAutoSort={() => setApps([...initialApps])}
          onClose={() => setSettingsOpen(false)}
        />
      )}

      {longPressedApp && (
        <AppInfoModal
          app={longPressedApp}
          pages={pages}
          onClose={() => setLongPressedApp(null)}
          onUninstall={handleUninstallApp}
          onHide={handleHideApp}
          onMoveToPage={handleMoveAppToPage}
        />
      )}
    </div>
  );
}
