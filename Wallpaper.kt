package com.raizocher.launcher.ui

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.layout.ContentScale
import com.raizocher.launcher.model.WallpaperPreset

@Composable
fun WallpaperBackground(preset: WallpaperPreset, photo: ImageBitmap?) {
    when {
        preset == WallpaperPreset.SYSTEM -> Unit // transparent window shows the phone wallpaper
        preset == WallpaperPreset.PHOTO && photo != null ->
            Image(
                bitmap = photo,
                contentDescription = null,
                modifier = Modifier.fillMaxSize(),
                contentScale = ContentScale.Crop
            )
        else -> {
            val p = if (preset.colors.isEmpty()) WallpaperPreset.SILVER_MILK else preset
            Box(
                Modifier
                    .fillMaxSize()
                    .background(Brush.linearGradient(p.colors.map { Color(it) }))
            )
        }
    }
}
