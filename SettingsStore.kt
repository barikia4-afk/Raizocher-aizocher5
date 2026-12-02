package com.raizocher.launcher.core

import android.content.Context
import com.raizocher.launcher.model.GlassStyleMode
import com.raizocher.launcher.model.IconMotionStyle
import com.raizocher.launcher.model.IconShapeMode
import com.raizocher.launcher.model.LauncherSettings
import com.raizocher.launcher.model.PageTransitionSpeed
import com.raizocher.launcher.model.PageTransitionStyle
import com.raizocher.launcher.model.WallpaperPreset

/** Saves launcher settings so they survive restarts. */
class SettingsStore(context: Context) {
    private val sp = context.getSharedPreferences("raizocher_settings", Context.MODE_PRIVATE)

    private fun <E : Enum<E>> enumOf(key: String, def: E, values: Array<E>): E {
        val saved = sp.getString(key, null)
        return values.firstOrNull { it.name == saved } ?: def
    }

    fun load(): LauncherSettings {
        val d = LauncherSettings()
        val c = d.config
        val m = d.motion
        return LauncherSettings(
            config = c.copy(
                columnsCount = sp.getInt("columns", c.columnsCount),
                iconSizeDp = sp.getInt("iconSize", c.iconSizeDp),
                showAppLabels = sp.getBoolean("labels", c.showAppLabels),
                glassStyle = enumOf("glass", c.glassStyle, GlassStyleMode.values()),
                iconShape = enumOf("shape", c.iconShape, IconShapeMode.values()),
                edgeWidgetEnabled = sp.getBoolean("edgeWidget", c.edgeWidgetEnabled),
                smartBrowserEnabled = sp.getBoolean("searchBar", c.smartBrowserEnabled)
            ),
            motion = m.copy(
                loopPagesEnabled = sp.getBoolean("loop", m.loopPagesEnabled),
                pageTransitionStyle = enumOf("pageStyle", m.pageTransitionStyle, PageTransitionStyle.values()),
                pageTransitionSpeed = enumOf("pageSpeed", m.pageTransitionSpeed, PageTransitionSpeed.values()),
                iconMotionStyle = enumOf("iconMotion", m.iconMotionStyle, IconMotionStyle.values())
            ),
            wallpaper = enumOf("wallpaper", d.wallpaper, WallpaperPreset.values())
        )
    }

    fun save(s: LauncherSettings) {
        sp.edit()
            .putInt("columns", s.config.columnsCount)
            .putInt("iconSize", s.config.iconSizeDp)
            .putBoolean("labels", s.config.showAppLabels)
            .putString("glass", s.config.glassStyle.name)
            .putString("shape", s.config.iconShape.name)
            .putBoolean("edgeWidget", s.config.edgeWidgetEnabled)
            .putBoolean("searchBar", s.config.smartBrowserEnabled)
            .putBoolean("loop", s.motion.loopPagesEnabled)
            .putString("pageStyle", s.motion.pageTransitionStyle.name)
            .putString("pageSpeed", s.motion.pageTransitionSpeed.name)
            .putString("iconMotion", s.motion.iconMotionStyle.name)
            .putString("wallpaper", s.wallpaper.name)
            .apply()
    }
}
