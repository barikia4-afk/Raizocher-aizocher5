package com.raizocher.launcher.ui

import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.unit.dp
import com.raizocher.launcher.model.CameraPulseConfig

@Composable
fun CameraPulseOverlay(config: CameraPulseConfig, active: Boolean) {
    if (!config.enabled || !active) return
    val transition = rememberInfiniteTransition(label = "camera_pulse")
    val pulseScale by transition.animateFloat(
        initialValue = 1f,
        targetValue = 1.8f,
        animationSpec = infiniteRepeatable(tween(900), RepeatMode.Reverse),
        label = "pulse_scale"
    )
    val pulseAlpha by transition.animateFloat(
        initialValue = 0.9f,
        targetValue = 0.2f,
        animationSpec = infiniteRepeatable(tween(900), RepeatMode.Reverse),
        label = "pulse_alpha"
    )
    BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
        val x = maxWidth * config.offsetXFraction - (config.sizeDp / 2).dp
        Box(
            modifier = Modifier
                .offset(x = x, y = config.offsetYDp.dp)
                .size(config.sizeDp.dp)
                .graphicsLayer {
                    scaleX = pulseScale
                    scaleY = pulseScale
                    this.alpha = pulseAlpha
                }
                .border(2.dp, Color(0xFF4FC3F7), CircleShape)
        )
    }
}
