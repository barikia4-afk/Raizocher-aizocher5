package com.raizocher.launcher.model

import android.graphics.drawable.Drawable

data class AppItem(val key: String, val label: String, val icon: Drawable)

data class HomePage(val title: String, val apps: List<AppItem>)

enum class GlassStyleMode { OFF, CLEAR, DRY_GLASS, DROP_GLASS }
enum class IconShapeMode { NATIVE, SQUARE, SQUIRCLE, CIRCLE }
enum class LabelBgStyle { TRANSPARENT, SOLID_CUSTOM, STRIPED_CUSTOM }
enum class EdgeWidgetMode { COMPACT, MEDIUM, LARGE }
enum class PageTransitionStyle { CLASSIC, WAVE, CIRCULAR }
enum class IconMotionStyle { CLASSIC_RELAXING, WATER_DROP, SLOW_EASE }
enum class PageTransitionSpeed(val durationMs: Int) { FAST(180), NORMAL(320), SLOW(520) }

enum class BrowserTopMenuAction(val title: String, val subtitle: String) {
    SEARCH_WEB("Search the web", "Open the query in your browser"),
    LAUNCHER_SETTINGS("Launcher settings", "Appearance and motion")
}

data class CameraPulseConfig(
    val enabled: Boolean = false,
    val offsetXFraction: Float = 0.5f,
    val offsetYDp: Int = 18,
    val sizeDp: Int = 14
)

data class RaizocherConfig(
    val glassStyle: GlassStyleMode = GlassStyleMode.DRY_GLASS,
    val glassIntensity: Float = 0.25f,
    val smartBrowserEnabled: Boolean = true,
    val edgeWidgetEnabled: Boolean = true,
    val edgeWidgetSize: EdgeWidgetMode = EdgeWidgetMode.MEDIUM,
    val edgeTextScaleSp: Float = 16f,
    val showWeatherInEdge: Boolean = true,
    val showEnglishWesternDate: Boolean = true,
    val columnsCount: Int = 4,
    val iconShape: IconShapeMode = IconShapeMode.SQUIRCLE,
    val iconSizeDp: Int = 56,
    val showAppLabels: Boolean = true,
    val fontScaleSp: Float = 12f,
    val textColorHex: Int = 0xFFFFFFFF.toInt(),
    val labelBgStyle: LabelBgStyle = LabelBgStyle.TRANSPARENT,
    val labelBgColorHex: Int = 0x99000000.toInt(),
    val cameraPulse: CameraPulseConfig = CameraPulseConfig()
)

data class RaizocherMotionConfig(
    val loopPagesEnabled: Boolean = true,
    val pageTransitionStyle: PageTransitionStyle = PageTransitionStyle.CLASSIC,
    val pageTransitionSpeed: PageTransitionSpeed = PageTransitionSpeed.NORMAL,
    val iconMotionStyle: IconMotionStyle = IconMotionStyle.CLASSIC_RELAXING,
    val dragAndDropAcrossPagesEnabled: Boolean = false
)

/** Wallpaper choices. SYSTEM shows the phone's own wallpaper, PHOTO shows an image picked by the user. */
enum class WallpaperPreset(val label: String, val colors: List<Long>, val isLight: Boolean) {
    SILVER_MILK("Silver Milk", listOf(0xFFF7F8FA, 0xFFDFE2E7, 0xFFC4C9D1), true),
    PEARL("Pearl", listOf(0xFFFFFBF5, 0xFFEDE3D6, 0xFFD8CBBB), true),
    ROSE_MILK("Rose Milk", listOf(0xFFFFF4F6, 0xFFF3D5DB, 0xFFDDB3BD), true),
    SAGE_MILK("Sage Milk", listOf(0xFFF4F8F3, 0xFFD3E2D1, 0xFFB2C8B0), true),
    GRAPHITE("Graphite", listOf(0xFF3A3F47, 0xFF23272E, 0xFF14171B), false),
    MIDNIGHT("Midnight", listOf(0xFF1B2440, 0xFF0F1526, 0xFF070A14), false),
    SYSTEM("System", emptyList(), false),
    PHOTO("My photo", emptyList(), false)
}

data class LauncherSettings(
    val config: RaizocherConfig = RaizocherConfig(),
    val motion: RaizocherMotionConfig = RaizocherMotionConfig(),
    val wallpaper: WallpaperPreset = WallpaperPreset.SILVER_MILK
)
