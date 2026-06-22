/**
 * ============================================================
 *  CONTENU DU JEU DE PISTE — « Les Cartes d'un Ami »
 * ============================================================
 *  C'est LE seul fichier à éditer pour personnaliser le jeu.
 *  Remplace tout ce qui est entre [crochets] par tes vrais
 *  souvenirs, private jokes, lieux, etc.
 *
 *  - Chaque QR code doit pointer vers /carte/1, /carte/2, ...
 *  - L'étape 4 affiche le MESSAGE FINAL (cf. plus bas).
 * ============================================================
 */

export const DESTINATAIRE = "Damien";

export type Etape = {
  /** numéro de la carte (1 à 4) */
  numero: number;
  /** petit mot affiché dans l'en-tête (kicker) */
  kicker: string;
  /** titre de l'étape */
  titre: string;
  /**
   * Type de média principal derrière le QR.
   * "texte" | "audio" | "image" | "video"
   */
  media: "texte" | "audio" | "image" | "video";
  /** URL du média (YouTube non répertorié, Drive, /public...). Laisse "" si pas de média. */
  mediaUrl?: string;
  /** légende optionnelle sous le média */
  mediaLegende?: string;
  /** Les paragraphes du contenu, dans l'ordre. */
  paragraphes: string[];
  /** L'indice pour trouver la carte suivante (affiché en encart). null sur la dernière. */
  indiceSuivant: string | null;
};

export const ETAPES: Etape[] = [
  {
    numero: 1,
    kicker: "Carte I — Juan-les-Pins",
    titre: "Salut, c'est qui ?",
    media: "image",
    mediaUrl: "/1.jpg",
    mediaLegende: "Juan-les-Pins. Cette classe.",
    paragraphes: [
      `La chasse commence, ${DESTINATAIRE}.`,
      `3 autres cartes sont cachées. À toi de les trouver.`,
    ],
    indiceSuivant: `Là où tu ranges [le truc inutile que tu gardes].`,
  },
  {
    numero: 2,
    kicker: "Carte II — Port Gallice",
    titre: "Un endroit incroyable",
    media: "image",
    mediaUrl: "/2.jpg",
    mediaLegende: "Concentre-toi sur les bateaux.",
    paragraphes: [
      `Bon, ok. Pas si incroyable.`,
      `Mais ça m'a rappelé [souvenir].`,
    ],
    indiceSuivant: `Énigme : [question]. Cherche [indice].`,
  },
  {
    numero: 3,
    kicker: "Carte III — Antibes",
    titre: "Un truc à te dire",
    media: "image",
    mediaUrl: "/3.jpg",
    mediaLegende: "On était un peu comme eux, non ?",
    paragraphes: [
      `Un vrai, cette fois.`,
      `[Une phrase sincère, courte].`,
    ],
    indiceSuivant: `Dernière carte : [lieu qui compte].`,
  },
  {
    numero: 4,
    kicker: "Carte IV — Côte d'Azur",
    titre: "C'était moi.",
    media: "image",
    mediaUrl: "/4.jpg",
    mediaLegende: "Forcément.",
    paragraphes: [
      `4 cartes pour ça.`,
      `Tu les valais bien.`,
    ],
    indiceSuivant: null, // dernière carte : pas d'indice, on affiche le message final
  },
];

/**
 * ============================================================
 *  LE MESSAGE FINAL (affiché sur /carte/4, après les paragraphes)
 * ============================================================
 */
export const MESSAGE_FINAL = {
  vanneOuverture: "Si tu pleures, je nie tout.",
  intro: `Juste un truc, ${DESTINATAIRE} :`,
  souvenirs: [
    "[Souvenir n°1]",
    "[Souvenir n°2]",
    "[Souvenir n°3]",
  ],
  phraseSincere: "[Ta phrase sincère — une seule.]",
  clinOeilFinal: "Et pour [le truc] : ton secret est en sécurité.",
  signature: "— [Ton prénom]",
};
