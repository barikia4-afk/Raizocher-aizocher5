import { AppItem, AppPageCategory, HomePage, RaizocherConfig, RaizocherMotionConfig, IconShapeMode, GlassStyleMode } from './types';

export const initialApps: AppItem[] = [
  // Code & Dev
  { label: "Termux", packageName: "com.termux", iconName: "Terminal", category: AppPageCategory.DEV_CODE },
  { label: "GitHub", packageName: "com.github.android", iconName: "GitBranch", category: AppPageCategory.DEV_CODE },
  { label: "Shizuku", packageName: "moe.shizuku.privileged.api", iconName: "Cpu", category: AppPageCategory.DEV_CODE },
  { label: "MT Manager", packageName: "bin.mt.plus", iconName: "FolderCode", category: AppPageCategory.DEV_CODE },
  { label: "Adb Shell", packageName: "com.adb.shell", iconName: "Command", category: AppPageCategory.DEV_CODE },
  { label: "Antigravity Studio", packageName: "com.google.antigravity", iconName: "Sparkles", category: AppPageCategory.DEV_CODE },

  // Stores
  { label: "Google Play", packageName: "com.android.vending", iconName: "ShoppingBag", category: AppPageCategory.STORES },
  { label: "F-Droid", packageName: "org.fdroid.fdroid", iconName: "Package", category: AppPageCategory.STORES },
  { label: "Droid-ify", packageName: "com.looker.droidify", iconName: "Layers", category: AppPageCategory.STORES },
  { label: "APKMirror", packageName: "com.apkmirror.mainsapp", iconName: "DownloadCloud", category: AppPageCategory.STORES },

  // Studio & Icons
  { label: "Theme Studio", packageName: "com.raizocher.themestudio", iconName: "Palette", category: AppPageCategory.STUDIO_ICONS },
  { label: "Icon Pack Studio", packageName: "ginlemon.iconpackstudio", iconName: "Image", category: AppPageCategory.STUDIO_ICONS },
  { label: "Gallery", packageName: "com.sec.android.gallery3d", iconName: "Camera", category: AppPageCategory.STUDIO_ICONS },
  { label: "Photo Editor", packageName: "com.niksoftware.snapseed", iconName: "Wand2", category: AppPageCategory.STUDIO_ICONS },

  // Video
  { label: "YouTube", packageName: "com.google.android.youtube", iconName: "Youtube", category: AppPageCategory.VIDEO },
  { label: "VLC Player", packageName: "org.videolan.vlc", iconName: "Video", category: AppPageCategory.VIDEO },
  { label: "MX Player", packageName: "com.mxtech.videoplayer.ad", iconName: "PlaySquare", category: AppPageCategory.VIDEO },
  { label: "Netflix", packageName: "com.netflix.mediaclient", iconName: "Tv", category: AppPageCategory.VIDEO },

  // Music & Audio
  { label: "Spotify", packageName: "com.spotify.music", iconName: "Music", category: AppPageCategory.MUSIC_AUDIO },
  { label: "YouTube Music", packageName: "com.google.android.apps.youtube.music", iconName: "Radio", category: AppPageCategory.MUSIC_AUDIO },
  { label: "Viper4Android", packageName: "com.vipercn.viper4android_v2", iconName: "Volume2", category: AppPageCategory.MUSIC_AUDIO },
  { label: "Voice Recorder", packageName: "com.sec.android.app.voicerecorder", iconName: "Mic", category: AppPageCategory.MUSIC_AUDIO },

  // Apps & Tools
  { label: "Settings", packageName: "com.android.settings", iconName: "Settings", category: AppPageCategory.TOOLS },
  { label: "Browser", packageName: "com.android.browser", iconName: "Globe", category: AppPageCategory.TOOLS },
  { label: "Calculator", packageName: "com.sec.android.app.popupcalculator", iconName: "Calculator", category: AppPageCategory.TOOLS },
  { label: "Files", packageName: "com.sec.android.app.myfiles", iconName: "Files", category: AppPageCategory.TOOLS },
  { label: "Clock", packageName: "com.sec.android.app.clockpackage", iconName: "Clock", category: AppPageCategory.TOOLS },
  { label: "Calendar", packageName: "com.samsung.android.calendar", iconName: "Calendar", category: AppPageCategory.TOOLS },
];

export function buildPages(apps: AppItem[]): HomePage[] {
  const categories = [
    AppPageCategory.DEV_CODE,
    AppPageCategory.STORES,
    AppPageCategory.STUDIO_ICONS,
    AppPageCategory.VIDEO,
    AppPageCategory.MUSIC_AUDIO,
    AppPageCategory.TOOLS
  ];

  const pages: HomePage[] = [];
  let pageIndex = 0;

  categories.forEach(cat => {
    const catApps = apps.filter(a => a.category === cat && !a.isHidden);
    if (catApps.length > 0) {
      // Chunk into groups of 20
      for (let i = 0; i < catApps.length; i += 20) {
        pages.push({
          pageIndex: pageIndex++,
          title: cat,
          apps: catApps.slice(i, i + 20)
        });
      }
    }
  });

  return pages.length > 0 ? pages : [{ pageIndex: 0, title: AppPageCategory.TOOLS, apps: [] }];
}

export const defaultRaizocherConfig: RaizocherConfig = {
  autoSortPagesOnGrant: true,
  showEnglishWesternDate: true,
  showAppLabels: true,
  columnsCount: 4,
  iconSizeDp: 56,
  iconShape: IconShapeMode.SQUIRCLE,
  selectedIconPackPackage: undefined,
  glassStyle: GlassStyleMode.DRY_GLASS,
  glassIntensity: 0.22,
  highClarityHdrBoost: true,
  fontScaleSp: 13,
  textColorHex: 0xFFFFFFFF,
  labelBgStyle: 0 as any, // Transparent
  labelBgColorHex: 0xFF5D4037,
  edgeWidgetEnabled: true,
  edgeWidgetSize: 1 as any, // MEDIUM
  edgeTextScaleSp: 15,
  showWeatherInEdge: true,
  smartBrowserEnabled: true,
  aiAssistantEnabled: true,
  cameraPulse: {
    enabledOnScreenLock: true,
    colorPair: 0 as any,
    dotSizeDp: 9,
    pulseIntervalMs: 1100,
    offsetXFraction: 0.62,
    offsetYDp: 18
  }
};

export const defaultRaizocherMotionConfig: RaizocherMotionConfig = {
  loopPagesEnabled: true,
  pageTransitionStyle: 0 as any, // CLASSIC
  pageTransitionSpeed: 1 as any, // BALANCED
  iconMotionStyle: 1 as any, // WATER_DROP
  dragAndDropAcrossPagesEnabled: true
};
