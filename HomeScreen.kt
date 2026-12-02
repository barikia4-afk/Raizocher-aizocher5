package com.raizocher.launcher.ui

import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.systemBars
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.PagerDefaults
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.MoreVert
import androidx.compose.material.icons.filled.Search
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.raizocher.launcher.core.IconAndThemeEngine
import com.raizocher.launcher.model.AppItem
import com.raizocher.launcher.model.BrowserTopMenuAction
import com.raizocher.launcher.model.EdgeWidgetMode
import com.raizocher.launcher.model.GlassStyleMode
import com.raizocher.launcher.model.HomePage
import com.raizocher.launcher.model.IconMotionStyle
import com.raizocher.launcher.model.IconShapeMode
import com.raizocher.launcher.model.LabelBgStyle
import com.raizocher.launcher.model.PageTransitionStyle
import com.raizocher.launcher.model.RaizocherConfig
import com.raizocher.launcher.model.RaizocherMotionConfig
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import kotlin.math.abs
import kotlin.math.sin

private const val LOOP_PAGE_COUNT = 10_000

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun HomeScreen(
    pages: List<HomePage>,
    dockApps: List<AppItem>,
    config: RaizocherConfig,
    motion: RaizocherMotionConfig,
    searchQuery: String,
    onSearchQueryChange: (String) -> Unit,
    onSearchSubmit: () -> Unit,
    onAppClick: (AppItem) -> Unit,
    onOpenLauncherSettings: () -> Unit,
    onBrowserMenuAction: (BrowserTopMenuAction) -> Unit,
    isScreenLockedPulseActive: Boolean = false
) {
    val realCount = pages.size.coerceAtLeast(1)
    val loop = motion.loopPagesEnabled && realCount > 1
    val startPage = if (loop) (LOOP_PAGE_COUNT / 2) - ((LOOP_PAGE_COUNT / 2) % realCount) else 0
    val pagerState = rememberPagerState(
        initialPage = startPage,
        pageCount = { if (loop) LOOP_PAGE_COUNT else realCount }
    )
    var browserMenuExpanded by remember { mutableStateOf(false) }

    // TODO(RZ-19) [P2] Glass is only a tinted fill. For real frosted glass use RenderEffect blur (API 31+, Samsung One UI 4+)
    //  on a layer behind the dock/cards, with a plain-tint fallback below API 31. Wire config.glassIntensity.
    val glassSurfaceColor = when (config.glassStyle) {
        GlassStyleMode.OFF -> Color.Transparent
        GlassStyleMode.CLEAR -> Color.White.copy(alpha = (config.glassIntensity * 0.45f).coerceIn(0.05f, 0.35f))
        GlassStyleMode.DRY_GLASS -> Color.White.copy(alpha = config.glassIntensity.coerceIn(0.08f, 0.45f))
        GlassStyleMode.DROP_GLASS -> Color(0xFFB3E5FC).copy(alpha = (config.glassIntensity * 0.85f).coerceIn(0.08f, 0.40f))
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .combinedClickable(
                interactionSource = remember { MutableInteractionSource() },
                indication = null,
                onClick = {},
                onLongClick = onOpenLauncherSettings
            )
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .windowInsetsPadding(WindowInsets.systemBars)
                .imePadding()
                .padding(top = 8.dp, bottom = 8.dp, start = 12.dp, end = 12.dp)
        ) {
            if (config.smartBrowserEnabled) {
                Row(modifier = Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                    OutlinedTextField(
                        value = searchQuery,
                        onValueChange = onSearchQueryChange,
                        modifier = Modifier.weight(1f),
                        singleLine = true,
                        leadingIcon = { Icon(Icons.Default.Search, contentDescription = null) },
                        placeholder = { Text("Search apps, fonts, or web", fontSize = 13.sp) },
                        keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
                        keyboardActions = KeyboardActions(onSearch = { onSearchSubmit() })
                    )
                    Box {
                        IconButton(onClick = { browserMenuExpanded = true }) {
                            Icon(Icons.Default.MoreVert, contentDescription = "Menu", tint = Color(config.textColorHex))
                        }
                        DropdownMenu(
                            expanded = browserMenuExpanded,
                            onDismissRequest = { browserMenuExpanded = false }
                        ) {
                            BrowserTopMenuAction.entries.forEach { action ->
                                DropdownMenuItem(
                                    text = {
                                        Column {
                                            Text(action.title, fontWeight = FontWeight.SemiBold)
                                            Text(action.subtitle, fontSize = 11.sp)
                                        }
                                    },
                                    onClick = {
                                        browserMenuExpanded = false
                                        onBrowserMenuAction(action)
                                    }
                                )
                            }
                        }
                    }
                    IconButton(onClick = onOpenLauncherSettings) {
                        Icon(Icons.Default.Settings, contentDescription = "Settings", tint = Color(config.textColorHex))
                    }
                }
                Spacer(modifier = Modifier.height(8.dp))
            }

            if (config.edgeWidgetEnabled) {
                EdgeClockDateWeatherCard(config = config)
                Spacer(modifier = Modifier.height(10.dp))
            }

            HorizontalPager(
                state = pagerState,
                modifier = Modifier.weight(1f),
                flingBehavior = PagerDefaults.flingBehavior(
                    state = pagerState,
                    snapAnimationSpec = tween(
                        durationMillis = motion.pageTransitionSpeed.durationMs,
                        easing = FastOutSlowInEasing
                    )
                )
            ) { virtualIdx ->
                val page = pages.getOrNull(virtualIdx % realCount)
                val pageOffset = (pagerState.currentPage - virtualIdx) + pagerState.currentPageOffsetFraction

                Column(
                    modifier = Modifier
                        .fillMaxSize()
                        .graphicsLayer {
                            val a = abs(pageOffset).coerceIn(0f, 1f)
                            when (motion.pageTransitionStyle) {
                                PageTransitionStyle.CLASSIC -> Unit
                                PageTransitionStyle.WAVE -> {
                                    translationY = sin(pageOffset * Math.PI.toFloat()) * 48f
                                    alpha = 1f - a * 0.4f
                                }
                                PageTransitionStyle.CIRCULAR -> {
                                    val s = 1f - a * 0.18f
                                    scaleX = s
                                    scaleY = s
                                    rotationZ = pageOffset * -4f
                                    alpha = 1f - a * 0.5f
                                }
                            }
                        }
                ) {
                    if (page != null) {
                        Text(
                            text = page.title,
                            color = Color(config.textColorHex),
                            fontSize = (config.fontScaleSp + 1f).sp,
                            fontWeight = FontWeight.Medium,
                            modifier = Modifier.padding(horizontal = 6.dp, vertical = 4.dp)
                        )
                        LazyVerticalGrid(
                            columns = GridCells.Fixed(config.columnsCount.coerceIn(3, 6)),
                            contentPadding = PaddingValues(vertical = 4.dp),
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalArrangement = Arrangement.spacedBy(12.dp),
                            modifier = Modifier.fillMaxSize()
                        ) {
                            items(page.apps, key = { it.key }) { app ->
                                // TODO(RZ-04) [P1] Long-press drag & drop across pages: use motion.dragAndDropAcrossPagesEnabled, detectDragGesturesAfterLongPress,
                                //  auto-flip page at screen edges, then call RaizocherStateController.moveAppBetweenPages and persist (RZ-01).
                                // TODO(RZ-11) [P1] Long-press (when drag is off) should open the app context menu.
                                LauncherAppTile(app, config, motion) { onAppClick(app) }
                            }
                        }
                    }
                }
            }

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(vertical = 6.dp),
                horizontalArrangement = Arrangement.Center
            ) {
                val currentReal = pagerState.currentPage % realCount
                repeat(realCount) { idx ->
                    val selected = idx == currentReal
                    Box(
                        modifier = Modifier
                            .padding(horizontal = 3.dp)
                            .size(if (selected) 8.dp else 6.dp)
                            .clip(CircleShape)
                            .background(if (selected) Color(config.textColorHex) else Color(config.textColorHex).copy(alpha = 0.35f))
                    )
                }
            }

            if (dockApps.isNotEmpty()) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(22.dp))
                        .background(glassSurfaceColor)
                        .padding(horizontal = 10.dp, vertical = 8.dp),
                    horizontalArrangement = Arrangement.SpaceEvenly,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    dockApps.take(5).forEach { app ->
                        LauncherAppTile(app, config.copy(showAppLabels = false), motion) { onAppClick(app) }
                    }
                }
            }
        }

        // TODO(RZ-03) [P2] Nothing ever sets isScreenLockedPulseActive. A launcher cannot draw over the secure Samsung lock screen.
        //  Feasibility spike first. Options: (a) pulse on the home screen on ACTION_USER_PRESENT / charging / new notification,
        //  (b) overlay window (SYSTEM_ALERT_WINDOW) which will NOT show above keyguard. Position should come from
        //  window.decorView.rootWindowInsets.displayCutout (boundingRects) instead of offsetXFraction guesswork.
        CameraPulseOverlay(config = config.cameraPulse, active = isScreenLockedPulseActive)
    }
}

@Composable
private fun EdgeClockDateWeatherCard(config: RaizocherConfig) {
    val formatter = remember { SimpleDateFormat("EEE, MMM dd, yyyy • HH:mm", Locale.US) }
    // TODO(RZ-02) [P1] Clock is frozen at first composition. Recompute every minute (LaunchedEffect + delay loop,
    //  or a ACTION_TIME_TICK receiver). Also honour config.showEnglishWesternDate (currently unused).
    val formattedNow = remember { formatter.format(Date()) }
    val boxHeight = when (config.edgeWidgetSize) {
        EdgeWidgetMode.COMPACT -> 54.dp
        EdgeWidgetMode.MEDIUM -> 72.dp
        EdgeWidgetMode.LARGE -> 92.dp
    }

    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(boxHeight)
            .clip(RoundedCornerShape(18.dp))
            .background(Color(config.textColorHex).copy(alpha = 0.10f))
            .padding(horizontal = 14.dp),
        contentAlignment = Alignment.CenterStart
    ) {
        Column {
            Text(
                text = formattedNow,
                color = Color(config.textColorHex),
                fontSize = config.edgeTextScaleSp.sp,
                fontWeight = FontWeight.SemiBold,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
            if (config.showWeatherInEdge) {
                // TODO(RZ-02) [P1] Real weather: Open-Meteo (no API key) + coarse location permission, cache the result,
                //  show "unavailable" offline. Remove the hard-coded string.
                // PLACEHOLDER: static text. Replace with a real weather source.
                Text(
                    text = "Clear Sky • 28°C",
                    color = Color(config.textColorHex).copy(alpha = 0.85f),
                    fontSize = (config.edgeTextScaleSp - 3f).coerceAtLeast(11f).sp
                )
            }
        }
    }
}

@Composable
private fun LauncherAppTile(
    app: AppItem,
    config: RaizocherConfig,
    motion: RaizocherMotionConfig,
    onClick: () -> Unit
) {
    val shape: Shape = when (config.iconShape) {
        IconShapeMode.NATIVE -> RoundedCornerShape(14.dp)
        IconShapeMode.SQUARE -> RoundedCornerShape(4.dp)
        IconShapeMode.SQUIRCLE -> RoundedCornerShape(18.dp)
        IconShapeMode.CIRCLE -> CircleShape
    }

    val labelModifier = when (config.labelBgStyle) {
        LabelBgStyle.TRANSPARENT -> Modifier
        LabelBgStyle.SOLID_CUSTOM -> Modifier
            .clip(RoundedCornerShape(6.dp))
            .background(Color(config.labelBgColorHex))
            .padding(horizontal = 5.dp, vertical = 2.dp)
        LabelBgStyle.STRIPED_CUSTOM -> Modifier
            .clip(RoundedCornerShape(6.dp))
            .background(Color(config.labelBgColorHex).copy(alpha = 0.78f))
            .padding(horizontal = 5.dp, vertical = 2.dp)
    }

    val interaction = remember { MutableInteractionSource() }
    val pressed by interaction.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (pressed) 0.86f else 1f,
        animationSpec = when (motion.iconMotionStyle) {
            IconMotionStyle.CLASSIC_RELAXING -> tween(300, easing = FastOutSlowInEasing)
            IconMotionStyle.WATER_DROP -> spring(
                dampingRatio = Spring.DampingRatioMediumBouncy,
                stiffness = Spring.StiffnessLow
            )
            IconMotionStyle.SLOW_EASE -> tween(520, easing = FastOutSlowInEasing)
        },
        label = "icon_press_scale"
    )

    Column(
        modifier = Modifier
            .graphicsLayer { scaleX = scale; scaleY = scale }
            .clickable(interactionSource = interaction, indication = null, onClick = onClick)
            .padding(2.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        val bitmap = remember(app.key, app.icon) {
            IconAndThemeEngine.drawableToBitmap(app.icon).asImageBitmap()
        }
        Box(modifier = Modifier.size(config.iconSizeDp.dp).clip(shape)) {
            Image(bitmap = bitmap, contentDescription = app.label, modifier = Modifier.fillMaxSize())
        }
        if (config.showAppLabels) {
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = app.label,
                color = Color(config.textColorHex),
                fontSize = config.fontScaleSp.sp,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
                modifier = labelModifier
            )
        }
    }
}
