"use client";

import { Info } from 'lucide-react';

export function AdBanner() {
  return (
    <div className="my-8 p-4 rounded-lg bg-gray-100 border border-gray-200 text-center text-sm text-gray-500">
      <div className="flex items-center justify-center gap-2 mb-1">
        <Info size={14} />
        <span>Espaço para Parceiros</span>
      </div>
      <p>Anuncie aqui produtos e serviços alinhados com a cura natural e a sabedoria ancestral.</p>
    </div>
  );
}
