import { priceFmt } from './format'

// ══════════════════════════════════════════════════════════════
// Catalogue des actifs suivis par Grapheko.
// Ajouter un actif ici (avec `added` = date de mise en ligne, pour le sitemap) crée automatiquement :
//   /marches/<slug>, /simulateurs/dca/<slug> et /simulateurs/si-j-avais-investi/<slug>
// ══════════════════════════════════════════════════════════════

export const ASSETS = [
  {
    slug: 'bitcoin',
    name: 'Bitcoin',
    short: 'BTC',
    kind: 'crypto',
    currency: 'USD',
    yahoo: 'BTC-USD',
    binance: 'BTCUSDT',
    live: { type: 'crypto', symbol: 'BTC' },
    note: 'Cours en dollars converti en euros au taux de change de fin de mois.',
    intro:
      "Première cryptomonnaie, lancée en 2009. Son offre est plafonnée à 21 millions d'unités, ce qui alimente son image de réserve de valeur numérique. C'est aussi l'un des actifs les plus volatils qu'un particulier puisse acheter : des baisses de plus de 70 % ont déjà eu lieu plusieurs fois.",
    points: [
      'Volatilité très élevée : un DCA lisse le prix d’entrée mais pas le risque.',
      'Aucun revenu (ni dividende ni intérêt) : la performance vient uniquement du prix.',
      'Fiscalité française des plus-values crypto : flat tax de 31,4 % en 2026.',
    ],
    related: ['blockchain', 'volatilite', 'dca', 'drawdown'],
  },
  {
    slug: 'ethereum',
    name: 'Ethereum',
    short: 'ETH',
    kind: 'crypto',
    currency: 'USD',
    yahoo: 'ETH-USD',
    binance: 'ETHUSDT',
    live: { type: 'crypto', symbol: 'ETH' },
    note: 'Cours en dollars converti en euros au taux de change de fin de mois.',
    intro:
      "Blockchain programmable lancée en 2015, sur laquelle tournent des applications (smart contracts, finance décentralisée, stablecoins). L'ether (ETH) sert à payer les transactions du réseau. Depuis 2022, le réseau fonctionne en preuve d'enjeu (proof of stake).",
    points: [
      'Historique plus court que le Bitcoin, et des baisses tout aussi violentes.',
      'Le staking permet de percevoir une rémunération, avec des risques propres.',
      'Fiscalité française des plus-values crypto : flat tax de 31,4 % en 2026.',
    ],
    related: ['smart-contract', 'staking', 'blockchain', 'volatilite'],
  },
  {
    slug: 'solana',
    name: 'Solana',
    short: 'SOL',
    kind: 'crypto',
    currency: 'USD',
    yahoo: 'SOL-USD',
    binance: 'SOLUSDT',
    live: { type: 'crypto', symbol: 'SOL' },
    note: 'Cours en dollars converti en euros au taux de change de fin de mois.',
    intro:
      "Blockchain conçue pour des transactions rapides et peu chères, lancée en 2020. Historique court, capitalisation plus faible que Bitcoin ou Ethereum : c'est un actif nettement plus spéculatif.",
    points: [
      'Historique court (cotations depuis 2020) : les backtests sont peu représentatifs.',
      'A perdu plus de 90 % de sa valeur entre fin 2021 et fin 2022.',
      'Fiscalité française des plus-values crypto : flat tax de 31,4 % en 2026.',
    ],
    related: ['blockchain', 'volatilite', 'drawdown'],
  },
  {
    slug: 'xrp',
    name: 'XRP',
    short: 'XRP',
    kind: 'crypto',
    currency: 'USD',
    yahoo: 'XRP-USD',
    binance: 'XRPUSDT',
    live: { type: 'crypto', symbol: 'XRP' },
    featured: false,
    note: 'Cours en dollars converti en euros au taux de change de fin de mois.',
    intro:
      'Jeton du XRP Ledger, une blockchain lancée en 2012 pour les paiements et transferts internationaux rapides. Il est étroitement associé à l’entreprise Ripple, qui détient une part importante de l’offre totale de 100 milliards de jetons, créés dès le lancement.',
    points: [
      'A perdu plus de 90\xa0% de sa valeur entre son sommet de janvier 2018 et 2020.',
      'Une grande partie de l’offre est détenue par Ripple, ce qui pèse sur le marché quand elle est vendue.',
      'Fiscalité française des plus-values crypto : flat tax de 31,4\xa0% en 2026.',
    ],
    related: ['blockchain', 'volatilite', 'drawdown', 'mica'],
  },
  {
    slug: 'bnb',
    name: 'BNB',
    short: 'BNB',
    kind: 'crypto',
    currency: 'USD',
    yahoo: 'BNB-USD',
    binance: 'BNBUSDT',
    live: { type: 'crypto', symbol: 'BNB' },
    featured: false,
    note: 'Cours en dollars converti en euros au taux de change de fin de mois.',
    intro:
      'Jeton de l’écosystème Binance, lancé en 2017. Il sert à payer des frais réduits sur la plateforme et les transactions de la BNB Chain. Binance en détruit régulièrement une partie pour réduire l’offre en circulation.',
    points: [
      'Valeur très liée à la santé et à la situation réglementaire d’une seule entreprise, Binance.',
      'Les destructions de jetons sont décidées par l’émetteur, pas par un protocole indépendant.',
      'Fiscalité française des plus-values crypto : flat tax de 31,4\xa0% en 2026.',
    ],
    related: ['blockchain', 'volatilite', 'mica', 'drawdown'],
  },
  {
    slug: 'tron',
    name: 'TRON',
    short: 'TRX',
    kind: 'crypto',
    currency: 'USD',
    yahoo: 'TRX-USD',
    binance: 'TRXUSDT',
    live: { type: 'crypto', symbol: 'TRX' },
    featured: false,
    note: 'Cours en dollars converti en euros au taux de change de fin de mois.',
    intro:
      'Blockchain lancée en 2017 par Justin Sun. Elle est surtout utilisée pour transférer des stablecoins, en particulier l’USDT, grâce à des frais faibles. Le TRX sert à payer ces transactions.',
    points: [
      'Usage fortement concentré sur les transferts de stablecoins.',
      'Gouvernance et développement très liés à son fondateur.',
      'Fiscalité française des plus-values crypto : flat tax de 31,4\xa0% en 2026.',
    ],
    related: ['blockchain', 'stablecoin', 'volatilite'],
  },
  {
    slug: 'dogecoin',
    name: 'Dogecoin',
    short: 'DOGE',
    kind: 'crypto',
    currency: 'USD',
    yahoo: 'DOGE-USD',
    binance: 'DOGEUSDT',
    live: { type: 'crypto', symbol: 'DOGE' },
    featured: false,
    note: 'Cours en dollars converti en euros au taux de change de fin de mois.',
    intro:
      'Cryptomonnaie créée en 2013 comme une plaisanterie, inspirée d’un mème de chien Shiba Inu. Elle n’a pas de plafond d’offre : de nouveaux jetons sont créés en continu, environ 5 milliards par an.',
    points: [
      'Offre illimitée : l’émission continue dilue les détenteurs, contrairement au Bitcoin.',
      'Prix très sensible aux réseaux sociaux ; a perdu plus de 90\xa0% entre mai 2021 et 2022.',
      'Fiscalité française des plus-values crypto : flat tax de 31,4\xa0% en 2026.',
    ],
    related: ['volatilite', 'drawdown', 'blockchain'],
  },
  {
    slug: 'cardano',
    name: 'Cardano',
    short: 'ADA',
    kind: 'crypto',
    currency: 'USD',
    yahoo: 'ADA-USD',
    binance: 'ADAUSDT',
    live: { type: 'crypto', symbol: 'ADA' },
    featured: false,
    note: 'Cours en dollars converti en euros au taux de change de fin de mois.',
    intro:
      'Blockchain en preuve d’enjeu lancée en 2017, cofondée par Charles Hoskinson, l’un des cofondateurs d’Ethereum. Elle met en avant une approche fondée sur la recherche universitaire. L’offre d’ADA est plafonnée à 45 milliards.',
    points: [
      'A perdu plus de 90\xa0% entre son sommet de septembre 2021 et 2023.',
      'L’ADA peut être délégué en staking sans être bloqué.',
      'Fiscalité française des plus-values crypto : flat tax de 31,4\xa0% en 2026.',
    ],
    related: ['staking', 'smart-contract', 'blockchain', 'drawdown'],
  },
  {
    slug: 'chainlink',
    name: 'Chainlink',
    short: 'LINK',
    kind: 'crypto',
    currency: 'USD',
    yahoo: 'LINK-USD',
    binance: 'LINKUSDT',
    live: { type: 'crypto', symbol: 'LINK' },
    featured: false,
    note: 'Cours en dollars converti en euros au taux de change de fin de mois.',
    intro:
      'Réseau d’oracles lancé en 2017 : il transmet aux smart contracts des données extérieures à la blockchain, comme des cours de marché. Le LINK rémunère les opérateurs qui fournissent ces données.',
    points: [
      'Infrastructure utilisée par de nombreuses applications de finance décentralisée.',
      'A perdu environ 90\xa0% entre son sommet de 2021 et 2022.',
      'Fiscalité française des plus-values crypto : flat tax de 31,4\xa0% en 2026.',
    ],
    related: ['smart-contract', 'blockchain', 'volatilite'],
  },
  {
    slug: 'avalanche',
    name: 'Avalanche',
    short: 'AVAX',
    kind: 'crypto',
    currency: 'USD',
    yahoo: 'AVAX-USD',
    binance: 'AVAXUSDT',
    live: { type: 'crypto', symbol: 'AVAX' },
    featured: false,
    note: 'Cours en dollars converti en euros au taux de change de fin de mois.',
    intro:
      'Blockchain programmable lancée en 2020 par Ava Labs, concurrente d’Ethereum, qui permet de créer des réseaux personnalisés. L’offre d’AVAX est plafonnée à 720 millions.',
    points: [
      'Historique court (cotations depuis 2020) ; a perdu plus de 90\xa0% entre fin 2021 et 2023.',
      'Forte concurrence entre blockchains programmables.',
      'Fiscalité française des plus-values crypto : flat tax de 31,4\xa0% en 2026.',
    ],
    related: ['smart-contract', 'staking', 'blockchain', 'drawdown'],
  },
  {
    slug: 'cac-40',
    name: 'CAC 40',
    short: 'CAC 40',
    kind: 'bourse',
    index: true, // publié en points : la clôture s'affiche en points, pas en euros
    currency: 'EUR',
    yahoo: '^FCHI',
    live: { type: 'delayed', yahoo: '^FCHI' },
    note: 'Indice de prix, hors dividendes : la performance réelle d’un ETF CAC 40 capitalisant est supérieure.',
    intro:
      "Indice des 40 plus grandes capitalisations de la Bourse de Paris (LVMH, TotalEnergies, Airbus…). Il est très exposé au luxe, à l'industrie et à l'énergie, et ne représente qu'une petite partie de l'économie mondiale.",
    points: [
      'Indice publié hors dividendes : il sous-estime la performance réelle.',
      'Concentration sectorielle forte (luxe, énergie, industrie).',
      'Accessible via des ETF éligibles au PEA.',
    ],
    related: ['indice', 'etf', 'pea', 'dividende'],
  },
  {
    slug: 'sp-500',
    name: 'S&P 500',
    short: 'S&P 500',
    kind: 'bourse',
    index: true, // publié en points : la clôture s'affiche en points, pas en euros
    currency: 'USD',
    yahoo: '^GSPC',
    live: { type: 'delayed', yahoo: '^GSPC' },
    note: 'Indice de prix en dollars, hors dividendes, converti en euros au taux de fin de mois.',
    intro:
      "Indice des 500 plus grandes entreprises cotées aux États-Unis, pondéré par la capitalisation. Les dix plus grosses valeurs (Apple, Microsoft, Nvidia…) pèsent une part importante de l'indice.",
    points: [
      'Pour un investisseur en euros, le taux de change EUR/USD joue sur la performance.',
      'Indice hors dividendes : la performance réelle d’un ETF capitalisant est supérieure.',
      'Accessible via des ETF éligibles au PEA (réplication synthétique).',
    ],
    related: ['indice', 'etf', 'capitalisation', 'risque-de-change'],
  },
  {
    slug: 'nasdaq',
    name: 'Nasdaq Composite',
    short: 'Nasdaq',
    kind: 'bourse',
    index: true, // publié en points : la clôture s'affiche en points, pas en euros
    currency: 'USD',
    yahoo: '^IXIC',
    live: { type: 'delayed', yahoo: '^IXIC' },
    note: 'Indice de prix en dollars, hors dividendes, converti en euros au taux de fin de mois.',
    intro:
      "Indice regroupant les milliers de sociétés cotées sur le Nasdaq, très orienté technologie. Plus concentré et plus volatil que le S&P 500 : il a perdu près de 80 % lors de l'éclatement de la bulle internet (2000-2002).",
    points: [
      'Forte concentration sur la tech américaine.',
      'Indice hors dividendes, en dollars convertis en euros.',
      'Ne pas confondre avec le Nasdaq-100, l’indice que répliquent la plupart des ETF.',
    ],
    related: ['indice', 'volatilite', 'risque-de-change'],
  },
  {
    slug: 'msci-world',
    name: 'MSCI World',
    short: 'MSCI World',
    kind: 'bourse',
    proxy: 'URTH', // suivi via un ETF : le cours affiché est celui de l'ETF
    currency: 'USD',
    yahoo: 'URTH',
    note: 'Suivi via l’ETF iShares MSCI World (URTH), cours en dollars hors dividendes, converti en euros. Historique depuis 2012.',
    intro:
      "Indice d'environ 1 400 grandes et moyennes entreprises de 23 pays développés. C'est l'indice de référence de l'investissement passif « monde », même si les États-Unis y pèsent environ 70 %.",
    points: [
      'Diversifié en nombre de sociétés, mais dominé par les États-Unis.',
      'Les pays émergents n’y figurent pas (il faut un ETF « All Country » pour les inclure).',
      'Accessible via des ETF éligibles au PEA.',
    ],
    related: ['etf', 'indice', 'diversification', 'pea'],
  },
  {
    slug: 'nasdaq-100',
    added: '2026-11-07',
    name: 'Nasdaq-100',
    short: 'Nasdaq-100',
    kind: 'bourse',
    index: true, // publié en points : la clôture s'affiche en points, pas en euros
    currency: 'USD',
    yahoo: '^NDX',
    note: 'Indice de prix en dollars, hors dividendes, converti en euros au taux de fin de mois.',
    intro:
      "Indice des 100 plus grandes sociétés non financières cotées sur le Nasdaq. C'est lui, et non le Nasdaq Composite, que répliquent la plupart des « ETF Nasdaq ». Les géants de la tech américaine (Apple, Microsoft, Nvidia, Amazon…) y pèsent une part très importante.",
    points: [
      'Très concentré sur quelques valeurs et sur un seul secteur : la technologie.',
      'Exposé au dollar : le change EUR/USD joue sur la performance en euros.',
      'Accessible via des ETF éligibles au PEA (réplication synthétique).',
    ],
    related: ['indice', 'etf', 'volatilite', 'risque-de-change'],
  },
  {
    slug: 'stoxx-europe-600',
    added: '2026-11-07',
    name: 'Stoxx Europe 600',
    short: 'Stoxx 600',
    kind: 'bourse',
    index: true, // publié en points : la clôture s'affiche en points, pas en euros
    currency: 'EUR',
    yahoo: '^STOXX',
    note: 'Indice de prix en euros, hors dividendes : la performance réelle d’un ETF capitalisant est supérieure.',
    intro:
      "Indice de 600 grandes, moyennes et petites entreprises de 17 pays européens, Royaume-Uni et Suisse compris. Plus large et plus diversifié que le CAC 40, il sert de référence aux ETF « Europe ».",
    points: [
      'Diversifié entre pays et secteurs, mais limité à l’Europe.',
      'Indice publié hors dividendes : il sous-estime la performance réelle.',
      'Accessible via des ETF éligibles au PEA.',
    ],
    related: ['indice', 'etf', 'diversification', 'pea'],
  },
  {
    slug: 'msci-emerging-markets',
    added: '2026-11-07',
    name: 'MSCI Emerging Markets',
    short: 'MSCI EM',
    kind: 'bourse',
    proxy: 'EEM', // suivi via un ETF : le cours affiché est celui de l'ETF
    currency: 'USD',
    yahoo: 'EEM',
    note: 'Suivi via l’ETF iShares MSCI Emerging Markets (EEM), cours en dollars hors dividendes, converti en euros.',
    intro:
      "Indice de plus d'un millier d'entreprises d'une vingtaine de pays émergents, dont la Chine, l'Inde, Taïwan et la Corée du Sud. Il complète le MSCI World, qui n'inclut que les pays développés.",
    points: [
      'Plus volatil que les marchés développés, avec des risques politiques et de change propres à chaque pays.',
      'Quelques pays et quelques grandes valeurs pèsent lourd dans l’indice.',
      'Accessible via des ETF éligibles au PEA (réplication synthétique).',
    ],
    related: ['indice', 'etf', 'diversification', 'risque-de-change'],
  },
  {
    slug: 'lvmh',
    added: '2026-11-07',
    name: 'LVMH',
    short: 'LVMH',
    kind: 'bourse',
    currency: 'EUR',
    yahoo: 'MC.PA',
    note: 'Cours de l’action à Paris, en euros, hors dividendes.',
    intro:
      "Premier groupe mondial du luxe, propriétaire de Louis Vuitton, Dior, Moët Hennessy ou Sephora. C'est l'une des plus fortes capitalisations de la Bourse de Paris, et l'une des valeurs qui pèsent le plus dans le CAC 40.",
    points: [
      'Une seule entreprise : beaucoup plus risqué qu’un indice ou un ETF diversifié.',
      'Sensible à la demande de luxe, notamment en Chine et aux États-Unis.',
      'Éligible au PEA. Cours hors dividendes : la performance réelle est un peu supérieure.',
    ],
    related: ['action', 'dividende', 'capitalisation', 'diversification'],
  },
  {
    slug: 'totalenergies',
    added: '2026-11-07',
    name: 'TotalEnergies',
    short: 'TotalEnergies',
    kind: 'bourse',
    currency: 'EUR',
    yahoo: 'TTE.PA',
    note: 'Cours de l’action à Paris, en euros, hors dividendes.',
    intro:
      "Groupe pétrolier et gazier français, aussi présent dans l'électricité et les renouvelables. Il fait partie des plus grosses valeurs du CAC 40 et verse historiquement un dividende élevé, ce qui rend son cours seul trompeur sur la performance réelle.",
    points: [
      'Une seule entreprise : beaucoup plus risqué qu’un indice ou un ETF diversifié.',
      'Très dépendant du prix du pétrole et du gaz.',
      'Éligible au PEA. Cours hors dividendes : une part importante du rendement passé vient des dividendes.',
    ],
    related: ['action', 'dividende', 'rendement-du-dividende', 'volatilite'],
  },
  {
    slug: 'airbus',
    added: '2026-11-07',
    name: 'Airbus',
    short: 'Airbus',
    kind: 'bourse',
    currency: 'EUR',
    yahoo: 'AIR.PA',
    note: 'Cours de l’action à Paris, en euros, hors dividendes.',
    intro:
      "Constructeur aéronautique européen : avions de ligne, hélicoptères, défense et espace. Coté à Paris, Francfort et Madrid, il fait partie des grandes valeurs du CAC 40. Son activité dépend du transport aérien mondial, comme l'a montré la crise sanitaire de 2020.",
    points: [
      'Une seule entreprise : beaucoup plus risqué qu’un indice ou un ETF diversifié.',
      'Sensible aux cycles du transport aérien et aux cadences de production.',
      'Éligible au PEA. Cours hors dividendes.',
    ],
    related: ['action', 'volatilite', 'drawdown', 'diversification'],
  },
  {
    slug: 'or',
    name: 'Or',
    short: 'Or',
    kind: 'matiere',
    currency: 'USD',
    yahoo: 'GC=F',
    live: { type: 'delayed', yahoo: 'GC=F', toEur: true },
    note: 'Contrat à terme sur l’once d’or en dollars, converti en euros au taux de fin de mois.',
    intro:
      "Valeur refuge historique, l'or ne verse aucun revenu. Il est souvent utilisé pour diversifier un portefeuille, car il ne réagit pas toujours comme les actions lors des crises.",
    points: [
      'Aucun rendement : la performance vient uniquement du prix.',
      'Exposé au dollar : le change EUR/USD joue sur la performance en euros.',
      'Achat possible en physique, via des ETC, ou des fonds.',
    ],
    related: ['valeur-refuge', 'diversification', 'risque-de-change'],
  },
]

export const KIND_LABEL = { crypto: 'Crypto', bourse: 'Bourse', matiere: 'Matière première' }

// « du MSCI World », « d’Ethereum », « de l’or », « de l’action LVMH » : complément du nom correct
const STOCKS = ['lvmh', 'totalenergies', 'airbus']
export function ofAsset(a) {
  if (a.slug === 'or') return 'de l’or'
  if (STOCKS.includes(a.slug)) return `de l’action ${a.name}`
  if (a.kind === 'bourse' || a.slug === 'bitcoin') return `du ${a.name}`
  return /^[AEIOUYaeiouy]/.test(a.name) ? `d’${a.name}` : `de ${a.name}`
}

// Nom en début de phrase (« L’or ») et après « sur » (« sur l’or », « sur le MSCI World »)
export const capName = (a) => (a.slug === 'or' ? 'L’or' : a.name)
export function onAsset(a) {
  if (a.slug === 'or') return 'sur l’or'
  if (a.kind === 'bourse' && !STOCKS.includes(a.slug)) return `sur le ${a.name}`
  return `sur ${a.name}`
}

export const getAsset = (slug) => ASSETS.find((a) => a.slug === slug) || null

// Libellé court sous le nom de l'actif (« Bourse · ETF URTH »)
export const kindLabel = (asset) => `${KIND_LABEL[asset.kind]}${asset.proxy ? ` · ETF ${asset.proxy}` : ''}`

// Unité d'une valeur de la série mensuelle (convertie en euros) :
//   '€' pour les actifs qui ont un prix, 'pts' pour un indice coté en euros,
//   '' pour un indice coté en dollars (ses points convertis en euros n'ont pas d'unité parlante)
export const seriesUnit = (asset) => (!asset.index ? '€' : asset.currency === 'EUR' ? 'pts' : '')

// Valeur de la série mensuelle, avec son unité, pour une phrase
export function seriesValueText(asset, v) {
  const unit = seriesUnit(asset)
  if (unit) return `${priceFmt(v)}\u00A0${unit}`
  return `${priceFmt(v)}\u00A0pts convertis en euros`
}

// Clôture affichée : en points dans la devise de cotation pour un indice (comme dans la presse),
// sinon en euros
export function closeText(asset, eurClose, nativeClose) {
  if (asset.index) return Number.isFinite(nativeClose) ? `${priceFmt(nativeClose)}\u00A0pts` : '—'
  return Number.isFinite(eurClose) ? `${priceFmt(eurClose)}\u00A0€` : '—'
}
