import { notFound } from "next/navigation";
import { Compass, Sparkles } from "lucide-react";
import { ETAPES, MESSAGE_FINAL } from "@/lib/content";
import { MediaBlock } from "@/components/media-block";
import { Card, CardContent } from "@/components/ui/card";

export function generateStaticParams() {
  return ETAPES.map((e) => ({ numero: String(e.numero) }));
}

export default async function CartePage(props: PageProps<"/carte/[numero]">) {
  const { numero } = await props.params;
  const etape = ETAPES.find((e) => String(e.numero) === numero);

  if (!etape) notFound();

  const estDerniere = etape.indiceSuivant === null;

  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col px-4 py-8">
      {/* Progression */}
      <div className="mb-6 flex items-center justify-center gap-1.5 animate-fade-up">
        {ETAPES.map((e) => (
          <span
            key={e.numero}
            aria-hidden
            className={
              "h-1 rounded-full transition-all " +
              (e.numero === etape.numero
                ? "w-6 bg-primary"
                : e.numero < etape.numero
                  ? "w-3 bg-primary/50"
                  : "w-3 bg-border")
            }
          />
        ))}
      </div>

      <article className="flex flex-1 flex-col justify-center animate-fade-up">
        <p className="text-center font-mono text-[10px] uppercase tracking-[0.25em] text-primary/80">
          {etape.kicker}
        </p>
        <h1 className="mt-2 text-center font-serif text-2xl italic leading-tight text-foreground">
          {etape.titre}
        </h1>

        <MediaBlock etape={etape} />

        <div className="space-y-3 text-center text-base leading-relaxed text-foreground/90">
          {etape.paragraphes.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Indice vers la carte suivante */}
        {!estDerniere && etape.indiceSuivant && (
          <Card className="mt-6 border-primary/30 bg-primary/5">
            <CardContent className="flex gap-3 px-4 py-4">
              <Compass className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-primary/80">
                  Carte {etape.numero + 1}
                </p>
                <p className="mt-1 font-serif text-base italic text-foreground">
                  {etape.indiceSuivant}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Message final */}
        {estDerniere && <MessageFinal />}
      </article>
    </main>
  );
}

function MessageFinal() {
  const m = MESSAGE_FINAL;
  return (
    <div className="mt-6 animate-fade-up">
      <div className="mb-4 flex items-center justify-center gap-2 text-primary">
        <Sparkles className="h-4 w-4" />
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
          Le message
        </span>
        <Sparkles className="h-4 w-4" />
      </div>

      <Card className="border-primary/40 bg-card/80 backdrop-blur">
        <CardContent className="space-y-4 px-5 py-6">
          <p className="text-center font-serif text-lg italic text-gold-shimmer">
            “{m.vanneOuverture}”
          </p>

          <p className="text-base leading-relaxed text-foreground/90">
            {m.intro}
          </p>

          <ul className="space-y-2">
            {m.souvenirs.map((s, i) => (
              <li key={i} className="flex gap-2.5 text-foreground/90">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                <span className="text-base leading-relaxed">{s}</span>
              </li>
            ))}
          </ul>

          <p className="border-l-2 border-primary/60 pl-3 font-serif text-lg italic leading-relaxed text-foreground">
            {m.phraseSincere}
          </p>

          <p className="text-base leading-relaxed text-foreground/80">
            {m.clinOeilFinal}
          </p>

          <p className="pt-1 text-right font-serif text-base italic text-primary">
            {m.signature}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
