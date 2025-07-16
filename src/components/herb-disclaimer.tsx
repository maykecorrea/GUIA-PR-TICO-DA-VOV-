"use client";

import React, { useState, useEffect } from 'react';
import type { Herb } from '@/lib/herbs';
import { getSafetyDisclaimer } from '@/ai/flows/safety-disclaimer';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { TriangleAlert } from 'lucide-react';

export function HerbDisclaimer({ herb }: { herb: Herb }) {
  const [disclaimer, setDisclaimer] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDisclaimer() {
      try {
        setLoading(true);
        const input = {
          herbName: herb.name,
          herbProperties: [
            ...(herb.therapeuticUses.gynecological || []),
            ...(herb.therapeuticUses.skin || []),
            ...(herb.therapeuticUses.nervousSystem || []),
            ...(herb.therapeuticUses.emotionalSystem || []),
            ...(herb.therapeuticUses.digestiveSystem || []),
          ].join(', '),
          activePrinciples: herb.activePrinciples.map(p => p.name).join(', '),
          traditionalUses: [
            ...(herb.spiritualUses.energeticCleansing || []),
            ...(herb.spiritualUses.psychicProtection || []),
            ...(herb.spiritualUses.emotionalHealing || []),
            ...(herb.spiritualUses.solarPlant || []),
          ].join(', '),
        };
        const result = await getSafetyDisclaimer(input);
        setDisclaimer(result.safetyDisclaimer);
      } catch (error) {
        console.error('Error fetching safety disclaimer:', error);
        setDisclaimer('Não foi possível carregar o aviso de segurança. Consulte sempre um profissional de saúde.');
      } finally {
        setLoading(false);
      }
    }

    fetchDisclaimer();
  }, [herb]);

  if (loading) {
    return (
        <Alert variant="destructive" className="bg-red-50 border-red-200 text-red-900">
            <TriangleAlert className="h-5 w-5 !text-red-700" />
            <AlertTitle className="font-headline text-xl text-red-700">Aviso Importante & Nível de Atenção</AlertTitle>
            <AlertDescription className="mt-2 space-y-2">
                <Skeleton className="h-4 w-full bg-red-200" />
                <Skeleton className="h-4 w-full bg-red-200" />
                <Skeleton className="h-4 w-2/3 bg-red-200" />
            </AlertDescription>
        </Alert>
    );
  }

  return (
    <Alert variant="destructive" className="bg-red-50 border-red-200 text-red-900">
        <TriangleAlert className="h-5 w-5 !text-red-700" />
        <AlertTitle className="font-headline text-xl text-red-700">Aviso Importante & Nível de Atenção</AlertTitle>
        <AlertDescription className="mt-2">
            {disclaimer}
        </AlertDescription>
    </Alert>
  );
}
