import React from 'react';

export default function Card({ title, value, subtitle, icon: Icon, className = '' }) {
  return (
    <div className={`bg-white rounded-2xl border border-[#dde0d6] p-5 shadow-[0_8px_28px_rgba(36,48,40,0.05)] ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7d867f]">{title}</span>
        {Icon && <div className="w-9 h-9 rounded-xl bg-[#edf1df] text-[#65751f] flex items-center justify-center"><Icon className="w-4 h-4" /></div>}
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-2xl font-semibold tracking-tight text-zinc-900">{value}</span>
      </div>
      {subtitle && <p className="text-[11px] text-zinc-400 mt-1">{subtitle}</p>}
    </div>
  );
}
