// ══════════════════════════════════════════════════════════════
// Compléments des fiches du glossaire les plus recherchées :
// sections (H2 + paragraphes / liste) et FAQ (affichée + JSON-LD).
// Chiffres alignés sur lib/tax.js et lib/content/glossary.js,
// vérifiés le 7 décembre 2026. Aucune recommandation personnalisée.
// ══════════════════════════════════════════════════════════════

export const MORE = {
  cto: {
    sections: [
      {
        h: 'Comment fonctionne un compte-titres ?',
        p: [
          'Le CTO s’ouvre dans une banque ou chez un courtier en ligne. Il est toujours associé à un compte espèces : tu y verses de l’argent, puis tu passes des ordres d’achat et de vente sur les titres de ton choix.',
          'Il n’y a ni plafond, ni durée minimale, ni limite géographique : actions américaines, ETF de toutes zones, obligations, fonds. Tu peux détenir plusieurs CTO, en ouvrir un à deux (compte joint) ou au nom d’un enfant mineur.',
        ],
      },
      {
        h: 'Exemple : l’impôt sur une plus-value en CTO',
        p: [
          'Tu achètes pour 5 000 € d’un ETF et tu le revends 6 000 € deux ans plus tard. La plus-value de 1 000 € est imposée à la flat tax : 314 € en 2026 (128 € d’impôt sur le revenu et 186 € de prélèvements sociaux). Il te reste 686 € de gain net.',
          'Dans un PEA de plus de 5 ans, le même gain n’aurait supporté que les prélèvements sociaux, soit 186 €.',
        ],
      },
      {
        h: 'Les frais à surveiller',
        ul: [
          'Les frais de courtage, à chaque achat ou vente.',
          'Les droits de garde, encore facturés par certaines banques traditionnelles.',
          'Les frais de change, si tu achètes des titres cotés dans une autre devise.',
          'La taxe sur les transactions financières de 0,4 % sur l’achat d’actions françaises de plus d’un milliard d’euros de capitalisation.',
          'Les frais de transfert vers un autre établissement, qui ne sont pas plafonnés pour un CTO, contrairement au PEA.',
        ],
      },
    ],
    faq: [
      { q: 'Quelle différence entre un CTO et un PEA ?', a: 'Le PEA est limité aux actions européennes et aux ETF éligibles, plafonné à 150 000 € de versements, mais ses gains ne supportent que les prélèvements sociaux après 5 ans. Le CTO n’a aucune limite, mais ses gains sont imposés à la flat tax de 31,4 % en 2026.' },
      { q: 'Faut-il déclarer les gains d’un CTO ?', a: 'Oui. L’établissement t’envoie un imprimé fiscal unique (IFU) en début d’année, et les montants sont en principe préremplis dans ta déclaration de revenus. Pense à vérifier les moins-values reportables.' },
      { q: 'Peut-on ouvrir un CTO pour un enfant ?', a: 'Oui, un mineur peut être titulaire d’un CTO, géré par ses représentants légaux. Les gains sont alors en principe déclarés avec les revenus du foyer fiscal auquel l’enfant est rattaché.' },
    ],
  },

  pea: {
    sections: [
      {
        h: 'Comment fonctionne un PEA ?',
        p: [
          'Chaque personne majeure fiscalement domiciliée en France peut ouvrir un seul PEA (un couple marié peut donc en avoir deux). Les versements se font en euros, jusqu’à 150 000 €. Les gains réalisés à l’intérieur ne sont pas imposés tant que l’argent reste dans le plan.',
          'On peut y loger des actions de sociétés européennes et des ETF éligibles, y compris des ETF qui suivent le MSCI World ou le S&P 500 grâce à la réplication synthétique. Les actions américaines en direct, les obligations et les cryptos n’y sont pas éligibles.',
        ],
      },
      {
        h: 'Avant et après 5 ans',
        ul: [
          'Avant 5 ans : un retrait entraîne en principe la clôture du plan, et les gains sont imposés à la flat tax de 31,4 %. Des exceptions existent (licenciement, invalidité, mise à la retraite anticipée, création ou reprise d’entreprise).',
          'Après 5 ans : les retraits partiels sont possibles sans clôturer le plan, et tu peux continuer à verser. Les gains retirés ne supportent que les prélèvements sociaux, 18,6 % en 2026.',
          'C’est la date d’ouverture qui compte : ouvrir un PEA tôt, même avec un petit versement, fait démarrer le compteur des 5 ans.',
        ],
      },
      {
        h: 'Exemple : 50 000 € de gains',
        p: [
          'Avec 50 000 € de plus-values retirées d’un PEA de plus de 5 ans, l’impôt est de 9 300 € (18,6 %). Sur un compte-titres, la flat tax aurait coûté 15 700 €, soit 6 400 € de plus.',
        ],
      },
    ],
    faq: [
      { q: 'Peut-on transférer son PEA dans une autre banque ?', a: 'Oui, sans perdre son antériorité fiscale. Les frais de transfert sont plafonnés à 15 € par ligne de titres cotés, avec un maximum de 150 € au total.' },
      { q: 'Qu’est-ce que le PEA-PME et le PEA Jeune ?', a: 'Le PEA-PME est un second plan dédié aux petites et moyennes entreprises, avec un plafond commun de 225 000 € pour les deux plans. Le PEA Jeune permet à un enfant majeur rattaché au foyer fiscal de ses parents d’ouvrir un PEA plafonné à 20 000 €.' },
      { q: 'Combien coûte un PEA ?', a: 'Les frais sont encadrés par la loi : frais d’ouverture limités à 10 € et droits de garde plafonnés. Chez les courtiers en ligne, la tenue de compte est souvent gratuite et seuls les frais de courtage restent. Le comparatif des courtiers PEA de Grapheko les chiffre selon le montant investi.' },
    ],
  },

  etf: {
    sections: [
      {
        h: 'Comment fonctionne un ETF ?',
        p: [
          'L’émetteur (Amundi, iShares, Xtrackers, Vanguard…) construit un fonds qui suit un indice. En réplication physique, il achète les titres de l’indice. En réplication synthétique, il détient un autre panier de titres et échange sa performance contre celle de l’indice avec une banque, ce qui permet par exemple de rendre un indice mondial éligible au PEA.',
          'Chaque ETF a un code ISIN, un indice de référence, des frais courants (TER), une devise de cotation et une politique de dividendes : capitalisant (réinvestis) ou distribuant (versés).',
        ],
      },
      {
        h: 'Exemple : ce que changent les frais',
        p: [
          '10 000 € placés 20 ans sur un marché qui rapporte 6 % par an avant frais deviennent environ 30 900 € avec un ETF à 0,2 % de frais, contre 22 800 € avec un fonds à 1,8 %. L’écart, plus de 8 000 €, vient uniquement des frais.',
        ],
      },
      {
        h: 'Les critères pour comparer deux ETF',
        ul: [
          'L’indice suivi : MSCI World, S&P 500, CAC 40, obligations…',
          'Les frais courants (TER) et l’écart de suivi réel avec l’indice.',
          'L’encours : un fonds de quelques millions d’euros risque davantage d’être fermé.',
          'L’éligibilité au PEA et la politique de dividendes.',
        ],
      },
    ],
    faq: [
      { q: 'Un ETF peut-il perdre de l’argent ?', a: 'Oui. Un ETF suit son indice à la hausse comme à la baisse : un ETF MSCI World a par exemple reculé avec les marchés en 2022. Il diversifie le risque d’une entreprise isolée, pas le risque du marché.' },
      { q: 'ETF capitalisant ou distribuant ?', a: 'Un ETF capitalisant réinvestit les dividendes dans le fonds, un distribuant te les verse. Sur un compte-titres, les dividendes versés sont imposés chaque année ; dans un PEA, la différence fiscale disparaît presque.' },
      { q: 'Où acheter un ETF ?', a: 'Chez un courtier ou une banque, dans un PEA, un compte-titres ou certains contrats d’assurance-vie. Il s’achète en Bourse comme une action, pendant les heures de cotation.' },
    ],
  },

  dca: {
    sections: [
      {
        h: 'Exemple : comment le prix moyen se lisse',
        p: [
          'Tu investis 100 € par mois. Le premier mois, la part vaut 10 € : tu en achètes 10. Le deuxième mois, elle tombe à 5 € : tu en achètes 20. Le troisième, elle remonte à 10 € : 10 parts. Tu as investi 300 € pour 40 parts, soit un prix de revient de 7,50 € par part, plus bas que le prix moyen sur la période (8,33 €).',
        ],
      },
      {
        h: 'DCA ou tout investir d’un coup ?',
        p: [
          'Quand on dispose déjà d’une somme, l’investir en une fois a fait mieux que l’étaler environ deux fois sur trois dans les études historiques, notamment celle de Vanguard publiée en 2012 : les marchés montent plus souvent qu’ils ne baissent, et l’argent qui attend ne travaille pas.',
          'Le DCA reste la méthode naturelle quand on investit au fil de ses revenus, chaque mois. Il réduit aussi le regret d’avoir tout acheté juste avant une chute.',
        ],
      },
      {
        h: 'Mettre en place un DCA',
        ul: [
          'Choisir un support diversifié, par exemple un ETF large.',
          'Fixer un montant et une date que l’on peut tenir dans les mauvais mois.',
          'Vérifier les frais : un achat programmé gratuit change tout sur de petits montants.',
          'Ne pas l’interrompre à chaque baisse : c’est là qu’il achète le moins cher.',
        ],
      },
    ],
    faq: [
      { q: 'Le DCA garantit-il un gain ?', a: 'Non. Si le marché baisse durablement pendant toute la période, le portefeuille est en perte. Le DCA lisse le prix d’achat, il ne supprime pas le risque.' },
      { q: 'Quelle fréquence choisir ?', a: 'Sur longue période, l’écart de résultat entre un rythme hebdomadaire et mensuel est faible. Le mensuel est souvent le plus simple et limite les frais si chaque achat est facturé.' },
      { q: 'Comment savoir ce qu’aurait donné un DCA ?', a: 'Le simulateur DCA de Grapheko rejoue un investissement mensuel sur les vrais cours historiques en euros, pour une vingtaine d’actifs.' },
    ],
  },

  token: {
    sections: [
      {
        h: 'Coin ou token : la différence',
        p: [
          'Un coin est la crypto native d’une blockchain : le BTC pour Bitcoin, l’ETH pour Ethereum, le SOL pour Solana. Il sert à payer les frais du réseau et à le sécuriser.',
          'Un token est émis par-dessus une blockchain existante, grâce à un smart contract qui suit une norme commune. Sur Ethereum, la norme ERC-20 sert aux jetons interchangeables (stablecoins, jetons de protocoles), la norme ERC-721 aux NFT, où chaque jeton est unique.',
        ],
      },
      {
        h: 'Les grandes familles de tokens',
        ul: [
          'Les stablecoins, qui visent à valoir 1 dollar ou 1 euro (USDC, EURC).',
          'Les jetons utilitaires, qui donnent accès à un service.',
          'Les jetons de gouvernance, qui donnent un droit de vote sur l’évolution d’un protocole.',
          'Les jetons représentant un actif réel (actions, obligations, or), encore peu accessibles aux particuliers en Europe.',
          'Les NFT, des jetons uniques attachés à une œuvre, un objet de jeu ou un titre.',
        ],
      },
      {
        h: 'Avant d’acheter un token',
        p: [
          'Vérifie l’adresse du contrat sur le site officiel du projet (des copies frauduleuses portent le même nom), la répartition des jetons entre l’équipe et le public (la tokenomics), et la liquidité réelle : un jeton peu échangé peut être impossible à revendre au prix affiché.',
        ],
      },
    ],
    faq: [
      { q: 'Un token a-t-il une valeur garantie ?', a: 'Non, sauf engagement de remboursement d’un émetteur, comme pour un stablecoin adossé à des réserves. La valeur d’un token dépend de son usage, de sa rareté et de la confiance dans le projet ; beaucoup finissent par ne plus rien valoir.' },
      { q: 'Comment sont imposés les tokens ?', a: 'Comme les autres cryptos en France : échanger un token contre une autre crypto n’est pas imposable, le vendre contre des euros l’est, à la flat tax de 31,4 % en 2026, au-delà de 305 € de cessions dans l’année.' },
    ],
  },

  'flat-tax': {
    sections: [
      {
        h: 'Exemple : 1 000 € de dividendes',
        p: [
          'Tu reçois 1 000 € de dividendes sur un compte-titres. La banque prélève 186 € de prélèvements sociaux et 128 € d’acompte d’impôt sur le revenu : il te reste 686 €. L’année suivante, la déclaration confirme le calcul (ou le corrige si tu optes pour le barème).',
        ],
      },
      {
        h: 'Flat tax ou barème progressif',
        p: [
          'Sur option, tous les revenus du capital de l’année peuvent être imposés au barème de l’impôt sur le revenu à la place des 12,8 %. L’option est globale : elle vaut pour tous les dividendes, intérêts et plus-values de l’année.',
          'Au barème, les dividendes bénéficient d’un abattement de 40 % et une partie de la CSG devient déductible. L’option est souvent intéressante avec une tranche marginale de 0 % ou 11 %, rarement au-delà. Le simulateur flat tax ou barème de Grapheko fait le calcul complet.',
        ],
      },
      {
        h: 'Être dispensé de l’acompte de 12,8 %',
        p: [
          'Si ton revenu fiscal de référence de l’avant-dernière année est inférieur à 50 000 € (personne seule) ou 75 000 € (couple) pour les dividendes, ou à 25 000 € et 50 000 € pour les intérêts, tu peux demander à ta banque de ne pas prélever l’acompte. La demande se fait avant le 30 novembre pour l’année suivante. L’impôt reste dû à la déclaration : seul l’acompte disparaît.',
        ],
      },
    ],
    faq: [
      { q: 'Pourquoi la flat tax est-elle passée de 30 % à 31,4 % ?', a: 'Les prélèvements sociaux sur la plupart des revenus du capital sont passés de 17,2 % à 18,6 % au 1er janvier 2026, à la suite de la hausse de la CSG. La part d’impôt sur le revenu reste de 12,8 %.' },
      { q: 'La flat tax s’applique-t-elle à l’assurance-vie ?', a: 'Pour les versements récents, les gains retirés avant 8 ans sont imposés à 12,8 % plus les prélèvements sociaux, qui restent de 17,2 % pour l’assurance-vie. Après 8 ans, un abattement et un taux réduit s’appliquent.' },
      { q: 'Peut-on choisir le barème une année et la flat tax l’année suivante ?', a: 'Oui. L’option pour le barème se décide chaque année, au moment de la déclaration de revenus, et vaut pour l’ensemble des revenus du capital de l’année concernée.' },
    ],
  },

  tmi: {
    sections: [
      {
        h: 'Le barème 2026 (revenus 2025)',
        p: ['Pour une part de quotient familial, chaque tranche de revenu imposable est taxée à son taux :'],
        ul: [
          'Jusqu’à 11 600 € : 0 %.',
          'De 11 601 € à 29 579 € : 11 %.',
          'De 29 580 € à 84 577 € : 30 %.',
          'De 84 578 € à 181 917 € : 41 %.',
          'Au-delà de 181 917 € : 45 %.',
        ],
      },
      {
        h: 'Exemple : TMI et taux moyen',
        p: [
          'Avec 36 000 € de revenu net imposable pour une part, l’impôt est d’environ 3 904 € : 0 € sur les 11 600 premiers euros, 1 978 € sur la tranche à 11 % et 1 926 € sur la partie au-dessus de 29 579 €. La TMI est de 30 %, mais le taux moyen n’est que de 10,8 %.',
        ],
      },
      {
        h: 'À quoi sert la TMI pour un épargnant',
        ul: [
          'Un versement sur un PER fait économiser environ ta TMI : 300 € d’impôt pour 1 000 € versés à 30 %.',
          'Avec une TMI de 0 % ou 11 %, l’option pour le barème peut coûter moins cher que la flat tax sur les dividendes.',
          'Les revenus fonciers et certains produits sont imposés à ta TMI, en plus des prélèvements sociaux.',
        ],
      },
    ],
    faq: [
      { q: 'Comment connaître sa TMI ?', a: 'Divise ton revenu net imposable par ton nombre de parts, puis repère la tranche dans laquelle tombe le résultat. Le simulateur PER de Grapheko l’affiche aussi à partir de ton revenu et de ta situation familiale.' },
      { q: 'Passer dans la tranche supérieure fait-il payer plus d’impôt sur tout son revenu ?', a: 'Non. Seule la partie du revenu au-dessus du seuil est taxée au taux supérieur. Une augmentation de salaire ne peut pas faire baisser le revenu après impôt.' },
    ],
  },

  'assurance-vie': {
    sections: [
      {
        h: 'Comment fonctionne une assurance-vie ?',
        p: [
          'Tu souscris un contrat auprès d’un assureur, directement ou via une banque ou un courtier, et tu y fais des versements, quand tu veux. L’argent est réparti entre le fonds en euros, à capital garanti, et des unités de compte (fonds, ETF, SCPI), dont la valeur varie.',
          'L’argent reste disponible : tu peux faire un retrait (rachat) à tout moment. L’impôt ne porte que sur la part de gains contenue dans chaque retrait, pas sur le capital versé.',
        ],
      },
      {
        h: 'La fiscalité des retraits',
        ul: [
          'Avant 8 ans, pour les versements effectués depuis le 27 septembre 2017 : 12,8 % d’impôt plus 17,2 % de prélèvements sociaux sur les gains retirés.',
          'Après 8 ans : un abattement annuel de 4 600 € de gains (9 200 € pour un couple), puis 7,5 % d’impôt sur la part des versements jusqu’à 150 000 €, 12,8 % au-delà, plus 17,2 % de prélèvements sociaux.',
          'Sur le fonds en euros, les prélèvements sociaux sont prélevés chaque année sur les intérêts.',
        ],
      },
      {
        h: 'Exemple : un retrait après 8 ans',
        p: [
          'Ton contrat vaut 100 000 €, dont 20 000 € de gains. Tu retires 10 000 € : ce retrait contient 2 000 € de gains (20 %). Après 8 ans, ces 2 000 € sont sous l’abattement de 4 600 € : pas d’impôt sur le revenu. Si ces gains viennent d’unités de compte, seuls 344 € de prélèvements sociaux s’appliquent.',
        ],
      },
    ],
    faq: [
      { q: 'L’assurance-vie est-elle bloquée pendant 8 ans ?', a: 'Non. Les 8 ans ne sont pas une durée de blocage, mais le délai à partir duquel la fiscalité des retraits devient plus douce. L’argent peut être retiré à tout moment.' },
      { q: 'Comment l’assurance-vie se transmet-elle ?', a: 'Les sommes versées avant 70 ans bénéficient d’un abattement de 152 500 € par bénéficiaire. Pour les versements après 70 ans, un abattement global de 30 500 € s’applique aux primes, et les gains sont exonérés.' },
      { q: 'Quels frais regarder ?', a: 'Les frais sur versements, les frais de gestion annuels (souvent autour de 0,5 % à 0,85 % en ligne) et les frais des unités de compte elles-mêmes. Le comparatif assurance-vie de Grapheko les détaille contrat par contrat.' },
    ],
  },

  'livret-a': {
    sections: [
      {
        h: 'Comment sont calculés les intérêts ?',
        p: [
          'Les intérêts se calculent par quinzaine : un versement commence à rapporter le 1er ou le 16 du mois qui suit, et un retrait cesse de rapporter dès la quinzaine en cours. Les intérêts de l’année sont ajoutés au livret le 31 décembre, et rapportent à leur tour l’année suivante.',
        ],
      },
      {
        h: 'Exemple : 10 000 € toute l’année 2026',
        p: [
          'Avec 10 000 € placés toute l’année, à 1,5 % de janvier à juillet puis 1,7 % d’août à décembre, les intérêts 2026 sont d’environ 158 €, sans impôt ni prélèvements sociaux.',
        ],
      },
      {
        h: 'Comment son taux est fixé',
        p: [
          'Le taux est révisé au 1er février et au 1er août selon une formule qui fait la moyenne de l’inflation et des taux à court terme de la zone euro, avec un plancher de 0,5 %. Le gouvernement peut s’en écarter sur avis de la Banque de France.',
        ],
      },
    ],
    faq: [
      { q: 'Peut-on avoir plusieurs Livrets A ?', a: 'Non, un seul par personne, enfants compris. Un couple peut donc en avoir deux, plus un par enfant, chacun plafonné à 22 950 €.' },
      { q: 'Que se passe-t-il au-delà du plafond ?', a: 'Tu ne peux plus faire de versement, mais les intérêts capitalisés peuvent faire dépasser le plafond : ils continuent alors à rapporter.' },
      { q: 'Le Livret A protège-t-il de l’inflation ?', a: 'Pas toujours. En 2022, l’inflation moyenne a atteint 5,2 % en France alors que le Livret A rapportait 1 % puis 2 % : le pouvoir d’achat de l’épargne a baissé. Le simulateur de rendement réel de Grapheko fait le calcul pour d’autres périodes.' },
    ],
  },

  lep: {
    sections: [
      {
        h: 'Qui peut ouvrir un LEP ?',
        p: [
          'L’ouverture dépend du revenu fiscal de référence de l’avant-dernière année : pour 2026, il doit être inférieur à 23 028 € pour une part en métropole, un plafond majoré par demi-part supplémentaire et en outre-mer. On ne peut détenir qu’un LEP par personne, et deux par foyer fiscal au maximum.',
          'La banque vérifie l’éligibilité chaque année directement auprès de l’administration fiscale : il suffit en général de donner son numéro fiscal à l’ouverture.',
        ],
      },
      {
        h: 'Exemple : LEP ou Livret A',
        p: [
          'Avec 10 000 € toute l’année, un LEP à 2,5 % rapporte 250 € d’intérêts, contre moins de 160 € sur un Livret A en 2026. Les deux sont nets d’impôt et de prélèvements sociaux.',
        ],
      },
    ],
    faq: [
      { q: 'Comment savoir si je suis éligible au LEP ?', a: 'Le test d’éligibilité de Grapheko compare ton revenu fiscal de référence aux plafonds officiels, selon ton nombre de parts et ton lieu de vie.' },
      { q: 'Peut-on avoir un LEP et un Livret A ?', a: 'Oui, les deux se cumulent. Si tu es éligible, le LEP est en général le premier livret à remplir, car il rapporte davantage pour le même niveau de sécurité.' },
    ],
  },

  'plan-epargne-retraite': {
    sections: [
      {
        h: 'Le plafond de déduction',
        p: [
          'Pour un salarié, les versements de 2026 sont déductibles dans la limite de 10 % des revenus professionnels de 2025, avec un minimum de 4 710 € et un maximum de 37 680 €. Le plafond non utilisé des trois années précédentes peut s’ajouter, et un couple marié ou pacsé peut mutualiser ses plafonds. Le montant exact figure sur ton avis d’impôt.',
        ],
      },
      {
        h: 'Exemple : 5 000 € versés avec une TMI de 30 %',
        p: [
          'Un versement de 5 000 € réduit ton revenu imposable d’autant et te fait économiser environ 1 500 € d’impôt l’année suivante. À la sortie, les 5 000 € seront imposés au barème, à ta tranche de retraité : si elle est de 11 %, l’impôt final est de 550 € ; si elle reste à 30 %, l’avantage se limite au report de l’impôt dans le temps.',
        ],
      },
      {
        h: 'Quand peut-on débloquer l’argent avant la retraite ?',
        ul: [
          'Achat de la résidence principale (sauf pour les versements obligatoires).',
          'Décès du conjoint ou du partenaire de Pacs, invalidité du titulaire, de ses enfants ou de son conjoint.',
          'Surendettement, fin des droits au chômage, liquidation judiciaire de son entreprise.',
        ],
      },
    ],
    faq: [
      { q: 'Faut-il verser avant le 31 décembre ?', a: 'Pour déduire le versement des revenus de l’année, oui : il doit être encaissé par l’établissement avant le 31 décembre, ce qui demande souvent d’anticiper de quelques jours. Le simulateur PER de Grapheko calcule l’impôt économisé selon le montant.' },
      { q: 'Peut-on ne pas déduire ses versements ?', a: 'Oui, sur option. Le versement n’est alors pas déductible à l’entrée, mais il ne sera pas imposé à la sortie : seuls les gains le seront. C’est parfois pertinent avec une tranche à 0 % ou 11 %.' },
    ],
  },

  'interets-composes': {
    sections: [
      {
        h: 'La formule des intérêts composés',
        p: [
          'Le capital final vaut le capital de départ multiplié par (1 + taux) puissance le nombre d’années. 1 000 € à 5 % pendant 30 ans donnent 1 000 × 1,05³⁰, soit environ 4 322 €.',
          'La règle de 72 donne un ordre de grandeur rapide : divise 72 par le taux annuel pour obtenir le nombre d’années nécessaires pour doubler un capital. À 6 %, il faut environ 12 ans.',
        ],
      },
      {
        h: 'Exemple : 200 € par mois pendant 25 ans',
        p: [
          'En versant 200 € par mois pendant 25 ans à 5 % par an, tu verses 60 000 € et tu obtiens environ 117 000 €. Les intérêts représentent près de la moitié du capital final, et la plus grande partie arrive dans les dernières années.',
        ],
      },
      {
        h: 'Ce qui freine l’effet',
        ul: [
          'Les frais, qui se composent aussi : 1,5 % de frais par an coûte bien plus que 1,5 % du capital au bout de 20 ans.',
          'Les impôts payés chaque année, par exemple sur des dividendes versés.',
          'L’inflation, qui réduit le pouvoir d’achat du capital final.',
          'Les retraits et les interruptions de versement.',
        ],
      },
    ],
    faq: [
      { q: 'Quelle différence entre intérêts simples et composés ?', a: 'Avec des intérêts simples, les gains portent toujours sur le capital de départ. Avec des intérêts composés, ils portent aussi sur les gains déjà obtenus : la croissance s’accélère avec le temps.' },
      { q: 'Les intérêts composés existent-ils en Bourse ?', a: 'Oui, sous forme de rendement composé : les dividendes réinvestis et la hausse des cours s’ajoutent au capital, qui travaille à son tour. Mais en Bourse, le rendement n’est ni fixe ni garanti chaque année.' },
      { q: 'Comment calculer ses intérêts composés ?', a: 'Le simulateur d’intérêts composés de Grapheko calcule le capital final avec un capital de départ, des versements mensuels, une durée et un taux.' },
    ],
  },

  dividende: {
    sections: [
      {
        h: 'Les dates à connaître',
        ul: [
          'La date de détachement : il faut détenir l’action la veille pour toucher le dividende. Ce jour-là, le cours baisse d’un montant proche du dividende.',
          'La date de paiement : le dividende arrive sur ton compte espèces, en général quelques jours plus tard.',
          'Le rendement du dividende : dividende annuel divisé par le cours de l’action.',
        ],
      },
      {
        h: 'Exemple : l’impôt sur un dividende',
        p: [
          'Tu détiens 100 actions qui versent 2 € chacune, soit 200 €. Sur un compte-titres, la banque prélève 62,80 € (flat tax de 31,4 % en 2026) : tu touches 137,20 €. Dans un PEA, les 200 € restent dans le plan sans impôt immédiat.',
          'Pour une action étrangère, le pays de la société peut aussi prélever une retenue à la source, partiellement récupérable sous forme de crédit d’impôt selon les conventions fiscales.',
        ],
      },
    ],
    faq: [
      { q: 'Vaut-il mieux toucher des dividendes ou les réinvestir ?', a: 'Économiquement, un dividende n’enrichit pas : la valeur de l’action baisse d’autant. Sur un compte-titres, le réinvestissement automatique d’un ETF capitalisant évite l’impôt annuel sur les dividendes versés.' },
      { q: 'Comment éviter l’acompte de 12,8 % sur ses dividendes ?', a: 'Si ton revenu fiscal de référence de l’avant-dernière année est inférieur à 50 000 € (75 000 € pour un couple), tu peux demander une dispense à ta banque avant le 30 novembre pour l’année suivante.' },
    ],
  },

  action: {
    sections: [
      {
        h: 'Comment acheter une action ?',
        p: [
          'On achète une action en Bourse via un intermédiaire : courtier en ligne ou banque, dans un compte-titres ou, pour les sociétés européennes, dans un PEA. On passe un ordre (au marché ou à cours limité) qui est exécuté face à un vendeur.',
        ],
      },
      {
        h: 'Exemple : ce que rapporte une action',
        p: [
          'Tu achètes 10 actions à 50 €, soit 500 €. Elles versent 2 € de dividende par an pendant trois ans (60 € au total) et tu les revends 60 € (600 €). Ton gain brut est de 160 €, avant frais et impôts. Si l’entreprise avait déçu, le cours aurait pu tomber à 30 €, et le gain se transformer en perte.',
        ],
      },
      {
        h: 'Les risques d’une action seule',
        p: [
          'Une entreprise peut perdre la moitié de sa valeur en quelques jours sur une mauvaise nouvelle, ou faire faillite. Répartir son argent entre beaucoup d’entreprises, par exemple avec un ETF, réduit fortement ce risque propre à chaque société, sans supprimer le risque du marché.',
        ],
      },
    ],
    faq: [
      { q: 'Action ou obligation : quelle différence ?', a: 'Une action fait de toi un copropriétaire de l’entreprise, avec un gain potentiel illimité et un risque de perte totale. Une obligation fait de toi un prêteur, avec des intérêts connus d’avance et un remboursement prévu, sauf défaut de l’émetteur.' },
      { q: 'Avec combien peut-on commencer ?', a: 'Avec le prix d’une seule action, parfois quelques euros. Certains courtiers proposent aussi des fractions d’action. Les frais fixes pèsent cependant lourd sur de très petits ordres.' },
    ],
  },

  obligation: {
    sections: [
      {
        h: 'Exemple : coupons et remboursement',
        p: [
          'Tu achètes une obligation de 1 000 € à 3 % sur 5 ans. Tu reçois 30 € d’intérêts par an, puis 1 000 € à l’échéance, si l’émetteur ne fait pas défaut.',
        ],
      },
      {
        h: 'Pourquoi le prix varie quand les taux bougent',
        p: [
          'Si les taux du marché montent à 4 % juste après ton achat, une nouvelle obligation rapporte 40 € par an. La tienne, à 30 €, doit baisser de prix pour rester attractive : sa valeur tombe autour de 955 €. Plus l’échéance est lointaine, plus la baisse est forte : c’est la sensibilité, ou duration.',
          'Si tu gardes l’obligation jusqu’à l’échéance, cette baisse temporaire n’a pas d’effet sur le remboursement.',
        ],
      },
      {
        h: 'Comment investir en obligations',
        ul: [
          'Par des fonds ou des ETF obligataires, qui regroupent des centaines d’obligations.',
          'Via le fonds en euros d’une assurance-vie, composé majoritairement d’obligations.',
          'En direct, ce qui demande souvent des montants plus élevés.',
        ],
      },
    ],
    faq: [
      { q: 'Une obligation est-elle sans risque ?', a: 'Non. Il y a le risque de défaut de l’émetteur, mesuré par sa notation, et le risque de taux, qui fait varier le prix avant l’échéance. Les obligations d’États solides restent parmi les placements les moins risqués.' },
      { q: 'Comment sont imposés les coupons ?', a: 'Sur un compte-titres, les intérêts sont imposés à la flat tax de 31,4 % en 2026, ou au barème sur option.' },
    ],
  },

  stablecoin: {
    sections: [
      {
        h: 'Les trois grandes familles',
        ul: [
          'Adossés à de la monnaie : chaque jeton est couvert par des liquidités et des titres d’État détenus par l’émetteur (USDC, EURC).',
          'Adossés à des cryptos : le jeton est garanti par un dépôt de cryptos supérieur à sa valeur, pour absorber les variations.',
          'Algorithmiques : la parité repose sur un mécanisme de marché, sans réserve équivalente. C’est le modèle de TerraUSD, effondré en 2022.',
        ],
      },
      {
        h: 'Ce que change MiCA en Europe',
        p: [
          'Depuis le 30 juin 2024, un stablecoin indexé sur une monnaie doit être émis par un établissement agréé, avec des réserves encadrées et un droit au remboursement. Tether n’ayant pas demandé d’agrément, les plateformes agréées ont retiré l’USDT à leurs clients européens entre fin 2024 et 2026 ; l’USDC et l’EURC de Circle sont, eux, conformes.',
        ],
      },
    ],
    faq: [
      { q: 'Un stablecoin peut-il perdre sa parité ?', a: 'Oui. L’USDC est brièvement tombé sous 0,90 dollar en mars 2023 lors de la faillite de la Silicon Valley Bank, où étaient déposées une partie de ses réserves, avant de revenir à 1 dollar.' },
      { q: 'Convertir une crypto en stablecoin est-il imposable ?', a: 'Non, en France, un échange entre cryptoactifs n’est pas imposable, stablecoins compris. L’impôt intervient lors de la conversion en euros ou de l’achat d’un bien.' },
    ],
  },

  staking: {
    sections: [
      {
        h: 'Les façons de staker',
        ul: [
          'En direct, comme validateur : sur Ethereum, il faut 32 ETH et un serveur toujours en ligne.',
          'Par délégation, via un wallet : tu confies tes jetons à un validateur sans lui en céder la propriété.',
          'Via une plateforme d’échange, la solution la plus simple, qui prélève une commission sur les récompenses.',
          'En staking liquide : tu reçois un jeton représentatif (comme le stETH) que tu peux échanger, avec un risque de contrat supplémentaire.',
        ],
      },
      {
        h: 'Les risques à connaître',
        p: [
          'Le premier risque est le prix de la crypto : un rendement de quelques pour cent par an pèse peu face à une baisse de 50 %. Viennent ensuite le délai de déblocage, qui peut empêcher de vendre pendant plusieurs jours, la sanction (slashing) d’un validateur défaillant et la faillite de la plateforme.',
        ],
      },
    ],
    faq: [
      { q: 'Comment sont imposées les récompenses de staking ?', a: 'L’administration n’a pas encore fixé de doctrine complète sur leur traitement à la réception. En pratique, leur revente en euros entre dans le régime des plus-values crypto. Conserve l’historique de tes récompenses et, en cas de doute, renseigne-toi auprès de l’administration fiscale.' },
      { q: 'Peut-on staker du bitcoin ?', a: 'Non, pas au sens propre : Bitcoin fonctionne en preuve de travail, sécurisée par les mineurs. Les offres de « rendement bitcoin » sont des prêts ou des produits de plateforme, avec leurs propres risques.' },
    ],
  },

  wallet: {
    sections: [
      {
        h: 'Wallet chaud ou froid',
        p: [
          'Un wallet chaud (hot wallet) est une application connectée à internet, sur téléphone ou navigateur : pratique pour les petites sommes et les usages fréquents. Un wallet froid (cold wallet) garde les clés hors ligne, sur une clé matérielle : plus sûr pour des montants importants conservés longtemps.',
        ],
      },
      {
        h: 'Plateforme ou wallet personnel',
        p: [
          'Laisser ses cryptos sur une plateforme revient à lui faire confiance pour les restituer : la faillite de FTX en 2022 a bloqué les fonds de millions de clients. Avec un wallet personnel, personne ne peut geler tes fonds, mais personne ne peut non plus les récupérer si tu perds ta phrase de récupération.',
        ],
      },
      {
        h: 'Les règles de sécurité',
        ul: [
          'Noter la phrase de récupération sur papier, jamais en photo ni dans un fichier.',
          'Ne jamais la saisir sur un site, même s’il imite parfaitement un support officiel.',
          'Vérifier l’adresse de destination avant chaque envoi.',
          'Acheter une clé matérielle directement chez le fabricant, jamais d’occasion.',
        ],
      },
    ],
    faq: [
      { q: 'Faut-il déclarer un wallet personnel aux impôts ?', a: 'Un wallet personnel dont tu détiens les clés n’est pas un compte ouvert auprès d’un prestataire : il n’entre pas dans la déclaration 3916-bis, réservée aux comptes ouverts sur des plateformes étrangères. Les plus-values réalisées restent à déclarer.' },
      { q: 'Que se passe-t-il si je perds mon wallet ?', a: 'Si tu as conservé ta phrase de récupération, tu peux restaurer le wallet sur un autre appareil. Sans elle, les cryptos sont définitivement perdues.' },
    ],
  },

  'fiscalite-crypto': {
    sections: [
      {
        h: 'Comment se calcule la plus-value',
        p: [
          'Le calcul est global, sur l’ensemble du portefeuille crypto : plus-value = prix de cession − (prix total d’acquisition du portefeuille × prix de cession ÷ valeur globale du portefeuille au moment de la cession).',
          'Exemple : ton portefeuille vaut 10 000 € et t’a coûté 6 000 € au total. Tu vends 2 000 € de cryptos contre des euros. La part de prix d’achat correspondante est de 6 000 × 2 000 ÷ 10 000 = 1 200 €, la plus-value de 800 €, et l’impôt de 251,20 € à 31,4 %.',
        ],
      },
      {
        h: 'Les déclarations à faire',
        ul: [
          'Le formulaire 2086 pour le détail des cessions imposables, reporté sur la déclaration 2042 C.',
          'Le formulaire 3916-bis pour chaque compte ouvert sur une plateforme étrangère, même sans vente. Un oubli coûte 750 € par compte, 1 500 € si sa valeur a dépassé 50 000 € dans l’année.',
          'Depuis le 1er janvier 2026, la directive DAC8 oblige les plateformes à transmettre les transactions de leurs clients à l’administration fiscale, avec une première transmission en 2027 au titre de 2026.',
        ],
      },
    ],
    faq: [
      { q: 'Les moins-values crypto sont-elles reportables ?', a: 'Elles s’imputent sur les plus-values crypto de la même année, mais pas sur les années suivantes, ni sur les plus-values de Bourse.' },
      { q: 'Payer avec des cryptos est-il imposable ?', a: 'Oui. Acheter un bien ou un service en cryptos est une cession imposable, au même titre qu’une vente contre des euros.' },
      { q: 'Peut-on choisir le barème pour ses plus-values crypto ?', a: 'Oui, sur option globale avec les autres revenus du capital de l’année. C’est rarement intéressant au-delà d’une tranche marginale de 11 %.' },
    ],
  },

  'frais-de-courtage': {
    sections: [
      {
        h: 'Exemple : le poids des frais sur un petit ordre',
        p: [
          'Pour un achat de 100 €, des frais fixes de 2 € représentent 2 % du montant, une commission de 0,1 % seulement 0,10 €. Sur un ordre de 5 000 €, la commission proportionnelle coûte 5 €, et les 2 € fixes deviennent négligeables. Le bon tarif dépend donc de la taille de tes ordres.',
        ],
      },
      {
        h: 'Les autres frais d’une opération',
        ul: [
          'La taxe sur les transactions financières de 0,4 % à l’achat d’actions de grandes sociétés françaises, due même avec un courtage à 0 €.',
          'Les frais de change, souvent entre 0,1 % et 0,5 % pour un titre coté en dollars.',
          'L’écart entre prix d’achat et de vente (spread), plus large sur les titres peu échangés.',
          'Les droits de garde et frais d’inactivité, encore facturés par certains établissements.',
        ],
      },
    ],
    faq: [
      { q: 'Les frais de courtage d’un PEA sont-ils plafonnés ?', a: 'Oui, la loi plafonne les frais d’un PEA, en pourcentage du montant de chaque ordre passé en ligne. Les courtiers en ligne sont en général bien en dessous.' },
      { q: 'Le courtage gratuit existe-t-il vraiment ?', a: 'Certains courtiers ne facturent pas de commission, sous conditions (montant, ETF partenaires, achats programmés). Ils se rémunèrent alors ailleurs : change, spread, intérêts sur les liquidités. Le comparatif des courtiers PEA de Grapheko calcule le coût total selon le montant.' },
    ],
  },

  ter: {
    sections: [
      {
        h: 'Exemple : un TER de 0,2 % ou de 1,8 %',
        p: [
          'Sur 10 000 € placés 20 ans avec un rendement de 6 % avant frais, un fonds à 0,2 % de frais donne environ 30 900 €, un fonds à 1,8 % environ 22 800 €. Les frais n’apparaissent jamais sur un relevé, mais ils réduisent chaque année la valeur de la part.',
        ],
      },
      {
        h: 'Ce que le TER ne compte pas',
        ul: [
          'Les frais de transaction internes au fonds quand il achète et vend des titres.',
          'Les frais de courtage et de change payés pour acheter le fonds lui-même.',
          'Les frais de l’enveloppe : frais de gestion d’une assurance-vie, droits de garde.',
          'L’écart de suivi : un ETF peut faire légèrement mieux ou moins bien que son indice, au-delà de son TER.',
        ],
      },
      {
        h: 'Où trouver le TER d’un fonds',
        p: [
          'Il figure dans le document d’informations clés (DIC) du fonds, et sur sa fiche chez l’émetteur, sous le nom de frais courants ou frais de gestion. Le simulateur du coût des frais de Grapheko chiffre l’écart entre deux niveaux de frais.',
        ],
      },
    ],
    faq: [
      { q: 'Quel est un bon TER pour un ETF ?', a: 'Pour un ETF sur un grand indice d’actions, les frais courants se situent souvent entre 0,05 % et 0,40 % par an. Au-delà, l’écart doit se justifier par un indice plus spécifique.' },
      { q: 'Le TER est-il prélevé sur mon compte ?', a: 'Non, il est déduit chaque jour de la valeur du fonds. La performance affichée d’un fonds est donc déjà nette de ses frais courants.' },
    ],
  },

  inflation: {
    sections: [
      {
        h: 'Comment calculer un rendement réel',
        p: [
          'Le rendement réel retire l’inflation du rendement affiché : (1 + rendement) ÷ (1 + inflation) − 1. En 2022, un livret à 1 % face à une inflation moyenne de 5,2 % a donné un rendement réel d’environ −4 % : le solde augmentait, le pouvoir d’achat baissait.',
        ],
      },
      {
        h: 'Inflation, BCE et taux',
        p: [
          'La Banque centrale européenne vise une inflation de 2 % à moyen terme. Quand l’inflation dépasse nettement cette cible, elle relève ses taux directeurs, ce qui renchérit le crédit, ralentit l’économie et fait monter, avec un décalage, la rémunération des livrets.',
        ],
      },
      {
        h: 'Ce qui protège plus ou moins de l’inflation',
        ul: [
          'Le Livret A et le LEP, dont la formule tient compte de l’inflation, mais avec retard et sur des montants plafonnés.',
          'Les actions, sur longue période, parce que les entreprises répercutent une partie de la hausse des prix, avec des baisses parfois fortes en chemin.',
          'Les obligations indexées sur l’inflation.',
          'Les liquidités non rémunérées, qui perdent tout le pouvoir d’achat de l’inflation.',
        ],
      },
    ],
    faq: [
      { q: 'Qui mesure l’inflation en France ?', a: 'L’Insee, chaque mois, avec l’indice des prix à la consommation. Il publie une estimation provisoire en fin de mois, puis un chiffre définitif à la mi-mois suivant.' },
      { q: 'Mon épargne bat-elle l’inflation ?', a: 'Le simulateur de rendement réel de Grapheko compare le rendement de ton placement à l’inflation sur la période de ton choix.' },
    ],
  },

  'plus-value': {
    sections: [
      {
        h: 'Comment se calcule une plus-value en Bourse',
        p: [
          'La plus-value se calcule par rapport au prix de revient moyen pondéré (PMP), frais d’achat compris. Si tu as acheté 10 actions à 40 € puis 10 à 60 €, ton PMP est de 50 € : en revendre 10 à 70 € dégage une plus-value de 200 €, moins les frais de vente.',
        ],
      },
      {
        h: 'Moins-values : comment les utiliser',
        ul: [
          'Sur un compte-titres, une moins-value s’impute d’abord sur les plus-values de la même année, puis sur celles des dix années suivantes.',
          'Elles ne s’imputent pas sur les autres revenus, comme les salaires.',
          'Les moins-values crypto suivent un régime à part : elles ne compensent que les plus-values crypto de la même année.',
        ],
      },
    ],
    faq: [
      { q: 'Faut-il payer un impôt sur une plus-value latente ?', a: 'Non. Tant que tu ne vends pas, la plus-value n’est pas réalisée et n’est pas imposée.' },
      { q: 'Vendre avant le 31 décembre pour réduire ses impôts ?', a: 'Réaliser une moins-value avant la fin de l’année permet de réduire l’impôt sur les plus-values de la même année. L’article de Grapheko sur les moins-values avant le 31 décembre détaille les règles et les dates à respecter.' },
    ],
  },

  'prelevements-sociaux': {
    sections: [
      {
        h: 'De quoi se composent les 18,6 %',
        ul: [
          'La CSG (contribution sociale généralisée) : 10,6 % depuis 2026, au lieu de 9,2 %.',
          'La CRDS (contribution au remboursement de la dette sociale) : 0,5 %.',
          'Le prélèvement de solidarité : 7,5 %.',
        ],
      },
      {
        h: 'Quand sont-ils prélevés ?',
        ul: [
          'Dividendes et intérêts : au moment du versement, par la banque.',
          'Plus-values sur un compte-titres : avec l’impôt, après la déclaration de revenus.',
          'Fonds en euros d’une assurance-vie : chaque année, sur les intérêts.',
          'PEA et unités de compte : au moment du retrait, sur la part de gains retirée.',
        ],
      },
      {
        h: 'Exemple : 1 000 € de gains selon l’enveloppe',
        p: [
          'Sur 1 000 € de gains : 186 € de prélèvements sociaux pour un PEA de plus de 5 ans ou un compte-titres (auxquels s’ajoutent 128 € d’impôt sur le CTO), 172 € pour une assurance-vie, 0 € sur un Livret A ou un LEP.',
        ],
      },
    ],
    faq: [
      { q: 'Une partie des prélèvements sociaux est-elle déductible ?', a: 'Oui, mais seulement si tu optes pour le barème progressif : une partie de la CSG payée sur les revenus du capital est alors déductible du revenu imposable de l’année suivante.' },
      { q: 'Pourquoi l’assurance-vie reste-t-elle à 17,2 % ?', a: 'La hausse de la CSG de 2026 a exclu l’assurance-vie, les revenus fonciers et les plus-values immobilières, qui restent soumis à 17,2 % de prélèvements sociaux.' },
    ],
  },
}

export const getMore = (slug) => MORE[slug] || null
