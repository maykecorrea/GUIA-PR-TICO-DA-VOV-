import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Beaker, BookOpen, Leaf } from "lucide-react";

export default function Loading() {
  return (
    <main className="container mx-auto px-4 py-8 lg:py-12 font-body">
      <div className="mb-8">
        <span className="flex items-center gap-2 text-primary/50 cursor-not-allowed">
          <ArrowLeft size={16} />
          Voltar para a Biblioteca
        </span>
      </div>

      <div className="grid md:grid-cols-5 gap-8 lg:gap-12 mb-12">
        <Skeleton className="md:col-span-2 aspect-1 w-full rounded-lg" />
        <div className="md:col-span-3">
          <Skeleton className="h-12 w-3/4 mb-4" />
          <Skeleton className="h-8 w-1/2 mb-6" />
          <div className="space-y-2 mb-6">
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-6 w-5/6" />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between border-b py-4">
              <span className="flex items-center font-headline text-lg text-primary"><Leaf className="mr-2 h-5 w-5" /> Propriedades Medicinais</span>
            </div>
            <div className="flex items-center justify-between border-b py-4">
              <span className="flex items-center font-headline text-lg text-primary"><Beaker className="mr-2 h-5 w-5" /> Princípios Ativos</span>
            </div>
            <div className="flex items-center justify-between border-b py-4">
              <span className="flex items-center font-headline text-lg text-primary"><BookOpen className="mr-2 h-5 w-5" /> Usos Tradicionais</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-12">
        <Skeleton className="h-32 w-full" />
      </div>
      
      <div>
        <Skeleton className="h-80 w-full" />
      </div>
    </main>
  );
}
