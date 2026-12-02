import React from 'react';
import { CameraPulseConfig, PulseColorPair } from '../types';

interface CameraPulseOverlayProps {
  config: CameraPulseConfig;
  active: boolean;
}

export const CameraPulseOverlay: React.FC<CameraPulseOverlayProps> = ({ config, active }) => {
  if (!config.enabledOnScreenLock || !active) return null;

  const isGreenRose = config.colorPair === PulseColorPair.GREEN_ROSE_RED;
  const primaryColor = isGreenRose ? '#00E676' : '#10B981';
  const secondaryColor = isGreenRose ? '#FF2E63' : '#F43F5E';

  return (
    <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-2 z-50 pointer-events-none">
      {/* Simulated Samsung camera cutout pulse dot */}
      <div 
        className="rounded-full animate-ping"
        style={{
          width: `${config.dotSizeDp}px`,
          height: `${config.dotSizeDp}px`,
          backgroundColor: primaryColor,
          animationDuration: `${config.pulseIntervalMs}ms`
        }}
      />
      <div 
        className="absolute rounded-full animate-pulse"
        style={{
          width: `${config.dotSizeDp + 4}px`,
          height: `${config.dotSizeDp + 4}px`,
          border: `2px solid ${secondaryColor}`,
          animationDuration: `${config.pulseIntervalMs * 1.2}ms`
        }}
      />
    </div>
  );
};
