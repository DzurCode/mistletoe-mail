import { Suspense } from "react";
import { ChristmasExperience } from "@/features/christmas-game";
import { getRecipientByCode } from "@/features/christmas-game/server";
import { getWhatsAppNumber } from "@/lib/env";

interface HomePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

async function RecipientResolver({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const recipient = getRecipientByCode(params.to);
  const whatsappNumber = getWhatsAppNumber();

  return (
    <ChristmasExperience
      recipient={recipient}
      whatsappNumber={whatsappNumber}
    />
  );
}

function LoadingFallback() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-6 py-12">
      <div
        className="h-72 w-full max-w-sm rounded-3xl border border-snow/10 bg-night-card/60"
        aria-label="Cargando"
      />
    </main>
  );
}

export default function HomePage({ searchParams }: HomePageProps) {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <RecipientResolver searchParams={searchParams} />
    </Suspense>
  );
}
