# 🃏 Les Cartes d'un Ami — jeu de piste à QR codes

Un jeu de piste en **4 cartes postales physiques**, chacune avec un QR code.
Chaque QR ouvre une étape de l'histoire ; la 4ᵉ révèle un message final.

Construit avec **Next.js 16 (App Router) + Tailwind v4 + shadcn/ui**.

---

## 🚀 Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
```

- Accueil : `/`
- Cartes : `/carte/1`, `/carte/2`, `/carte/3`, `/carte/4`

## ✍️ Personnaliser le contenu

**Tout se passe dans un seul fichier : [`src/lib/content.ts`](src/lib/content.ts).**

1. Change `DESTINATAIRE` (le prénom).
2. Remplace tout ce qui est entre `[crochets]` par tes vrais souvenirs / private jokes.
3. Pour ajouter une **photo / vidéo / audio** à une carte :
   - mets `media: "image" | "video" | "audio"`,
   - renseigne `mediaUrl` :
     - **image / audio / vidéo locale** → dépose le fichier dans `public/` et mets `"/mon-fichier.jpg"`,
     - **vidéo YouTube/Vimeo** → colle l'URL d'intégration (`https://www.youtube.com/embed/XXXX`).
4. Le **message final** est l'objet `MESSAGE_FINAL` en bas du fichier.

> 💡 Le composant `src/components/media-block.tsx` gère automatiquement l'affichage selon le type de média.

## 📷 Générer les QR codes

```bash
# Avec ton URL de production (À FAIRE avant d'imprimer !)
npm run qr -- https://ton-site.vercel.app

# ou en local pour tester
npm run qr
```

→ Crée `public/qr/carte-1..4.png` **et** `.svg` (le SVG est idéal pour l'impression, net à toutes les tailles).
Chaque QR pointe vers `/carte/N`. Correction d'erreur niveau **H** : tu peux poser un petit logo/déco par-dessus le centre sans casser le scan.

## 🌐 Déployer (le plus simple : Vercel, gratuit)

1. Pousse ce dossier sur un repo GitHub.
2. Va sur [vercel.com](https://vercel.com) → *New Project* → importe le repo → *Deploy*.
3. Récupère l'URL (ex : `https://cartes-damien.vercel.app`).
4. **Régénère les QR avec cette URL** (`npm run qr -- <url>`), puis imprime.

Alternatives tout aussi simples : **Netlify**, **Cloudflare Pages**.

## 🖨️ Imprimer les cartes

- Templates de cartes postales : **Canva** (cherche « carte postale »).
- Colle le QR (`.svg`) au dos, ajoute le **texte imprimé** de chaque carte
  (garde un texte papier court et mystérieux — le mystère est sur le papier, la suite derrière le QR).
- Vieillis le papier (thé/café, faux tampons) pour l'effet « lettres retrouvées ».

## 🗂️ Structure

```
src/
  app/
    layout.tsx              # polices + métadonnées (noindex)
    page.tsx                # accueil
    carte/[numero]/page.tsx # les 4 étapes (statiques)
    globals.css             # thème nuit/parchemin/or
  components/
    media-block.tsx         # affichage image/vidéo/audio
    ui/                      # shadcn (button, card)
  lib/
    content.ts              # ⭐ TOUT LE CONTENU À ÉDITER
    utils.ts
scripts/
  generate-qr.mjs           # génération des QR
public/qr/                  # QR générés
```

## ✅ Checklist avant d'offrir

- [ ] Contenu rempli dans `content.ts` (plus aucun `[crochet]`)
- [ ] Médias déposés dans `public/` et testés
- [ ] Déployé en prod
- [ ] QR régénérés avec l'URL de prod
- [ ] **Chaque QR scanné depuis un vrai téléphone** ✨
- [ ] Cartes imprimées + cachées dans le bon ordre
