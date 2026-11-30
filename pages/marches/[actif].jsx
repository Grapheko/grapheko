import { useMemo, useState } from 'react'
import { useMarketQuotes, timeFr } from '../../lib/useMarketQuotes'
import Link from 'next/link'
import Seo, { fitTitle, fitDesc } from '../../components/layout/Seo'
import PageIntro, { crumbsJsonLd } from '../../components/ui/PageIntro'
import LineChart from '../../components/ui/LineChart'
import { ASSETS, getAsset, kindLabel, closeText, seriesUnit, ofAsset, onAsset, capName } from '../../lib/assets'
import { getMonthlyHistory, historyStats } from '../../lib/history'
import { drawdownEpisodes } from '../../lib/drawdown'
import { REVALIDATE } from '../../lib/marketData'
import { marketFaq, faqJsonLd } from '../../lib/faq'
import Faq from '../../components/ui/Faq'
import { getTerm } from '../../lib/content/glossary'
import { pct, priceFmt, monthLabel, dirClass, durationFr } from '../../lib/format'
import { trackClick } from '../../lib/gtm'
import s from '../../styles/Tool.module.css'
import m from '../../styles/Market.module.css'

const RANGES = [
  { key: '12', label: '1 an', months: 12 },
  { key: '60', label: '5 ans', months: 60 },
  { key: '120', label: '10 ans', months: 120 },
  { key: 'max', label: 'Tout', months: Infinity },
]

function LiveQuote({ slug }) {
  const { bySlug } = useMarketQuotes()
  const q = bySlug(slug)
  if (!q || q.price == null) return null
  const label = q.mode === 'live'
    ? `En temps réel (${q.source || 'Binance'})`
    : q.time ? `Différé, cours de ${timeFr(q.time)}` : 'Dernière clôture'
  return (
    <p className={m.live}>
      <span className={q.mode === 'live' ? m.dot : m.dotDelayed} aria-hidden="true" />
      {label} : <strong className="num">{priceFmt(q.price)} {q.unit}</strong>
      {q.changePct != null && <span className={`num ${dirClass(q.changePct)}`}>{pct(q.changePct, 2)} {q.mode === 'live' ? 'sur 24 h' : 'sur la séance'}</span>}
    </p>
  )
}

// Titre du graphique : un indice en dollars est affiché converti en euros, sans unité parlante
const chartTitle = (asset) => `Cours ${ofAsset(asset)} ${!asset.index
  ? 'en euros'
  : asset.currency === 'EUR' ? 'en points' : 'converti en euros'}, clôtures mensuelles`

function MarketPage({ asset, history, stats, faq, drops }) {
  const [range, setRange] = useState('60')
  const points = history?.points || []
  const visible = useMemo(() => {
    const r = RANGES.find((x) => x.key === range)
    return r.months === Infinity ? points : points.slice(-(r.months + 1))
  }, [points, range])
  const crumbs = [{ href: '/marches', label: 'Marchés' }, { label: asset.name }]
  const others = ASSETS.filter((a) => a.slug !== asset.slug)

  return (
    <>
      <Seo
        title={fitTitle(`${asset.name} : cours, performance et chutes historiques`, `${asset.name} : cours et plus fortes chutes`)}
        description={stats
          ? fitDesc(
            `${asset.name} en euros : ses plus fortes chutes depuis ${stats.first.slice(0, 4)} (jusqu’à ${pct(stats.maxDrawdown, 0)}), le temps pour s’en remettre, l’écart à son sommet et sa performance sur 1, 5 et 10\u00A0ans.`,
            `${asset.name} en euros : plus fortes chutes depuis ${stats.first.slice(0, 4)} (jusqu’à ${pct(stats.maxDrawdown, 0)}), temps de rattrapage, écart au sommet, performance sur 1, 5 et 10\u00A0ans.`,
          )
          : `${asset.name} en euros : performance sur 1, 5 et 10\u00A0ans, plus fortes chutes et graphique des clôtures mensuelles.`}
        jsonLd={[crumbsJsonLd(crumbs), faqJsonLd(faq)].filter(Boolean)}
      />
      <PageIntro crumbs={crumbs} title={capName(asset)} sub="cours, performance et plus fortes chutes" lede={asset.intro}>
        <p className={m.kind}>{kindLabel(asset)}</p>
        <LiveQuote slug={asset.slug} />
      </PageIntro>

      <div className={`wrap ${s.more}`}>
        {!stats && (
          <div className={s.error} role="alert">
            <h2>L’historique {ofAsset(asset)} n’a pas pu être chargé</h2>
            <p className="muted">La source de données ne répond pas pour le moment. Réessaie dans quelques minutes.</p>
          </div>
        )}

        {stats && (
          <>
            <dl className={m.stats}>
              <div><dt>Clôture de {monthLabel(stats.lastMonth, true)}</dt><dd className="figure num">{closeText(asset, stats.last, history.nativeClose)}</dd></div>
              <div><dt>Sur 1 an</dt><dd className={`figure num ${dirClass(stats.perf1y)}`}>{pct(stats.perf1y, 1)}</dd></div>
              <div><dt>Sur 5 ans</dt><dd className={`figure num ${dirClass(stats.perf5y)}`}>{pct(stats.perf5y, 0)}</dd></div>
              <div><dt>Sur 10 ans</dt><dd className={`figure num ${dirClass(stats.perf10y)}`}>{pct(stats.perf10y, 0)}</dd></div>
              <div><dt>Pire baisse depuis {stats.first.slice(0, 4)}</dt><dd className="figure num down">{pct(stats.maxDrawdown, 0)}</dd></div>
            </dl>

            <div className={s.chartPanel}>
              <div className={m.chartHead}>
                <h2 className={s.chartTitle} style={{ margin: 0 }}>{chartTitle(asset)}</h2>
                <div className="segmented" role="group" aria-label="Période affichée">
                  {RANGES.map((r) => (
                    <button key={r.key} type="button" aria-pressed={range === r.key} onClick={() => { setRange(r.key); trackClick(`periode_${r.key}`, 'fiche_actif', asset.slug) }}>
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
              <LineChart
                animateKey={range}
                labels={visible.map((p) => p.m)}
                series={[{ key: 'close', label: asset.name, color: 'var(--outremer)', values: visible.map((p) => p.close), area: true }]}
                formatX={(mm) => monthLabel(mm)}
                formatY={(v) => `${priceFmt(v)}${seriesUnit(asset) ? `\u00A0${seriesUnit(asset)}` : ''}`}
                ariaLabel={`Cours mensuel ${ofAsset(asset)} en euros`}
              />
            </div>
            <p className={s.method} style={{ marginTop: 16 }}>
              {asset.note} Source : {history.source}.{history.demo && <strong> Données de démonstration, non réelles.</strong>} Les performances passées ne préjugent pas des performances futures.
            </p>
          </>
        )}

        {drops?.episodes?.length > 0 && (
          <section className={m.drops} aria-labelledby="chutes">
            <h2 id="chutes" className={m.dropsTitle}>Les plus fortes chutes {ofAsset(asset)} depuis {stats.first.slice(0, 4)}</h2>
            <p className={m.dropsNow}>
              {drops.fromPeak > -1
                ? <>À fin {monthLabel(drops.lastMonth, true)}, {asset.name} est <strong>à son plus haut historique</strong> en clôture mensuelle.</>
                : <>À fin {monthLabel(drops.lastMonth, true)}, {asset.name} est <strong className="down">{pct(-drops.fromPeak, 0, false)}</strong> sous son sommet de {monthLabel(drops.peak, true)}.</>}
            </p>
            <div className={m.dropsScroll} tabIndex={0} role="region" aria-label={`Plus fortes chutes ${ofAsset(asset)}`}>
              <table className={m.dropsTable}>
                <thead>
                  <tr><th scope="col">Sommet</th><th scope="col">Creux</th><th scope="col">Chute</th><th scope="col">Retour au sommet</th></tr>
                </thead>
                <tbody>
                  {drops.episodes.map((e) => (
                    <tr key={e.peak}>
                      <th scope="row">{monthLabel(e.peak)}</th>
                      <td>{monthLabel(e.trough)}</td>
                      <td className="num down">{pct(e.drop, 0)}</td>
                      <td>{e.recovered ? `${durationFr(e.monthsToRecover)} (${monthLabel(e.recovered)})` : 'Pas encore'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={s.method} style={{ marginTop: 12 }}>
              Baisses de plus de 10 % d’un plus haut historique à un creux, sur les clôtures mensuelles en euros{asset.kind === 'bourse' ? ', hors dividendes' : ''}. Une nouvelle baisse survenue avant le retour au sommet compte dans la même chute. En cours de mois, les creux ont pu être plus profonds. Le retour au sommet compte les mois entre le sommet et la première clôture qui le dépasse.
              {' '}Pour aller plus loin : le <Link href="/glossaire/drawdown">drawdown</Link>, le <Link href="/glossaire/krach">krach</Link>, et <Link href="/marches/chutes-historiques" onClick={() => trackClick('etude_chutes', 'fiche_actif', asset.slug)}>{asset.name} face aux autres marchés en 2008, pendant le Covid et en 2022</Link>.
            </p>
          </section>
        )}

        <div className={m.split}>
          <section className="prose" aria-labelledby="points">
            <h2 id="points">{capName(asset)} : à savoir avant d’investir</h2>
            <ul>{asset.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
          <aside className={m.cta}>
            <h2>Simuler un investissement mensuel</h2>
            <p>Rejoue un investissement régulier {onAsset(asset)}, avec ton montant et ta date de départ.</p>
            <Link href={`/simulateurs/dca/${asset.slug}`} className="btn btn--plein" onClick={() => trackClick('simulateur_dca', 'fiche_actif', asset.slug)}>
              Simuler un DCA {onAsset(asset)}
            </Link>
            <Link href={`/simulateurs/si-j-avais-investi/${asset.slug}`} className="btn" onClick={() => trackClick('simulateur_unique', 'fiche_actif', asset.slug)}>
              Et 1 000 € en une fois ?
            </Link>
          </aside>
        </div>

        <Faq items={faq} title={`${capName(asset)} : questions fréquentes`} />

        <h2 className={m.subTitle}>Notions liées</h2>
        <div className={s.chips}>
          {asset.related.map((slug) => {
            const t = getTerm(slug)
            return t ? <Link key={slug} href={`/glossaire/${slug}`} className={s.chip}>{t.term}</Link> : null
          })}
        </div>

        <h2 className={m.subTitle}>Cours des autres marchés</h2>
        <div className={s.chips}>
          {others.map((a) => <Link key={a.slug} href={`/marches/${a.slug}`} className={s.chip}>{a.name}</Link>)}
        </div>
      </div>
    </>
  )
}

export default function MarketRoute(props) {
  return <MarketPage key={props.asset.slug} {...props} />
}

export async function getStaticPaths() {
  return { paths: ASSETS.map((a) => ({ params: { actif: a.slug } })), fallback: false }
}

export async function getStaticProps({ params }) {
  const asset = getAsset(params.actif)
  const history = await getMonthlyHistory(asset.slug)
  return {
    props: (() => {
      const stats = history ? historyStats(history.points) : null
      const drops = history ? drawdownEpisodes(history.points) : null
      return { asset, history, stats, drops, faq: marketFaq(asset, history, stats), tracking: { asset: asset.slug } }
    })(),
    revalidate: history ? REVALIDATE : 300,
  }
}
