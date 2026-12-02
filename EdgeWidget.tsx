import React, { useEffect, useState } from 'react';
import { EdgeWidgetMode, RaizocherConfig } from '../types';
import { CloudSun } from 'lucide-react';

interface EdgeWidgetProps {
  config: RaizocherConfig;
}

export const EdgeWidget: React.FC<EdgeWidgetProps> = ({ config }) => {
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric',
        hour: '2-digit', 
        minute: '2-digit' 
      };
      setTimeStr(now.toLocaleDateString('en-US', options).replace(',', ' •'));
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  if (!config.edgeWidgetEnabled) return null;

  const heightClass = 
    config.edgeWidgetSize === EdgeWidgetMode.COMPACT ? 'h-14' :
    config.edgeWidgetSize === EdgeWidgetMode.LARGE ? 'h-24' : 'h-18';

  return (
    <div 
      className={`w-full ${heightClass} rounded-2xl bg-black/30 backdrop-blur-md border border-white/10 px-4 flex flex-col justify-center shadow-lg transition-all duration-300`}
      style={{ color: `#${config.textColorHex.toString(16).padStart(8, '0').slice(2)}` }}
    >
      <div className="flex items-center justify-between">
        <div className="font-semibold tracking-wide" style={{ fontSize: `${config.edgeTextScaleSp}px` }}>
          {timeStr || 'Loading clock...'}
        </div>
        {config.showWeatherInEdge && (
          <div className="flex items-center gap-1.5 text-emerald-400 text-xs bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
            <CloudSun className="w-4 h-4 animate-pulse" />
            <span className="font-medium">Clear Sky • 28°C</span>
          </div>
        )}
      </div>
    </div>
  );
};
