import React from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actionSlot?: React.ReactNode;
  className?: string;
  id?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  actionSlot,
  className = '',
  id,
}) => {
  return (
    <div id={id} className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 ${className}`}>
      <div>
        {eyebrow && (
          <span className="ui-section-eyebrow rounded-full px-3 py-1 text-xs font-bold inline-block mb-2 shadow-2xs">
            {eyebrow}
          </span>
        )}
        <h2 className="ui-section-title font-serif text-2xl sm:text-3xl font-bold tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="ui-section-description mt-1.5 text-xs sm:text-sm max-w-2xl leading-relaxed font-normal">
            {description}
          </p>
        )}
      </div>

      {actionSlot && <div className="shrink-0">{actionSlot}</div>}
    </div>
  );
};
