import Image from "next/image";
import type { Etape } from "@/lib/content";

/**
 * Affiche le média principal d'une carte selon son type.
 * - image : <Image> Next (déposer le fichier dans /public)
 * - video : iframe (YouTube/Vimeo) ou <video> si fichier local
 * - audio : <audio controls>
 * - texte : rien (les paragraphes suffisent)
 */
export function MediaBlock({ etape }: { etape: Etape }) {
  const { media, mediaUrl, mediaLegende } = etape;

  if (!mediaUrl || media === "texte") return null;

  const isEmbed =
    media === "video" &&
    /youtube\.com|youtu\.be|vimeo\.com|player\./.test(mediaUrl);

  return (
    <figure className="my-5 animate-fade-up">
      <div className="overflow-hidden rounded-lg border border-border bg-secondary/40 shadow-xl shadow-black/40">
        {media === "image" && (
          <Image
            src={mediaUrl}
            alt={mediaLegende || "Carte postale"}
            width={1200}
            height={850}
            sizes="(max-width: 420px) 100vw, 384px"
            className="h-auto w-full"
            priority
          />
        )}

        {media === "video" &&
          (isEmbed ? (
            <div className="relative aspect-video w-full">
              <iframe
                src={mediaUrl}
                title="Vidéo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
          ) : (
            // eslint-disable-next-line jsx-a11y/media-has-caption
            <video controls className="w-full" src={mediaUrl} />
          ))}

        {media === "audio" && (
          <div className="p-6">
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <audio controls className="w-full" src={mediaUrl} />
          </div>
        )}
      </div>

      {mediaLegende && (
        <figcaption className="mt-3 text-center font-serif text-sm italic text-muted-foreground">
          {mediaLegende}
        </figcaption>
      )}
    </figure>
  );
}
