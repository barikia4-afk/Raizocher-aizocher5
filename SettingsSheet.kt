package com.raizocher.launcher.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Slider
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.raizocher.launcher.model.GlassStyleMode
import com.raizocher.launcher.model.IconShapeMode
import com.raizocher.launcher.model.LauncherSettings
import com.raizocher.launcher.model.PageTransitionStyle
import com.raizocher.launcher.model.WallpaperPreset
import kotlin.math.roundToInt

private fun pretty(e: Enum<*>): String =
    e.name.replace('_', ' ').lowercase().replaceFirstChar { it.uppercase() }

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun SettingsSheet(
    settings: LauncherSettings,
    onChange: (LauncherSettings) -> Unit,
    onPickPhoto: () -> Unit,
    onReset: () -> Unit,
    onDismiss: () -> Unit
) {
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    val cfg = settings.config
    val mo = settings.motion

    ModalBottomSheet(onDismissRequest = onDismiss, sheetState = sheetState) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 20.dp)
                .padding(bottom = 32.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Text("Launcher settings", style = MaterialTheme.typography.titleLarge)

            SectionTitle("Wallpaper")
            Row(
                modifier = Modifier.horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                WallpaperPreset.entries.forEach { p ->
                    WallpaperSwatch(
                        preset = p,
                        selected = settings.wallpaper == p,
                        onClick = {
                            if (p == WallpaperPreset.PHOTO) onPickPhoto()
                            else onChange(settings.copy(wallpaper = p))
                        }
                    )
                }
            }

            SectionTitle("Icons")
            Text("Columns: ${cfg.columnsCount}")
            Slider(
                value = cfg.columnsCount.toFloat(),
                onValueChange = { onChange(settings.copy(config = cfg.copy(columnsCount = it.roundToInt()))) },
                valueRange = 3f..6f,
                steps = 2
            )
            Text("Icon size: ${cfg.iconSizeDp} dp")
            Slider(
                value = cfg.iconSizeDp.toFloat(),
                onValueChange = { onChange(settings.copy(config = cfg.copy(iconSizeDp = it.roundToInt()))) },
                valueRange = 40f..72f
            )
            ChipRow(IconShapeMode.entries, cfg.iconShape) {
                onChange(settings.copy(config = cfg.copy(iconShape = it)))
            }
            SwitchRow("Show app names", cfg.showAppLabels) {
                onChange(settings.copy(config = cfg.copy(showAppLabels = it)))
            }

            SectionTitle("Dock glass")
            ChipRow(GlassStyleMode.entries, cfg.glassStyle) {
                onChange(settings.copy(config = cfg.copy(glassStyle = it)))
            }

            SectionTitle("Pages")
            ChipRow(PageTransitionStyle.entries, mo.pageTransitionStyle) {
                onChange(settings.copy(motion = mo.copy(pageTransitionStyle = it)))
            }
            SwitchRow("Loop pages (swipe forever)", mo.loopPagesEnabled) {
                onChange(settings.copy(motion = mo.copy(loopPagesEnabled = it)))
            }

            SectionTitle("Home screen")
            SwitchRow("Search bar", cfg.smartBrowserEnabled) {
                onChange(settings.copy(config = cfg.copy(smartBrowserEnabled = it)))
            }
            SwitchRow("Clock and date card", cfg.edgeWidgetEnabled) {
                onChange(settings.copy(config = cfg.copy(edgeWidgetEnabled = it)))
            }

            Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                OutlinedButton(onClick = onReset) { Text("Reset") }
                Button(onClick = onDismiss) { Text("Done") }
            }
        }
    }
}

@Composable
private fun SectionTitle(text: String) {
    Text(text, style = MaterialTheme.typography.titleSmall, color = MaterialTheme.colorScheme.primary)
}

@Composable
private fun SwitchRow(label: String, checked: Boolean, onChecked: (Boolean) -> Unit) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Text(label)
        Switch(checked = checked, onCheckedChange = onChecked)
    }
}

@Composable
private fun <T : Enum<T>> ChipRow(items: List<T>, selected: T, onSelect: (T) -> Unit) {
    Row(
        modifier = Modifier.horizontalScroll(rememberScrollState()),
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        items.forEach { item ->
            FilterChip(
                selected = item == selected,
                onClick = { onSelect(item) },
                label = { Text(pretty(item)) }
            )
        }
    }
}

@Composable
private fun WallpaperSwatch(preset: WallpaperPreset, selected: Boolean, onClick: () -> Unit) {
    val brush = if (preset.colors.isNotEmpty()) {
        Brush.linearGradient(preset.colors.map { Color(it) })
    } else {
        Brush.linearGradient(listOf(Color(0xFF8E9AAF), Color(0xFF5C6B80)))
    }
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Box(
            modifier = Modifier
                .size(56.dp)
                .clip(CircleShape)
                .background(brush)
                .border(
                    width = if (selected) 3.dp else 1.dp,
                    color = if (selected) MaterialTheme.colorScheme.primary else Color(0x33000000),
                    shape = CircleShape
                )
                .clickable(onClick = onClick),
            contentAlignment = Alignment.Center
        ) {
            if (preset == WallpaperPreset.PHOTO) Text("+", color = Color.White, fontSize = 22.sp)
        }
        Text(preset.label, fontSize = 11.sp, textAlign = TextAlign.Center, modifier = Modifier.padding(top = 4.dp))
    }
}
