// Étude : plus fortes chutes des marchés et temps de rattrapage.
// Tous les chiffres sont recalculés à partir des vrais historiques (régénération toutes les 12 h) :
// rien n'est saisi à la main, les phrases de synthèse sont construites à partir des données.
import { useState } from 'react'
import Link from 'next/link'
import Seo from '../../components/layout/Seo'
import PageIntro, { crumbsJsonLd } from '../../components/ui/PageIntro'
import Faq from '../../components/ui/Faq'
import { ASSETS } from '../../lib/assets'
import { getMonthlyHistory } from '../../lib/history'
import { REVALIDATE } from '../../lib/marketData'
import { CRISES, crisisDrop, assetSummary, holdingStats, HOLDING_YEARS } from '../../lib/study'
import { faqJsonLd } from '../../lib/faq'
import { fr, pct, monthLabel, durationFr } from '../../lib/format'
import { trackClick } from '../../lib/gtm'
import s from '../../styles/Tool.module.css'
import m from '../../styles/Market.module.css'
import st from '../../styles/Study.module.css'

const SITE = 'https://grapheko.fr'
const PATH = '/marches/chutes-historiques'
const TITLE = 'Chutes des marchés : combien de temps pour s’en remettre ?'
const crumbs = [{ href: '/marches', label: 'Marchés' }, { label: 'Chutes historiques' }]

const FAMILIES = [
  { key: 'indices', label: 'Indices et ETF' },
  { key: 'actions', label: 'Actions' },
  { key: 'matieres', label: 'Matières premières' },
  { key: 'crypto', label: 'Cryptos' },
]
const familyOf = (a) => (a.kind === 'crypto' ? 'crypto' : a.kind === 'matiere' ? 'matieres' : a.index || a.proxy ? 'indices' : 'actions')

// ['a', 'b', 'c'] → « a, b et c »
const listFr = (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} et ${items[items.length - 1]}`)
const extreme = (rows, val, dir) => rows.reduce((a, b) => (a == null || (dir === 'min' ? val(b) < val(a) : val(b) > val(a)) ? b : a), null)

// ── Constats chiffrés, construits à partir des données ──
function buildFindings(rows) {
  const out = []
  const indices = rows.filter((r) => r.family === 'indices')

  const crisisCard = (key, label) => {
    const hit = indices.filter((r) => r.crises[key])
    if (hit.length < 2) return
    const drop = (r) => r.crises[key].drop
    const deep = extreme(hit, drop, 'min')
    const soft = extreme(hit, drop, 'max')
    const back = hit.filter((r) => r.crises[key].monthsToRecover != null)
    const dur = (r) => r.crises[key].monthsToRecover
    const fast = extreme(back, dur, 'min')
    const slow = extreme(back, dur, 'max')
    const notBack = hit.filter((r) => r.crises[key].monthsToRecover == null).map((r) => r.name)
    out.push({
      label,
      figure: pct(drop(deep), 0),
      text: `Pour les indices actions, en euros : de ${pct(drop(soft), 0)} (${soft.name}) à ${pct(drop(deep), 0)} (${deep.name}).`
        + (fast && slow ? ` Retour au sommet en ${durationFr(dur(fast))} (${fast.name}) à ${durationFr(dur(slow))} (${slow.name}).` : '')
        + (notBack.length ? ` Pas encore revenu : ${listFr(notBack)}.` : ''),
    })
  }
  crisisCard('crise-2008', 'Crise de 2008')
  crisisCard('covid', 'Covid, 2020')

  const ten = indices.filter((r) => r.holding?.[10])
  if (ten.length >= 2) {
    const always = ten.filter((r) => r.holding[10].positiveShare === 100)
    const worst = extreme(ten, (r) => r.holding[10].positiveShare, 'min')
    out.push({
      label: 'Garder 10 ans',
      figure: `${always.length} sur ${ten.length}`,
      text: `indices n’ont jamais fini en baisse sur 10 ans, quel que soit le mois d’achat.`
        + (worst.holding[10].positiveShare < 100 ? ` Exception la plus nette : ${worst.name}, en baisse dans ${100 - Math.round(worst.holding[10].positiveShare)} % des cas, hors dividendes.` : ''),
    })
  }

  const cryptos = rows.filter((r) => r.family === 'crypto' && r.summary?.worst)
  const btc = rows.find((r) => r.slug === 'bitcoin')
  if (cryptos.length && btc?.summary?.worst) {
    const over70 = cryptos.filter((r) => r.summary.worst.drop <= -70)
    const w = btc.summary.worst
    out.push({
      label: 'Cryptos',
      figure: `${over70.length} sur ${cryptos.length}`,
      text: `cryptos suivies ont déjà perdu plus de 70 % depuis un sommet. Pire chute du Bitcoin : ${pct(w.drop, 0)}, de ${monthLabel(w.peak)} à ${monthLabel(w.trough)}.`,
    })
  }
  return out
}

// ── FAQ chiffrée ──
function buildFaq(rows, lastMonth) {
  const items = []
  const get = (slug) => rows.find((r) => r.slug === slug)
  const indices = rows.filter((r) => r.family === 'indices')
  const covid = indices.filter((r) => r.crises.covid?.monthsToRecover != null)
  const gfc = indices.filter((r) => r.crises['crise-2008']?.monthsToRecover != null)
  if (covid.length && gfc.length) {
    const d = (k) => (r) => r.crises[k].monthsToRecover
    items.push({
      q: 'Combien de temps faut-il pour se remettre d’un krach boursier ?',
      a: `Ça dépend surtout de la profondeur de la chute. Après le krach du Covid, les grands indices suivis par Grapheko ont retrouvé leur sommet d’avant-crise en ${durationFr(d('covid')(extreme(covid, d('covid'), 'min')))} à ${durationFr(d('covid')(extreme(covid, d('covid'), 'max')))}. Après la crise de 2008, il a fallu de ${durationFr(d('crise-2008')(extreme(gfc, d('crise-2008'), 'min')))} à ${durationFr(d('crise-2008')(extreme(gfc, d('crise-2008'), 'max')))}. Calcul en euros, sur les clôtures mensuelles et hors dividendes : avec les dividendes réinvestis, le retour est plus rapide.`,
    })
  }
  const msci = get('msci-world')
  if (msci?.crises.covid) {
    const c = msci.crises.covid
    const t = msci.crises['taux-2022']
    items.push({
      q: 'De combien le MSCI World a-t-il chuté pendant le Covid ?',
      a: `Mesuré par l’ETF URTH et converti en euros, le MSCI World a perdu ${pct(-c.drop, 0, false)} entre fin ${monthLabel(c.peak, true)} et fin ${monthLabel(c.trough, true)}, en clôtures mensuelles. ${c.recovered ? `Il a retrouvé son sommet fin ${monthLabel(c.recovered, true)}, ${durationFr(c.monthsToRecover)} après.` : 'Il n’a pas encore retrouvé ce sommet.'}${t ? ` En 2022, il a baissé de ${pct(-t.drop, 0, false)} en euros${t.recovered ? `, effacée en ${durationFr(t.monthsToRecover)}` : ''}.` : ''} En cours de mois, le creux de mars 2020 a été plus profond.`,
    })
  }
  const sp = get('sp-500')
  if (sp?.crises['crise-2008']) {
    const c = sp.crises['crise-2008']
    items.push({
      q: 'Combien le S&P 500 a-t-il perdu en 2008, en euros ?',
      a: `Converti en euros, le S&P 500 a perdu ${pct(-c.drop, 0, false)} entre fin ${monthLabel(c.peak, true)} et fin ${monthLabel(c.trough, true)}, en clôtures mensuelles et hors dividendes. ${c.recovered ? `Il a retrouvé ce niveau fin ${monthLabel(c.recovered, true)}, soit ${durationFr(c.monthsToRecover)} après le sommet.` : ''} La baisse en euros diffère de celle en dollars, car le taux de change a aussi bougé.`,
    })
  }
  const cac = get('cac-40')
  if (cac?.summary?.worst?.recovered) {
    const w = cac.summary.worst
    items.push({
      q: 'Pourquoi le CAC 40 a-t-il mis si longtemps à retrouver son record ?',
      a: `Le CAC 40 est un indice publié hors dividendes. Après son record de fin ${monthLabel(w.peak, true)}, il a perdu ${pct(-w.drop, 0, false)} jusqu’en ${monthLabel(w.trough, true)} et n’a dépassé ce record en clôture mensuelle qu’en ${monthLabel(w.recovered, true)}, ${durationFr(w.monthsToRecover)} plus tard, en passant par la crise de 2008. Les dividendes versés chaque année ne sont pas comptés : un investisseur qui les réinvestissait s’en est remis bien plus tôt. Pour cette comparaison, il faut regarder la version dividendes réinvestis de l’indice (CAC 40 GR).`,
    })
  }
  items.push({
    q: 'Faut-il attendre une baisse pour investir ?',
    a: 'Personne ne sait quand la prochaine baisse arrivera ni jusqu’où elle ira : attendre peut faire manquer une hausse plus forte que la baisse espérée. Les données de cette page montrent surtout que la durée de détention compte : sur 1 an, toutes les issues sont possibles ; sur 10 ans, la plupart des grands indices ont fini en hausse quel que soit le mois d’achat. Investir une somme fixe chaque mois (DCA) évite d’avoir à choisir le moment. Ce n’est pas un conseil personnalisé : les performances passées ne préjugent pas des performances futures.',
  })
  if (lastMonth) items.push({
    q: 'Ces chiffres sont-ils à jour ?',
    a: `Oui : ils sont recalculés automatiquement à chaque nouvelle clôture mensuelle. Dernier mois pris en compte : ${monthLabel(lastMonth, true)}.`,
  })
  return items
}

// ── Données téléchargeables ──
function toCsv(rows) {
  const n = (v, d = 1) => (Number.isFinite(v) ? v.toFixed(d) : '')
  const head = ['actif', 'famille', 'historique_depuis', 'pire_chute_pct', 'pire_chute_sommet', 'pire_chute_creux', 'pire_chute_retour', 'pire_chute_mois_pour_revenir',
    'chutes_de_plus_de_20pct', 'part_des_mois_a_plus_de_10pct_sous_le_record', 'ecart_actuel_au_sommet_pct',
    ...CRISES.flatMap((c) => [`${c.key}_chute_pct`, `${c.key}_mois_pour_revenir`]),
    ...HOLDING_YEARS.map((y) => `detention_${y}an${y > 1 ? 's' : ''}_part_en_hausse_pct`)]
  const lines = rows.map((r) => {
    const w = r.summary?.worst
    return [r.name, r.family, r.summary?.first, n(w?.drop), w?.peak, w?.trough, w?.recovered || '', w?.monthsToRecover ?? '',
      r.summary?.drops20, n(r.summary?.deepShare, 0), n(r.summary?.fromPeak),
      ...CRISES.flatMap((c) => [n(r.crises[c.key]?.drop), r.crises[c.key]?.monthsToRecover ?? '']),
      ...HOLDING_YEARS.map((y) => n(r.holding?.[y]?.positiveShare, 0))].map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')
  })
  return [head.join(','), ...lines].join('\n')
}

const Dur = ({ c }) => (c.recovered ? <>{durationFr(c.monthsToRecover)} <span className={st.faint}>({monthLabel(c.recovered)})</span></> : <span className={st.faint}>Pas encore</span>)
const AssetLink = ({ r }) => (
  <Link href={`/marches/${r.slug}`} onClick={() => trackClick('fiche_actif', 'etude_chutes', r.slug)}>{r.name}</Link>
)

export default function ChutesHistoriques({ rows, lastMonth, firstMonth, missing }) {
  const [crisis, setCrisis] = useState(CRISES[0].key)
  const [copied, setCopied] = useState(false)
  const findings = buildFindings(rows)
  const faq = buildFaq(rows, lastMonth)
  const citation = `Grapheko, « ${TITLE} », données à fin ${monthLabel(lastMonth, true)}, ${SITE}${PATH}`

  const description = `Les plus fortes chutes de ${rows.length} actifs (indices, actions, or, cryptos) et le temps pour retrouver leur sommet après 2008, le Covid et 2022. En euros.`
  const dataset = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: TITLE,
    description,
    url: SITE + PATH,
    inLanguage: 'fr-FR',
    isAccessibleForFree: true,
    creator: { '@type': 'Organization', name: 'Grapheko', url: SITE },
    temporalCoverage: firstMonth && lastMonth ? `${firstMonth}/${lastMonth}` : undefined,
    variableMeasured: ['Plus forte chute (%)', 'Mois pour retrouver le sommet', 'Chute pendant la crise de 2008, le Covid et 2022', 'Part des durées de détention terminées en hausse'],
  }

  const copy = async () => {
    trackClick('copier_citation', 'etude_chutes')
    try { await navigator.clipboard.writeText(citation); setCopied(true); setTimeout(() => setCopied(false), 2500) } catch { /* presse-papiers refusé : le texte reste sélectionnable */ }
  }
  const download = () => {
    trackClick('telecharger_csv', 'etude_chutes')
    const blob = new Blob(['﻿' + toCsv(rows)], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `grapheko-chutes-des-marches-${lastMonth}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const holdRows = rows.filter((r) => r.family !== 'crypto' && r.holding)

  return (
    <>
      <Seo title={TITLE} description={description} jsonLd={[crumbsJsonLd(crumbs), dataset, faqJsonLd(faq)].filter(Boolean)} />
      <PageIntro
        crumbs={crumbs}
        kicker="Étude sur les chutes historiques des marchés et le temps de rattrapage"
        title="Combien de temps pour se remettre d’une chute ?"
        lede={`Les plus fortes baisses de ${rows.length} actifs, le temps qu’il a fallu pour retrouver le sommet, et ce que donne une détention de 1, 5 ou 10 ans. En euros, sur les vrais cours.`}
        wide
      >
        <p className={st.meta}>Étude Grapheko · données à fin {monthLabel(lastMonth, true)}, mises à jour chaque mois</p>
      </PageIntro>

      <div className={`wrap ${s.more}`}>
        {missing.length > 0 && (
          <p className={s.method} role="status">Historique indisponible pour le moment, donc absent de l’étude : {listFr(missing)}.</p>
        )}

        {findings.length > 0 && (
          <section aria-labelledby="constats">
            <h2 id="constats" className={st.h2}>Ce que disent les chiffres</h2>
            <div className={st.findings}>
              {findings.map((f) => (
                <div key={f.label} className={st.finding}>
                  <p className={st.findingLabel}>{f.label}</p>
                  <p className={`figure num ${st.findingFigure}`}>{f.figure}</p>
                  <p className={st.findingText}>{fr(f.text)}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className={st.section} aria-labelledby="crises">
          <h2 id="crises" className={st.h2}>Trois crises, les mêmes règles pour tous</h2>
          <p className={st.intro}>
            {fr('Les historiques n’ont pas tous la même longueur : comparer la « pire baisse depuis toujours » d’un indice suivi depuis 1990 et d’une crypto née en 2020 n’a pas de sens. Ici, chaque actif est mesuré sur la même crise, du plus haut d’avant-crise au plus bas qui suit.')}
          </p>
          <div className="segmented" role="group" aria-label="Crise affichée">
            {CRISES.map((c) => (
              <button key={c.key} type="button" aria-pressed={crisis === c.key} aria-controls={`crise-${c.key}`} onClick={() => { setCrisis(c.key); trackClick(`crise_${c.key}`, 'etude_chutes') }}>
                {c.label}
              </button>
            ))}
          </div>
          {CRISES.map((c) => {
            const hit = rows.filter((r) => r.crises[c.key]).sort((a, b) => a.crises[c.key].drop - b.crises[c.key].drop)
            const none = rows.filter((r) => !r.crises[c.key]).map((r) => r.name)
            return (
              <div key={c.key} id={`crise-${c.key}`} hidden={crisis !== c.key} className={st.crisis}>
                <h3 className={st.h3}>{c.label}</h3>
                <div className={m.dropsScroll} tabIndex={0} role="region" aria-label={`Chutes pendant : ${c.label}`}>
                  <table className={`${m.dropsTable} ${st.wide}`}>
                    <thead>
                      <tr><th scope="col">Actif</th><th scope="col">Sommet</th><th scope="col">Creux</th><th scope="col">Chute</th><th scope="col">Retour au sommet</th></tr>
                    </thead>
                    <tbody>
                      {hit.map((r) => {
                        const x = r.crises[c.key]
                        return (
                          <tr key={r.slug}>
                            <th scope="row"><AssetLink r={r} /> <span className={st.fam}>{FAMILIES.find((f) => f.key === r.family).label}</span></th>
                            <td>{monthLabel(x.peak)}</td>
                            <td>{x.trough ? monthLabel(x.trough) : '—'}</td>
                            <td className="num down">{x.drop < 0 ? pct(x.drop, 0) : 'Aucune baisse'}</td>
                            <td>{x.drop < 0 ? <Dur c={x} /> : '—'}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
                {none.length > 0 && <p className={st.note}>{fr(`Historique trop court pour cette crise : ${listFr(none)}.`)}</p>}
              </div>
            )
          })}
        </section>

        <section className={st.section} aria-labelledby="historique">
          <h2 id="historique" className={st.h2}>Chaque actif, sur tout son historique</h2>
          <p className={st.intro}>
            {fr('La pire chute connue, le temps mis pour s’en remettre, et le temps passé loin du record : la part des mois où l’actif a clôturé à plus de 10 % sous son plus haut précédent. C’est ce chiffre qui dit ce qu’il faut être prêt à traverser.')}
          </p>
          <div className={m.dropsScroll} tabIndex={0} role="region" aria-label="Pire chute de chaque actif">
            <table className={`${m.dropsTable} ${st.wide}`}>
              <thead>
                <tr>
                  <th scope="col">Actif</th><th scope="col">Depuis</th><th scope="col">Pire chute</th><th scope="col">Sommet → creux</th>
                  <th scope="col">Retour au sommet</th><th scope="col">Chutes de plus de 20 %</th><th scope="col">Mois à plus de 10 % sous le record</th><th scope="col">À fin {monthLabel(lastMonth)}</th>
                </tr>
              </thead>
              {FAMILIES.map((f) => {
                const list = rows.filter((r) => r.family === f.key && r.summary?.worst).sort((a, b) => a.summary.worst.drop - b.summary.worst.drop)
                if (!list.length) return null
                return (
                  <tbody key={f.key}>
                    <tr className={st.group}><th scope="rowgroup" colSpan={8}>{f.label}</th></tr>
                    {list.map((r) => {
                      const x = r.summary
                      return (
                        <tr key={r.slug}>
                          <th scope="row"><AssetLink r={r} /></th>
                          <td>{x.first.slice(0, 4)}</td>
                          <td className="num down">{pct(x.worst.drop, 0)}</td>
                          <td>{monthLabel(x.worst.peak)} → {monthLabel(x.worst.trough)}</td>
                          <td><Dur c={x.worst} /></td>
                          <td className="num">{x.drops20}</td>
                          <td className="num">{pct(x.deepShare, 0, false)}</td>
                          <td className="num">{x.fromPeak > -1 ? 'Au sommet' : <span className="down">{pct(x.fromPeak, 0)}</span>}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                )
              })}
            </table>
          </div>
          <p className={st.note}>
            {fr('« Depuis » : début de l’historique disponible. Le MSCI World n’est suivi que depuis 2012 (ETF URTH) : sa pire chute connue ici ne couvre pas la crise de 2008. Pour cette crise, regarder le S&P 500 : les actions américaines pèsent plus des deux tiers du MSCI World.')}
          </p>
        </section>

        <section className={st.section} aria-labelledby="duree">
          <h2 id="duree" className={st.h2}>Attendre la baisse ou rester investi ?</h2>
          <div className="prose">
            <p>
              {fr('Le market timing consiste à attendre une baisse pour acheter, ou à vendre avant qu’elle arrive. Le tableau ci-dessous prend le problème à l’envers : pour chaque mois d’achat possible, il regarde ce que l’actif valait 1, 5 et 10 ans plus tard. Il donne la part de ces périodes terminées en hausse, et la pire d’entre elles.')}
            </p>
          </div>
          <div className={m.dropsScroll} tabIndex={0} role="region" aria-label="Résultat selon la durée de détention">
            <table className={`${m.dropsTable} ${st.wide} ${st.plain}`}>
              <thead>
                <tr>
                  <th scope="col">Actif</th><th scope="col">Depuis</th>
                  {HOLDING_YEARS.map((y) => <th key={y} scope="col">{y} an{y > 1 ? 's' : ''} : en hausse <span className={st.faint}>(pire)</span></th>)}
                </tr>
              </thead>
              <tbody>
                {holdRows.map((r) => (
                  <tr key={r.slug}>
                    <th scope="row"><AssetLink r={r} /></th>
                    <td>{r.summary.first.slice(0, 4)}</td>
                    {HOLDING_YEARS.map((y) => {
                      const h = r.holding[y]
                      return <td key={y} className="num">{h ? <>{pct(h.positiveShare, 0, false)} <span className={h.worst < 0 ? 'down' : st.faint}>({pct(h.worst, 0)})</span></> : '—'}</td>
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={st.note}>
            {fr('Lecture : par exemple, « 80 % (−37 %) » sur 5 ans veut dire que 80 % des périodes de 5 ans ont fini en hausse, et que la pire a perdu 37 %. Les périodes se chevauchent (une par mois de départ) : ce sont des repères, pas des probabilités. Hors dividendes, hors frais et hors impôts. Les cryptos sont exclues : leur historique est trop court pour des périodes de 10 ans.')}
          </p>
          <div className="prose" style={{ marginTop: 24 }}>
            <p>
              {fr('Ce que ça montre : sur un an, tout peut arriver, y compris sur les indices les plus diversifiés. Plus la durée s’allonge, plus la part des périodes en hausse monte, mais pas au même rythme pour tous : un indice d’un seul pays, compté hors dividendes, peut rester longtemps sous son record. Investir chaque mois une somme fixe (')}
              <Link href="/glossaire/dca">DCA</Link>
              {fr(') évite d’avoir à deviner le bon moment : tu peux le rejouer sur chaque actif avec le ')}
              <Link href="/simulateurs/dca/msci-world" onClick={() => trackClick('simulateur_dca', 'etude_chutes', 'msci-world')}>simulateur DCA</Link>
              {fr('. Pour la logique derrière, voir l’article ')}
              <Link href="/blog/dca-investir-chaque-mois">investir chaque mois</Link>.
            </p>
          </div>
        </section>

        <section className={st.section} aria-labelledby="methode">
          <h2 id="methode" className={st.h2}>Méthode et limites</h2>
          <div className="prose">
            <ul>
              <li>{fr('Clôtures mensuelles, converties en euros au taux EUR/USD de fin de mois pour les actifs cotés en dollars. Une même baisse peut donc être plus forte ou plus faible en euros qu’en dollars.')}</li>
              <li>{fr('Indices hors dividendes, comme ils sont publiés. Un ETF qui réinvestit les dividendes s’est remis plus vite que l’indice affiché ici.')}</li>
              <li>{fr('En cours de mois, les creux ont pu être plus profonds : en clôture journalière, les chutes de mars 2020 sont plus fortes que celles mesurées ici.')}</li>
              <li>{fr('Une chute va d’un plus haut historique au creux qui suit, avant le retour au sommet. Une nouvelle baisse survenue avant ce retour compte dans la même chute. Seules les baisses de plus de 10 % sont retenues.')}</li>
              <li>{fr('Crises : sommet cherché entre janvier 2007 et août 2008, entre octobre 2019 et février 2020, et entre juin 2021 et mars 2022 ; creux cherché jusqu’en décembre 2009, décembre 2020 et juin 2023.')}</li>
              <li>{fr('MSCI World et MSCI Emerging Markets sont suivis par les ETF URTH et EEM, l’or par le contrat à terme sur l’once. Sources : Yahoo Finance et Binance.')}</li>
              <li>{fr('Les performances passées ne préjugent pas des performances futures. Cette étude décrit des données, ce n’est pas un conseil en investissement.')}</li>
            </ul>
          </div>
        </section>

        <section className={`${st.section} ${st.cite}`} aria-labelledby="citer">
          <h2 id="citer" className={st.h3}>Citer ou réutiliser cette étude</h2>
          <p>{fr('Tu peux reprendre ces chiffres librement, avec un lien vers cette page.')}</p>
          <p className={st.citation}>{citation}</p>
          <div className={st.actions}>
            <button type="button" className="btn btn--plein" onClick={copy}>{copied ? 'Copié' : 'Copier la citation'}</button>
            <button type="button" className="btn" onClick={download}>Télécharger les données (CSV)</button>
          </div>
        </section>

        <Faq items={faq} title="Chutes des marchés : questions fréquentes" />

        <h2 className={m.subTitle}>Pour aller plus loin</h2>
        <div className={s.chips}>
          <Link href="/glossaire/drawdown" className={s.chip}>Drawdown</Link>
          <Link href="/glossaire/krach" className={s.chip}>Krach</Link>
          <Link href="/glossaire/market-timing" className={s.chip}>Market timing</Link>
          <Link href="/glossaire/dividende" className={s.chip}>Dividende</Link>
          <Link href="/marches" className={s.chip}>Tableau des marchés</Link>
        </div>
      </div>
    </>
  )
}

export async function getStaticProps() {
  const histories = await Promise.all(ASSETS.map((a) => getMonthlyHistory(a.slug)))
  const rows = []
  const missing = []
  ASSETS.forEach((a, i) => {
    const pts = histories[i]?.points
    if (!pts?.length) { missing.push(a.name); return }
    const family = familyOf(a)
    rows.push({
      slug: a.slug,
      name: a.name,
      proxy: a.proxy || null,
      family,
      summary: assetSummary(pts),
      crises: Object.fromEntries(CRISES.map((c) => [c.key, crisisDrop(pts, c)])),
      holding: family === 'crypto' ? null : Object.fromEntries(HOLDING_YEARS.map((y) => [y, holdingStats(pts, y)])),
    })
  })
  const months = rows.map((r) => r.summary.lastMonth).sort()
  const firsts = rows.map((r) => r.summary.first).sort()
  return {
    props: { rows, missing, lastMonth: months[months.length - 1] || null, firstMonth: firsts[0] || null, tracking: { page_template: 'etude' } },
    revalidate: missing.length ? 300 : REVALIDATE,
  }
}
