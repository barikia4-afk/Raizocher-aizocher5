package com.raizocher.launcher.core

import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.drawable.BitmapDrawable
import android.graphics.drawable.Drawable

object IconAndThemeEngine {
    private const val MAX_SIZE = 192

    fun drawableToBitmap(drawable: Drawable): Bitmap {
        if (drawable is BitmapDrawable && drawable.bitmap != null) return drawable.bitmap
        val w = drawable.intrinsicWidth.coerceIn(1, MAX_SIZE).let { if (drawable.intrinsicWidth <= 0) MAX_SIZE else it }
        val h = drawable.intrinsicHeight.coerceIn(1, MAX_SIZE).let { if (drawable.intrinsicHeight <= 0) MAX_SIZE else it }
        val bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(bmp)
        drawable.setBounds(0, 0, w, h)
        drawable.draw(canvas)
        return bmp
    }
}
