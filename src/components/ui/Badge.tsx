import React from 'react';

export type BadgeVariant = 'emerald' | 'cyan' | 'amber' | 'indigo' | 'pink' | 'blue' | 'slate' | 'red';
export type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: React.ComponentType<{ className?: string }>;
  pulse?: boolean;
  className?: string;
  id?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'emerald',
  size = 'md',
  icon: Icon,
  pulse = false,
  className = '',
  id,
}) => {
  return (
    <span
      id={id}
      className={`ui-badge ui-badge--${variant} ui-badge--${size} ${className}`}
    >
      {pulse && (
        <span className="h-2 w-2 rounded-full bg-current animate-pulse" />
      )}
      {Icon && <Icon className="h-3.5 w-3.5 shrink-0" />}
      <span>{children}</span>
    </span>
  );
};
