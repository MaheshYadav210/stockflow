import React from 'react';

export default function PageHeader({ title, description, actions, children }) {
  return (
    <div className="pb-5 border-b border-[#dde0d6] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold text-[#1d261f] tracking-[-0.03em]">
          {title}
        </h1>
        {description && (
          <p className="text-xs text-zinc-500 mt-1 leading-normal">
            {description}
          </p>
        )}
      </div>
      {(actions || children) && (
        <div className="flex items-center gap-2.5 shrink-0">
          {actions}
          {children}
        </div>
      )}
    </div>
  );
}
