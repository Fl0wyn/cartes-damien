import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { DESTINATAIRE, ETAPES } from "@/lib/content";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col items-center justify-center px-5 py-16 text-center">
      <div className="animate-fade-up">
        <Mail className="mx-auto h-9 w-9 text-primary" />
        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.25em] text-primary/80">
          Une correspondance pour
        </p>
        <h1 className="mt-2 font-serif text-5xl italic text-gold-shimmer">
          {DESTINATAIRE}
        </h1>
        <p className="mx-auto mt-5 text-base leading-relaxed text-muted-foreground">
          4 cartes cachées. Suis-les dans l’ordre.
        </p>

        <div className="mt-8">
          <Button asChild size="lg" className="font-medium">
            <Link href="/carte/1">
              Commencer par la carte I
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Accès direct (pratique pour tester / générer les QR) */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {ETAPES.map((e) => (
            <Button
              key={e.numero}
              asChild
              variant="outline"
              size="sm"
              className="border-border/60 text-muted-foreground"
            >
              <Link href={`/carte/${e.numero}`}>{e.numero}</Link>
            </Button>
          ))}
        </div>
      </div>
    </main>
  );
}
