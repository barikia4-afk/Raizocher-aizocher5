package com.raizocher.launcher

import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import android.os.Bundle
import android.view.HapticFeedbackConstants
import androidx.activity.ComponentActivity
import androidx.activity.addCallback
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.core.view.WindowCompat
import com.raizocher.launcher.core.SettingsStore
import com.raizocher.launcher.model.AppItem
import com.raizocher.launcher.model.BrowserTopMenuAction
import com.raizocher.launcher.model.HomePage
import com.raizocher.launcher.model.LauncherSettings
import com.raizocher.launcher.model.WallpaperPreset
import com.raizocher.launcher.ui.HomeScreen
import com.raizocher.launcher.ui.SettingsSheet
import com.raizocher.launcher.ui.WallpaperBackground
import java.io.File
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

private class LoadedPhoto(val bitmap: ImageBitmap, val isLight: Boolean)

class MainActivity : ComponentActivity() {

    private lateinit var store: SettingsStore

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        store = SettingsStore(this)
        WindowCompat.setDecorFitsSystemWindows(window, false)
        // A launcher stays on the home screen when Back is pressed. Pages change by swiping.
        onBackPressedDispatcher.addCallback(this) { }
        setContent { LauncherRoot() }
    }

    @Composable
    private fun LauncherRoot() {
        var settings by remember { mutableStateOf(store.load()) }
        var showSettings by remember { mutableStateOf(false) }
        var photoVersion by remember { mutableIntStateOf(0) }
        var query by remember { mutableStateOf("") }
        val scope = rememberCoroutineScope()

        val update: (LauncherSettings) -> Unit = {
            settings = it
            store.save(it)
        }

        val photo by produceState<LoadedPhoto?>(null, photoVersion) {
            value = withContext(Dispatchers.IO) { loadPhoto() }
        }

        val picker = rememberLauncherForActivityResult(ActivityResultContracts.PickVisualMedia()) { uri ->
            if (uri != null) {
                scope.launch {
                    val ok = withContext(Dispatchers.IO) { copyPhoto(uri) }
                    if (ok) {
                        photoVersion++
                        update(settings.copy(wallpaper = WallpaperPreset.PHOTO))
                    }
                }
            }
        }

        val wallpaper = if (settings.wallpaper == WallpaperPreset.PHOTO && photo == null)
            WallpaperPreset.SILVER_MILK else settings.wallpaper
        val light = if (wallpaper == WallpaperPreset.PHOTO) (photo?.isLight ?: true) else wallpaper.isLight
        val textColor = if (light) 0xFF1B1F24.toInt() else 0xFFFFFFFF.toInt()
        val config = settings.config.copy(textColorHex = textColor)

        SideEffect {
            WindowCompat.getInsetsController(window, window.decorView).apply {
                isAppearanceLightStatusBars = light
                isAppearanceLightNavigationBars = light
            }
        }

        val apps by produceState(initialValue = emptyList<AppItem>()) {
            value = withContext(Dispatchers.Default) { loadLaunchableApps() }
        }
        val dock = remember(apps) { pickDock(apps) }
        val dockKeys = remember(dock) { dock.map { it.key }.toSet() }
        val pages = remember(apps, query) {
            val filtered = apps.filter { it.key !in dockKeys }
                .filter { query.isBlank() || it.label.contains(query, ignoreCase = true) }
            buildPages(filtered)
        }

        val openSettings = {
            window.decorView.performHapticFeedback(HapticFeedbackConstants.LONG_PRESS)
            showSettings = true
        }

        Box(Modifier.fillMaxSize()) {
            WallpaperBackground(preset = wallpaper, photo = photo?.bitmap)
            HomeScreen(
                pages = pages,
                dockApps = dock,
                config = config,
                motion = settings.motion,
                searchQuery = query,
                onSearchQueryChange = { query = it },
                onSearchSubmit = { openWebSearch(query) },
                onAppClick = { launchApp(it) },
                onOpenLauncherSettings = openSettings,
                onBrowserMenuAction = { action ->
                    when (action) {
                        BrowserTopMenuAction.SEARCH_WEB -> openWebSearch(query)
                        BrowserTopMenuAction.LAUNCHER_SETTINGS -> openSettings()
                    }
                }
            )
        }

        if (showSettings) {
            SettingsSheet(
                settings = settings,
                onChange = update,
                onPickPhoto = {
                    picker.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly))
                },
                onReset = { update(LauncherSettings()) },
                onDismiss = { showSettings = false }
            )
        }
    }

    private fun photoFile() = File(filesDir, "wallpaper.jpg")

    private fun copyPhoto(uri: Uri): Boolean = runCatching {
        contentResolver.openInputStream(uri)?.use { input ->
            photoFile().outputStream().use { out -> input.copyTo(out) }
        } != null
    }.getOrDefault(false)

    private fun loadPhoto(): LoadedPhoto? {
        val f = photoFile()
        if (!f.exists()) return null
        val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        BitmapFactory.decodeFile(f.path, bounds)
        var sample = 1
        while (bounds.outWidth / sample > 2048 || bounds.outHeight / sample > 2048) sample *= 2
        val bmp = BitmapFactory.decodeFile(f.path, BitmapFactory.Options().apply { inSampleSize = sample })
            ?: return null
        val tiny = Bitmap.createScaledBitmap(bmp, 8, 8, true)
        var sum = 0.0
        for (x in 0 until 8) for (y in 0 until 8) {
            val c = tiny.getPixel(x, y)
            val r = (c shr 16) and 0xFF
            val g = (c shr 8) and 0xFF
            val b = c and 0xFF
            sum += 0.299 * r + 0.587 * g + 0.114 * b
        }
        return LoadedPhoto(bmp.asImageBitmap(), isLight = (sum / 64.0) > 150.0)
    }

    private fun loadLaunchableApps(): List<AppItem> {
        val intent = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
        @Suppress("DEPRECATION")
        return packageManager.queryIntentActivities(intent, 0)
            .filter { it.activityInfo.packageName != packageName }
            .distinctBy { it.activityInfo.packageName }
            .map {
                AppItem(
                    key = it.activityInfo.packageName,
                    label = it.loadLabel(packageManager).toString(),
                    icon = it.loadIcon(packageManager)
                )
            }
            .sortedBy { it.label.lowercase() }
    }

    private fun pickDock(apps: List<AppItem>): List<AppItem> {
        val hints = listOf("dialer", "messag", "camera", "chrome", "browser")
        return hints.mapNotNull { h -> apps.firstOrNull { it.key.contains(h, ignoreCase = true) } }
            .distinctBy { it.key }
            .take(5)
    }

    private fun buildPages(apps: List<AppItem>): List<HomePage> {
        fun has(a: AppItem, vararg words: String) =
            words.any { a.key.contains(it, true) || a.label.contains(it, true) }

        val groups = linkedMapOf(
            "Code & Dev" to { a: AppItem -> has(a, "termux", "github", "code", "git", "shizuku", "terminal") },
            "Stores" to { a: AppItem -> has(a, "play store", "vending", "galaxy store", "fdroid", "f-droid", "store") },
            "Studio & Icons" to { a: AppItem -> has(a, "icon", "theme", "font", "studio", "wallpaper") },
            "Video" to { a: AppItem -> has(a, "video", "youtube", "netflix", "player") },
            "Music & Audio" to { a: AppItem -> has(a, "music", "spotify", "audio", "podcast", "radio") }
        )
        val remaining = apps.toMutableList()
        val pages = mutableListOf<HomePage>()
        for ((title, match) in groups) {
            val hit = remaining.filter(match)
            if (hit.isNotEmpty()) {
                pages += HomePage(title, hit)
                remaining.removeAll(hit.toSet())
            }
        }
        remaining.chunked(24).forEachIndexed { i, chunk ->
            pages += HomePage(if (i == 0) "Apps & Tools" else "Apps & Tools ${i + 1}", chunk)
        }
        return pages
    }

    private fun launchApp(app: AppItem) {
        packageManager.getLaunchIntentForPackage(app.key)?.let { startActivity(it) }
    }

    private fun openWebSearch(q: String) {
        if (q.isBlank()) return
        val uri = Uri.parse("https://www.google.com/search?q=" + Uri.encode(q))
        startActivity(Intent(Intent.ACTION_VIEW, uri))
    }
}
