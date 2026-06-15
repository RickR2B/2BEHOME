# 2BEHOME — Nieuw concept (prototype)

Een modern, conversie- en SEO-gericht herontwerp van 2behome.store als klikbaar prototype.
Pure HTML/CSS/JS — **geen build-stap nodig**, dus deployt zonder risico op Vercel.

## Pagina's
- `index.html` — homepage (hero, USP-balk, categorieën, bestsellers, merken, trust, duurzaamheid, reviews, SEO-tekst, FAQ, nieuwsbrief)
- `collections.html` — categoriepagina met filters, sortering en SEO-content
- `product.html` — productpagina met galerij, varianten, trust-blok, reviews en sticky koopbalk (mobiel)

> Productfoto's zijn placeholders ("design uploaden kan later"). Vervang de `.ph`-blokken later door echte beelden.

## Lokaal bekijken
Open `index.html` in je browser. Of met een simpele server:
```
npx serve .
```

## Deployen naar Vercel
**Optie A — via dashboard (makkelijkst)**
1. Push deze map naar een GitHub-repo.
2. Ga naar vercel.com → *Add New Project* → importeer de repo.
3. Framework preset: **Other** (statisch). Klik **Deploy**. Klaar.

**Optie B — via CLI**
```
npm i -g vercel
cd 2behome-vercel
vercel
```

## Design tokens (zie `assets/styles.css`)
- Navy `#14223D` · Honing-amber `#D98A23` · Warm canvas `#FBFAF7` · Sage `#5E8B7E`
- Fonts: **Bricolage Grotesque** (display) + **Inter** (body)

## Volgende stap
Dit prototype is de blauwdruk. De definitieve winkel bouw je in **Shopify** (Liquid),
met dezelfde structuur, kleuren, copy en componenten. Zie het bijgeleverde strategiedocument.
