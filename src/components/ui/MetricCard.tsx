import React from 'react';
import { Card } from './Card';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: string;
  trendPositive?: boolean;
  icon?: React.ComponentType<{ className?: string }>;
  badgeText?: string;
  badgeColor?: string;
  className?: string;
  id?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  trend,
  trendPositive = true,
  icon: Icon,
  badgeText,
  badgeColor = 'text-emerald-800 bg-emerald-50 border-emerald-200 dark:text-emerald-300 dark:bg-emerald-950/60 dark:border-emerald-500/30',
  className = '',
  id,
}) => {
  return (
    <Card id={id} className={`flex flex-col justify-between ${className}`}>
      <div>
        <div className="flex items-center justify-between">
          <span className="ui-metric-title text-xs font-semibold">{title}</span>
          {Icon && (
            <div className="ui-metric-icon rounded-xl p-2">
              <Icon className="h-4 w-4" />
            </div>
          )}
        </div>

        <div className="mt-3 flex items-baseline gap-2 flex-wrap">
          <span className="ui-metric-value font-serif text-2xl font-bold">{value}</span>
          {badgeText && (
            <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-mono font-semibold border ${badgeColor}`}>
              {badgeText}
            </span>
          )}
        </div>

        {subtitle && <p className="ui-metric-subtitle mt-1 text-xs">{subtitle}</p>}
      </div>

      {trend && (
        <div className="ui-metric-trend mt-4 pt-2.5 border-t flex items-center gap-1.5 text-xs font-bold">
          <span className={trendPositive ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>{trend}</span>
        </div>
      )}
    </Card>
  );
};
