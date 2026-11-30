// /llms.txt : résumé du site pour les moteurs de réponse (ChatGPT, Perplexity, Claude…).
// Format proposé sur llmstxt.org : titre, résumé, puis listes de liens commentés.
import { ASSETS } from '../lib/assets'
import { TERMS } from '../lib/content/glossary'
import { ARTICLES } from '../lib/content/articles'
import { QUIZZES } from '../lib/content/quizzes'
import { VERSUS } from '../lib/content/versus'

const SITE = 'https://grapheko.fr'

function build() {
  return `# Grapheko

> Média éducatif français sur la Bourse, la crypto et l’épargne. Simulateurs sur données de marché réelles converties en euros, fiches marché avec performances et pires baisses historiques, glossaire avec chiffres réglementaires à jour (France, 2026). Aucun conseil en investissement personnalisé.

Les chiffres des fiches et simulateurs sont recalculés automatiquement à partir des clôtures mensuelles. Les indices sont des indices de prix (hors dividendes). Les cryptos du bandeau sont en temps réel ; les indices et l’or sont différés d’au moins 15 minutes.

## Simulateurs
- [Simulateur DCA rétroactif](${SITE}/simulateurs/dca/msci-world): rejoue un investissement mensuel sur de vrais cours historiques
- [Et si j’avais investi 1 000 € ?](${SITE}/simulateurs/si-j-avais-investi/bitcoin): valeur actuelle, rendement annuel et pire baisse d’un investissement unique, actif par actif, avec un tableau à 1, 3, 5, 10, 15 et 20 ans
- [Intérêts composés](${SITE}/simulateurs/interets-composes): capital futur avec versements mensuels
- [Coût des frais](${SITE}/simulateurs/frais): écart en euros entre deux niveaux de frais annuels
- [Rendement réel](${SITE}/simulateurs/rendement-reel): placement face à l’inflation
- [Économie d’impôt PER](${SITE}/simulateurs/per): impôt économisé par un versement sur un plan d’épargne retraite, barème 2026, quotient familial et décote inclus, impôt à la sortie
- [Flat tax ou barème](${SITE}/simulateurs/flat-tax-ou-bareme): PFU à 31,4 % ou option pour le barème sur dividendes, intérêts et plus-values, avec abattement de 40 % et CSG déductible
- [Test d’éligibilité LEP](${SITE}/simulateurs/eligibilite-lep): plafonds 2026 de revenu fiscal de référence selon les parts et le lieu de vie, gain face au Livret A

## Marchés (performances en euros, pire baisse historique, FAQ chiffrée)
- [Étude : chutes des marchés et temps de rattrapage](${SITE}/marches/chutes-historiques): plus fortes chutes de chaque actif, chute et temps de retour au sommet pendant la crise de 2008, le Covid et 2022, part des périodes de 1, 5 et 10 ans terminées en hausse ; en euros, clôtures mensuelles, mise à jour chaque mois, données en CSV
${ASSETS.map((a) => `- [${a.name}](${SITE}/marches/${a.slug}): ${a.intro.split('. ')[0]}.`).join('\n')}

## Glossaire
${TERMS.map((t) => `- [${t.term}](${SITE}/glossaire/${t.slug}): ${t.short}`).join('\n')}

## Calendrier
- [Calendrier fiscal et financier](${SITE}/calendrier): décisions BCE et Fed, révisions du Livret A, impôts, jours de fermeture de la Bourse, avec flux agenda ${SITE}/calendrier.ics

## Comparatifs
- [Courtiers PEA : frais de courtage comparés](${SITE}/comparatifs/courtiers-pea): Bourse Direct, BoursoBank, Fortuneo, Trade Republic, grilles officielles vérifiées, calculateur du coût annuel
- [Assurances-vie en ligne : frais et fonds en euros](${SITE}/comparatifs/assurance-vie): Linxea Spirit 2, Lucya Cardif, Placement-direct Vie, BoursoVie, Fortuneo Vie, frais, rendements 2025 des fonds en euros, calculateur du coût des frais
- [Plateformes crypto agréées MiCA : frais comparés](${SITE}/comparatifs/plateformes-crypto): Bitvavo, Bitpanda, Kraken, Revolut, Coinhouse, Coinbase, agrément vérifié sur la liste blanche de l'AMF, frais d'achat simple et en carnet d'ordres
- [Banques en ligne et néobanques](${SITE}/comparatifs/banques-en-ligne): BoursoBank, Fortuneo, Hello bank!, Monabanq, N26, Revolut, Nickel, Trade Republic, frais et conditions vérifiés

## Face à face (deux notions comparées)
${VERSUS.map((v) => `- [${v.title}](${SITE}/comparer/${v.slug}): ${v.description}`).join('\n')}

## Quiz
${QUIZZES.map((q) => `- [${q.title}](${SITE}/quiz/${q.slug}): ${q.teaser}`).join('\n')}

## Articles
${ARTICLES.map((a) => `- [${a.title}](${SITE}/blog/${a.slug}): ${a.description}`).join('\n')}

## Optional
- [Mentions légales](${SITE}/mentions-legales)
- [Contact](${SITE}/contact)
`
}

export default function Llms() { return null }

export async function getServerSideProps({ res }) {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate')
  res.write(build())
  res.end()
  return { props: {} }
}
