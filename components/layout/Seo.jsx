import Head from 'next/head'
import { useRouter } from 'next/router'

const SITE = 'https://grapheko.fr'
// Au-delà d'environ 60 caractères, Google coupe le titre dans ses résultats
export const TITLE_MAX = 60
const SUFFIX = ' | Grapheko'
// Au-delà d'environ 160 caractères, la description est coupée
export const DESC_MAX = 160
export const fitDesc = (...candidates) => candidates.find((d) => d.length <= DESC_MAX) || candidates[candidates.length - 1]
// Premier titre candidat qui tient dans la limite (le dernier sinon)
export const fitTitle = (...candidates) => candidates.find((t) => t.length <= TITLE_MAX) || candidates[candidates.length - 1]

export default function Seo({ title, description, jsonLd, noindex = false, image }) {
  const { asPath } = useRouter()
  // À la génération statique, l'accueil a pour chemin « /index » : on le ramène à « / »
  const path = asPath.split('?')[0].split('#')[0].replace(/\/index$/, '') || '/'
  // Le suffixe de marque n'est ajouté que s'il tient : Google affiche déjà le nom du site
  const fullTitle = !title ? 'Grapheko · Comprendre l’argent par les données'
    : title.length + SUFFIX.length <= TITLE_MAX ? title + SUFFIX : title
  if (process.env.NODE_ENV !== 'production') {
    if (title && title.length > TITLE_MAX) console.warn(`[seo] titre de ${title.length} caractères : ${title}`)
    if (description && (description.length > DESC_MAX || description.length < 70)) console.warn(`[seo] description de ${description.length} caractères : ${description}`)
  }
  const url = SITE + (path === '/' ? '' : path)
  return (
    <Head>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:site_name" content="Grapheko" />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image || `${SITE}/og.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      {noindex && <meta name="robots" content="noindex" />}
      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      )}
    </Head>
  )
}
