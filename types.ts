export enum IconShapeMode {
  NATIVE = "Default",
  SQUARE = "Square",
  SQUIRCLE = "Squircle",
  CIRCLE = "Circle"
}

export enum GlassStyleMode {
  OFF = "Off - Pure Clarity",
  CLEAR = "Clear Glass",
  DRY_GLASS = "Dry Glass",
  DROP_GLASS = "Drop Glass"
}

export enum LabelBgStyle {
  TRANSPARENT = "Transparent",
  SOLID_CUSTOM = "Custom Color",
  STRIPED_CUSTOM = "Striped Pattern"
}

export enum EdgeWidgetMode {
  COMPACT = "Compact",
  MEDIUM = "Medium",
  LARGE = "Large"
}

export enum PulseColorPair {
  GREEN_ROSE_RED = "Green & Rose Red",
  EMERALD_CRIMSON = "Emerald & Soft Crimson"
}

export enum PageTransitionStyle {
  CLASSIC = "Classic",
  WAVE = "Wave",
  CIRCULAR = "Circular"
}

export enum PageTransitionSpeed {
  RELAXING_SLOW = "Relaxing Slow",
  BALANCED = "Balanced",
  FAST = "Fast"
}

export enum IconMotionStyle {
  CLASSIC_RELAXING = "Classic Relaxing",
  WATER_DROP = "Water Drop",
  SLOW_EASE = "Slow Ease"
}

export enum StartupStage {
  SPLASH_MOTION = "SPLASH_MOTION",
  DEFAULT_HOME_PROMPT = "DEFAULT_HOME_PROMPT",
  PERMISSIONS_SETUP = "PERMISSIONS_SETUP",
  READY_HOME = "READY_HOME"
}

export enum AppPageCategory {
  DEV_CODE = "Code & Dev",
  STORES = "Stores",
  STUDIO_ICONS = "Studio & Icons",
  VIDEO = "Video",
  MUSIC_AUDIO = "Music & Audio",
  TOOLS = "Apps & Tools"
}

export enum BrowserTopMenuAction {
  ASK_AI = "AI Assistant",
  EDGE_CONTROL = "Edge Widget",
  STYLE_AND_GLASS = "Glass, Fonts & Colors",
  CAMERA_PULSE = "Camera Cutout Pulse",
  SORT_PAGES = "Sort Apps Into Pages",
  SHIZUKU_STATUS = "Shizuku & Clarity"
}

export interface AppItem {
  label: string;
  packageName: string;
  activityName?: string;
  iconName: string; // Lucide icon name or emoji/color code
  category: AppPageCategory;
  isCustom?: boolean;
  isHidden?: boolean;
}

export interface HomePage {
  pageIndex: number;
  title: string;
  apps: AppItem[];
}

export interface CameraPulseConfig {
  enabledOnScreenLock: boolean;
  colorPair: PulseColorPair;
  dotSizeDp: number;
  pulseIntervalMs: number;
  offsetXFraction: number;
  offsetYDp: number;
}

export interface RaizocherMotionConfig {
  loopPagesEnabled: boolean;
  pageTransitionStyle: PageTransitionStyle;
  pageTransitionSpeed: PageTransitionSpeed;
  iconMotionStyle: IconMotionStyle;
  dragAndDropAcrossPagesEnabled: boolean;
}

export interface RaizocherConfig {
  autoSortPagesOnGrant: boolean;
  showEnglishWesternDate: boolean;
  showAppLabels: boolean;
  columnsCount: number;
  iconSizeDp: number;
  iconShape: IconShapeMode;
  selectedIconPackPackage?: string;
  glassStyle: GlassStyleMode;
  glassIntensity: number;
  highClarityHdrBoost: boolean;
  targetDensityDpi?: number;
  fontScaleSp: number;
  externalFontPath?: string;
  textColorHex: number;
  labelBgStyle: LabelBgStyle;
  labelBgColorHex: number;
  edgeWidgetEnabled: boolean;
  edgeWidgetSize: EdgeWidgetMode;
  edgeTextScaleSp: number;
  showWeatherInEdge: boolean;
  smartBrowserEnabled: boolean;
  aiAssistantEnabled: boolean;
  cameraPulse: CameraPulseConfig;
}
