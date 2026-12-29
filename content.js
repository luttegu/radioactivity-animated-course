// Course text in three languages. Nuclide shorthand: {14C} -> superscript mass number,
// {14,6,C} -> mass number over atomic number. Rendered by app.js.
window.COURSE = {
  order: ['intro','atom','stability','alpha','beta','gamma','law','quantum','chain','matter','detect','around','quiz'],
  locale: { fr: 'fr-FR', en: 'en-GB', da: 'da-DK' },

  // Uranium-238 series: symbol, A, Z, decay mode to the next one
  chain: [
    ['U',238,92,'a'],['Th',234,90,'b'],['Pa',234,91,'b','234m'],['U',234,92,'a'],['Th',230,90,'a'],
    ['Ra',226,88,'a'],['Rn',222,86,'a'],['Po',218,84,'a'],['Pb',214,82,'b'],['Bi',214,83,'b'],
    ['Po',214,84,'a'],['Pb',210,82,'b'],['Bi',210,83,'b'],['Po',210,84,'a'],['Pb',206,82,'s']
  ],

  fr: {
    ui: {
      brand: `Radioactivité`, sub: `Cours animé · environ 15 min`, chapter: `Chapitre`, of: `sur`,
      prev: `Précédent`, next: `Suivant`, start: `Recommencer le cours`, pause: `Pause`, play: `Lecture`,
      fact: `Le savais-tu ?`, keys: `À retenir`, restart: `Relancer`, reset: `Remettre à zéro`,
      thin: `Barrière fine`, thick: `Barrière épaisse`, age: `Âge de l'échantillon`,
      score: `Ton score`, right: `Exact.`, wrong: `Pas tout à fait.`, chapters: `Chapitres`
    },
    cv: {
      source: `source`, aTrack: `α : court, épais`, bTrack: `β : long, fin, dévié`, mu: `muon cosmique`,
      proton: `proton`, neutron: `neutron`, stable: `stable`, radio: `radioactif`, years: `ans`,
      nucleons: `nucléons`, protons: `protons`, neutrons: `neutrons`,
      c12: `carbone 12`, c13: `carbone 13`, c14: `carbone 14`,
      axN: `N (neutrons)`, axZ: `Z (protons)`, tooN: `trop de neutrons → β⁻`, tooP: `trop de protons → β⁺`,
      tooH: `trop lourd → α`, bplus: `β⁺ / capture`, model: `modèle de la goutte liquide`,
      speed: `≈ 15 000 km/s`, many: `beaucoup de désintégrations`, eE: `énergie de l'électron (keV)`,
      eP: `énergie du positon (keV)`, shared: `énergie partagée`, annih: `annihilation`,
      excited: `noyau excité`, ground: `état fondamental`, energy: `énergie`,
      left: `noyaux restants`, parent: `noyau radioactif`, daughter: `noyau désintégré`,
      well: `puits = noyau`, barrier: `barrière`, outside: `extérieur`, pin: `Probabilité d'être encore dans le noyau`,
      time: `temps`, zoom: `×10`, thin: `fine`, thick: `épaisse`,
      paper: `papier`, alu: `aluminium 3 mm`, lead: `plomb 1 cm`, pass: `traversent`,
      counter: `compteur`, counts: `coups`, rate: `taux`, rel: `incertitude relative`, tube: `tube Geiger`,
      missed: `non détectée`, ageL: `Âge`, remain: `¹⁴C restant`, limit: `limite pratique`, halfLives: `demi-vies`,
      hl: [`4,47 milliards d'années`,`24,1 jours`,`1,16 minute`,`245 500 ans`,`75 400 ans`,`1 600 ans`,`3,82 jours`,`3,1 minutes`,`27 minutes`,`19,9 minutes`,`164 microsecondes`,`22,2 ans`,`5,01 jours`,`138 jours`,`stable`],
      steps: `8 α + 6 β⁻`
    },
    ch: {
      intro: {
        title: `Un rayonnement venu du cœur des atomes`,
        lead: `Certains noyaux d'atomes sont instables. Sans aucune cause extérieure, ils se transforment en émettant des particules ou de la lumière. C'est la radioactivité.`,
        cap: `Chambre à brouillard vue de dessus. Traces épaisses et courtes : α. Traces fines et tordues : β. Longues traces droites : muons cosmiques.`,
        points: [
          `1896 : Henri Becquerel découvre que des sels d'uranium noircissent une plaque photographique, même dans le noir.`,
          `1898 : Marie et Pierre Curie découvrent le polonium et le radium, et inventent le mot <i>radioactivité</i>.`,
          `C'est une propriété du <b>noyau</b>. Chauffer, comprimer ou faire réagir chimiquement ne la modifie pratiquement pas.`,
          `Dans une chambre à brouillard, chaque particule laisse une traînée de gouttelettes, comme le sillage d'un avion. C'est ce que montre l'animation.`
        ],
        fact: `Marie Curie est la seule personne à avoir reçu le prix Nobel dans deux sciences différentes : physique (1903) et chimie (1911). Ses carnets sont encore radioactifs aujourd'hui.`
      },
      atom: {
        title: `Le noyau : protons et neutrons`,
        lead: `Un atome est surtout fait de vide. Presque toute sa masse se trouve dans un noyau minuscule, formé de protons et de neutrons.`,
        cap: `Trois isotopes du carbone. Rouge : protons. Gris : neutrons.`,
        points: [
          `<b>Z</b> = nombre de protons (numéro atomique). Il fixe l'élément : 6 protons, c'est toujours du carbone.`,
          `<b>A</b> = protons + neutrons (nombre de nucléons). On écrit {14,6,C} : A en haut, Z en bas.`,
          `Les <b>isotopes</b> ont le même Z mais un nombre de neutrons différent. Même chimie, noyau différent.`,
          `{12C} et {13C} sont stables. {14C} a deux neutrons de plus que {12C} et il est radioactif.`
        ],
        fact: `Si un atome avait la taille d'un stade de football, le noyau serait un petit pois au centre, avec plus de 99,9 % de la masse.`
      },
      stability: {
        title: `Pourquoi certains noyaux sont-ils instables ?`,
        lead: `Dans le noyau, deux forces s'affrontent. Seuls certains mélanges de protons et de neutrons tiennent ensemble pour toujours.`,
        cap: `Chaque carré est un noyau. Carte calculée avec le modèle de la goutte liquide (formule de Weizsäcker) ; la vraie carte diffère dans les détails.`,
        points: [
          `L'<b>interaction forte</b> colle les nucléons voisins, mais sa portée n'est que d'environ 10⁻¹⁵ m.`,
          `La <b>force électrique</b> repousse les protons entre eux, et elle agit à travers tout le noyau.`,
          `Les noyaux légers stables ont N ≈ Z. Les noyaux lourds ont besoin de neutrons en plus pour diluer la répulsion.`,
          `Loin de la ligne stable, un noyau se désintègre pour s'en rapprocher : β⁻ s'il a trop de neutrons, β⁺ s'il a trop de protons, α s'il est trop lourd.`
        ],
        fact: `Environ 250 nucléides sont stables, sur plus de 3 000 connus. Le plus lourd noyau stable est le plomb 208. Le bismuth 209, longtemps cru stable, se désintègre avec une demi-vie de 2×10¹⁹ ans : un milliard de fois l'âge de l'Univers.`
      },
      alpha: {
        title: `La désintégration alpha`,
        lead: `Un noyau lourd éjecte un paquet de 2 protons et 2 neutrons : un noyau d'hélium 4, appelé particule α.`,
        cap: `Le radium 226 émet une particule α et devient du radon 222. Noyau dessiné de façon schématique.`,
        points: [
          `Le noyau perd 4 nucléons dont 2 protons : <b>A − 4, Z − 2</b>. Il devient un autre élément.`,
          `Exemple : {226,88,Ra} → {222,86,Rn} + {4,2,He}. Le radium devient du radon.`,
          `Le nombre de nucléons et la charge sont conservés : compte-les des deux côtés de la flèche.`,
          `La particule α part avec 4 à 9 MeV, soit environ 15 000 km/s. Son énergie est très précise : c'est une signature du noyau.`
        ],
        fact: `L'hélium des ballons vient de la désintégration α. Les particules α émises par l'uranium et le thorium des roches capturent deux électrons et deviennent de l'hélium, piégé sous terre pendant des millions d'années.`
      },
      beta: {
        title: `La désintégration bêta`,
        lead: `Dans le noyau, un neutron se change en proton (β⁻) ou un proton en neutron (β⁺). A ne change pas, Z varie d'une unité.`,
        cap: `À gauche : une désintégration. À droite : l'énergie de la particule β sur un grand nombre de désintégrations (forme du spectre simplifiée).`,
        points: [
          `<b>β⁻</b> : n → p + e⁻ + ν̄. Exemple : {14,6,C} → {14,7,N} + e⁻ + ν̄. L'électron est créé à cet instant ; il n'était pas dans le noyau.`,
          `<b>β⁺</b> : p → n + e⁺ + ν. Le positon (antimatière) rencontre vite un électron : les deux disparaissent en deux photons γ de 511 keV. Un proton peut aussi capturer un électron de l'atome (capture électronique).`,
          `L'énergie de l'électron change d'une désintégration à l'autre, car il la partage avec une particule presque indétectable : le <b>neutrino</b>.`,
          `La cause est l'<b>interaction faible</b> : un quark change de nature (d → u pour β⁻).`
        ],
        fact: `En 1930, de l'énergie semblait disparaître dans la désintégration β. Wolfgang Pauli a proposé une particule invisible pour sauver la conservation de l'énergie. Le neutrino n'a été détecté qu'en 1956. Environ 60 milliards de neutrinos du Soleil traversent chaque centimètre carré de ta peau à chaque seconde.`
      },
      gamma: {
        title: `Le rayonnement gamma`,
        lead: `Après une désintégration α ou β, le nouveau noyau est souvent excité. Il se calme en émettant un photon γ : de la lumière de très haute énergie.`,
        cap: `Schéma de désintégration du césium 137, tel que le dessinent les physiciens nucléaires. Les hauteurs sont des énergies.`,
        points: [
          `L'émission γ ne change ni A ni Z. Seule l'énergie du noyau diminue.`,
          `Les niveaux d'énergie du noyau sont discrets (c'est quantique !) : chaque noyau émet des γ d'énergies bien précises.`,
          `Exemple : {137Cs} devient par β⁻ du {137mBa} excité, qui émet un γ de 662 keV.`,
          `Mesurer ces énergies permet d'identifier les atomes radioactifs comme avec un code-barres. C'est la spectrométrie gamma.`
        ],
        fact: `Un photon γ du césium 137 transporte environ 300 000 fois l'énergie d'un photon de lumière visible.`
      },
      law: {
        title: `Le hasard et la demi-vie`,
        lead: `Personne ne peut dire quand un noyau donné va se désintégrer. Mais pour un grand nombre de noyaux, le résultat est très prévisible.`,
        cap: `400 noyaux. Chacun a la même chance de se désintégrer à chaque instant. En pointillés : la loi théorique.`,
        points: [
          `Chaque noyau a le même taux de désintégration λ (probabilité par unité de temps), quel que soit son âge. Un noyau n'a pas de mémoire.`,
          `La <b>demi-vie T½</b> est le temps au bout duquel la moitié des noyaux s'est désintégrée. Après 2 T½ il en reste un quart, après 10 T½ environ 0,1 %.`,
          `Loi : N(t) = N₀ · (½)<sup>t/T½</sup> = N₀ · e<sup>−λt</sup>, avec T½ = ln 2 / λ.`,
          `L'<b>activité</b> A = λN est le nombre de désintégrations par seconde. Unité : le becquerel (1 Bq = 1 désintégration par seconde).`
        ],
        fact: `Les demi-vies vont d'une fraction de milliseconde (polonium 214 : 164 µs) à des milliards d'années (uranium 238 : 4,5 milliards d'années, à peu près l'âge de la Terre).`
      },
      quantum: {
        title: `Le secret quantique : l'effet tunnel`,
        lead: `En physique classique, une particule α ne pourrait jamais sortir du noyau : elle n'a pas assez d'énergie pour franchir la barrière. La mécanique quantique lui permet de passer à travers.`,
        cap: `Résolution numérique de l'équation de Schrödinger pour une particule dans un puits fermé par une barrière (barrière carrée, unités arbitraires). Avec une barrière 1,6 fois plus épaisse, la fuite est environ 5 fois plus lente.`,
        points: [
          `Le noyau est un <b>puits</b> entouré d'une <b>barrière</b>. Dans l'uranium 238, la particule α a 4,2 MeV alors que la barrière dépasse 25 MeV.`,
          `Une particule quantique est décrite par une <b>fonction d'onde ψ</b>. |ψ|² donne la probabilité de la trouver à chaque endroit.`,
          `L'onde ne s'arrête pas net à la barrière : une petite partie passe à travers. Il y a donc une petite probabilité de trouver la particule α dehors. C'est l'<b>effet tunnel</b> (Gamow, 1928).`,
          `L'animation résout l'équation de Schrödinger en direct. La probabilité à l'intérieur baisse de la même fraction à chaque intervalle de temps : la loi exponentielle apparaît toute seule.`,
          `Épaissis un peu la barrière : la fuite ralentit énormément. Voilà pourquoi les demi-vies vont de la microseconde au milliard d'années.`
        ],
        fact: `Dans l'uranium 238, la particule α frappe la barrière environ 10²¹ fois par seconde, avec une chance d'environ 10⁻³⁸ à chaque fois. Sa demi-vie est de 4,5 milliards d'années. Le polonium 212 émet des α deux fois plus énergétiques que le thorium 232 et se désintègre 10²⁴ fois plus vite.`
      },
      chain: {
        title: `Les chaînes de désintégration`,
        lead: `Le noyau fils est souvent radioactif lui aussi. Les désintégrations s'enchaînent jusqu'à un noyau stable.`,
        cap: `La chaîne de l'uranium 238 sur la carte des noyaux. Jaune : α. Bleu : β⁻.`,
        points: [
          `L'uranium 238 a besoin de 14 étapes pour devenir du plomb 206 stable : 8 α et 6 β⁻.`,
          `Sur la carte, une α fait descendre de 2 cases et reculer de 2 ; une β⁻ fait monter de 1 et reculer de 1.`,
          `Les demi-vies de la chaîne vont de 164 microsecondes à 4,5 milliards d'années.`,
          `Un maillon est un gaz : le <b>radon 222</b>. Il sort du sol et peut s'accumuler dans les maisons. C'est la première source d'exposition naturelle.`
        ],
        fact: `La désintégration de l'uranium, du thorium et du potassium fournit environ la moitié de la chaleur interne de la Terre. Elle contribue à faire fonctionner les volcans et la tectonique des plaques.`
      },
      matter: {
        title: `Les rayonnements face à la matière`,
        lead: `Les rayonnements α, β et γ sont ionisants : ils arrachent des électrons aux atomes qu'ils traversent. Plus ils ionisent, plus vite ils s'arrêtent.`,
        cap: `Illustration pour des γ de 662 keV : environ 30 % traversent 1 cm de plomb.`,
        points: [
          `<b>α</b> : lourde et deux fois chargée. Arrêtée par une feuille de papier ou quelques centimètres d'air. Elle ne traverse pas la peau, mais un émetteur α est dangereux s'il est inhalé ou avalé.`,
          `<b>β</b> : des électrons légers. Ils parcourent quelques mètres dans l'air et sont arrêtés par quelques millimètres d'aluminium ou de plastique.`,
          `<b>γ</b> : sans charge, très pénétrant. Jamais totalement arrêté, seulement atténué : chaque centimètre de plomb en retire la même fraction.`,
          `Trois règles de protection : moins de <b>temps</b>, plus de <b>distance</b> (deux fois plus loin, quatre fois moins) et un <b>écran</b>.`
        ],
        fact: `Encore une exponentielle : 1 cm de plomb laisse passer environ 30 % des γ du césium 137, 2 cm environ 8 %, 3 cm environ 2 %.`
      },
      detect: {
        title: `Détecter et mesurer`,
        lead: `Nos sens ne perçoivent pas les rayonnements. Les détecteurs transforment chaque particule en une impulsion électrique que l'on peut compter.`,
        cap: `Un compteur Geiger. Seules les particules qui entrent dans le tube sont comptées. Le taux est donné avec son incertitude de comptage.`,
        points: [
          `Dans un <b>compteur Geiger</b>, la particule ionise le gaz ; une haute tension amplifie ce signal en avalanche : un clic.`,
          `<b>Becquerel (Bq)</b> : activité de la source, en désintégrations par seconde. <b>Gray (Gy)</b> : énergie absorbée par kilogramme. <b>Sievert (Sv)</b> : effet sur le corps, en tenant compte du type de rayonnement.`,
          `Un détecteur ne voit qu'une partie des particules : celles qui vont vers lui et qui interagissent. Ce rendement doit être étalonné.`,
          `Comme la désintégration est aléatoire, compter N événements donne une incertitude d'environ √N. 100 coups : ±10 %. 10 000 coups : ±1 %.`
        ],
        fact: `L'ancienne unité, le curie, est l'activité de 1 gramme de radium : 37 milliards de becquerels. Le becquerel est une toute petite unité !`
      },
      around: {
        title: `La radioactivité autour de nous`,
        lead: `La radioactivité est naturelle et présente partout : dans les roches, l'air, les aliments et en toi. C'est aussi un outil remarquable.`,
        cap: `Déplace le curseur : l'âge d'un échantillon et la fraction de carbone 14 qui reste.`,
        points: [
          `Ton corps contient environ 4 000 Bq de potassium 40 et 3 000 Bq de carbone 14 : des milliers de désintégrations chaque seconde. Une banane : environ 15 Bq.`,
          `L'exposition naturelle vaut environ 2,4 mSv par an en moyenne mondiale, dont à peu près la moitié vient du radon.`,
          `<b>Datation au carbone 14</b> : un être vivant absorbe sans cesse du {14C}. Après sa mort, il décroît avec T½ = 5 700 ans. La fraction restante donne l'âge, jusqu'à environ 50 000 ans.`,
          `Autres usages : électricité, imagerie et traitements médicaux, stérilisation, détecteurs de fumée, sondes spatiales, traçage des atomes en chimie et en biologie.`
        ],
        fact: `À Copenhague, à l'institut de Niels Bohr, George de Hevesy a utilisé des atomes radioactifs comme traceurs pour suivre comment les plantes et les animaux absorbent les éléments. Il a reçu le prix Nobel de chimie en 1943.`
      },
      quiz: {
        title: `Vérifie ce que tu as retenu`,
        lead: `Six questions. Prends ton temps.`,
        q: [
          { q: `Quel rayonnement est arrêté par une simple feuille de papier ?`, o: [`α`, `β`, `γ`], a: 0, e: `La particule α est lourde et deux fois chargée : elle ionise beaucoup et s'arrête très vite.` },
          { q: `Après 3 demi-vies, quelle fraction des noyaux reste-t-il ?`, o: [`1/3`, `1/6`, `1/8`, `aucun`], a: 2, e: `½ × ½ × ½ = 1/8, soit 12,5 %.` },
          { q: `Que se passe-t-il dans le noyau lors d'une désintégration β⁻ ?`, o: [`Un neutron devient un proton`, `Un proton devient un neutron`, `Le noyau perd 4 nucléons`], a: 0, e: `n → p + e⁻ + ν̄. Z augmente de 1, A ne change pas.` },
          { q: `Comment la particule α sort-elle du noyau ?`, o: [`Elle saute par-dessus la barrière`, `Elle traverse la barrière par effet tunnel`, `Un électron la pousse dehors`], a: 1, e: `Son onde fuit à travers la barrière : il y a une petite probabilité de la trouver dehors.` },
          { q: `Peut-on prévoir à quel instant un noyau donné va se désintégrer ?`, o: [`Oui, si l'on connaît son âge`, `Oui, en mesurant sa température`, `Non, seulement une probabilité`], a: 2, e: `Le hasard est fondamental. Seul le comportement d'un grand nombre de noyaux est prévisible.` },
          { q: `Qu'est-ce qui change dans le noyau lors d'une émission γ ?`, o: [`Z`, `A`, `Ni A ni Z, seulement son énergie`], a: 2, e: `Le photon γ emporte de l'énergie, le nombre de protons et de neutrons ne bouge pas.` }
        ]
      }
    }
  },

  en: {
    ui: {
      brand: `Radioactivity`, sub: `Animated course · about 15 min`, chapter: `Chapter`, of: `of`,
      prev: `Back`, next: `Next`, start: `Restart the course`, pause: `Pause`, play: `Play`,
      fact: `Did you know?`, keys: `Key points`, restart: `Run again`, reset: `Reset`,
      thin: `Thin barrier`, thick: `Thick barrier`, age: `Age of the sample`,
      score: `Your score`, right: `Correct.`, wrong: `Not quite.`, chapters: `Chapters`
    },
    cv: {
      source: `source`, aTrack: `α: short, thick`, bTrack: `β: long, thin, bent`, mu: `cosmic muon`,
      proton: `proton`, neutron: `neutron`, stable: `stable`, radio: `radioactive`, years: `years`,
      nucleons: `nucleons`, protons: `protons`, neutrons: `neutrons`,
      c12: `carbon-12`, c13: `carbon-13`, c14: `carbon-14`,
      axN: `N (neutrons)`, axZ: `Z (protons)`, tooN: `too many neutrons → β⁻`, tooP: `too many protons → β⁺`,
      tooH: `too heavy → α`, bplus: `β⁺ / capture`, model: `liquid-drop model`,
      speed: `≈ 15,000 km/s`, many: `many decays`, eE: `electron energy (keV)`,
      eP: `positron energy (keV)`, shared: `shared energy`, annih: `annihilation`,
      excited: `excited nucleus`, ground: `ground state`, energy: `energy`,
      left: `nuclei left`, parent: `radioactive nucleus`, daughter: `decayed nucleus`,
      well: `well = nucleus`, barrier: `barrier`, outside: `outside`, pin: `Probability of still being inside the nucleus`,
      time: `time`, zoom: `×10`, thin: `thin`, thick: `thick`,
      paper: `paper`, alu: `aluminium 3 mm`, lead: `lead 1 cm`, pass: `get through`,
      counter: `counter`, counts: `counts`, rate: `rate`, rel: `relative uncertainty`, tube: `Geiger tube`,
      missed: `not detected`, ageL: `Age`, remain: `¹⁴C left`, limit: `practical limit`, halfLives: `half-lives`,
      hl: [`4.47 billion years`,`24.1 days`,`1.16 minutes`,`245,500 years`,`75,400 years`,`1,600 years`,`3.82 days`,`3.1 minutes`,`27 minutes`,`19.9 minutes`,`164 microseconds`,`22.2 years`,`5.01 days`,`138 days`,`stable`],
      steps: `8 α + 6 β⁻`
    },
    ch: {
      intro: {
        title: `Radiation from the heart of atoms`,
        lead: `Some atomic nuclei are unstable. With no outside cause, they transform and send out particles or light. That is radioactivity.`,
        cap: `A cloud chamber seen from above. Thick short tracks: α. Thin crooked tracks: β. Long straight tracks: cosmic muons.`,
        points: [
          `1896: Henri Becquerel finds that uranium salts darken a photographic plate, even in the dark.`,
          `1898: Marie and Pierre Curie discover polonium and radium, and invent the word <i>radioactivity</i>.`,
          `It is a property of the <b>nucleus</b>. Heating, squeezing or chemical reactions have practically no effect on it.`,
          `In a cloud chamber each particle leaves a trail of droplets, like the contrail behind a plane. That is what the animation shows.`
        ],
        fact: `Marie Curie is the only person to have won Nobel Prizes in two different sciences: physics (1903) and chemistry (1911). Her notebooks are still radioactive today.`
      },
      atom: {
        title: `The nucleus: protons and neutrons`,
        lead: `An atom is mostly empty space. Almost all of its mass sits in a tiny nucleus made of protons and neutrons.`,
        cap: `Three isotopes of carbon. Red: protons. Grey: neutrons.`,
        points: [
          `<b>Z</b> = number of protons (atomic number). It decides the element: 6 protons is always carbon.`,
          `<b>A</b> = protons + neutrons (nucleon number). We write {14,6,C}: A on top, Z below.`,
          `<b>Isotopes</b> have the same Z but different numbers of neutrons. Same chemistry, different nucleus.`,
          `{12C} and {13C} are stable. {14C} has two more neutrons than {12C} and is radioactive.`
        ],
        fact: `If an atom were the size of a football stadium, the nucleus would be a pea at the centre, holding more than 99.9% of the mass.`
      },
      stability: {
        title: `Why are some nuclei unstable?`,
        lead: `Two forces compete inside the nucleus. Only certain mixes of protons and neutrons hold together for ever.`,
        cap: `Each square is a nucleus. Map computed with the liquid-drop model (Weizsäcker formula); the real chart differs in the details.`,
        points: [
          `The <b>strong force</b> glues neighbouring nucleons together, but it only reaches about 10⁻¹⁵ m.`,
          `The <b>electric force</b> pushes protons apart, and it acts across the whole nucleus.`,
          `Light stable nuclei have N ≈ Z. Heavy nuclei need extra neutrons to dilute the repulsion.`,
          `Away from the stable line, a nucleus decays to move closer to it: β⁻ if it has too many neutrons, β⁺ if it has too many protons, α if it is too heavy.`
        ],
        fact: `About 250 nuclides are stable, out of more than 3,000 known. The heaviest stable nucleus is lead-208. Bismuth-209 was long believed stable, but it decays with a half-life of 2×10¹⁹ years: a billion times the age of the Universe.`
      },
      alpha: {
        title: `Alpha decay`,
        lead: `A heavy nucleus ejects a packet of 2 protons and 2 neutrons: a helium-4 nucleus, called an α particle.`,
        cap: `Radium-226 emits an α particle and becomes radon-222. The nucleus is drawn schematically.`,
        points: [
          `The nucleus loses 4 nucleons, 2 of them protons: <b>A − 4, Z − 2</b>. It becomes a different element.`,
          `Example: {226,88,Ra} → {222,86,Rn} + {4,2,He}. Radium becomes radon.`,
          `Nucleon number and charge are conserved: count them on both sides of the arrow.`,
          `The α leaves with 4 to 9 MeV, about 15,000 km/s. Its energy is sharply defined: a signature of the nucleus.`
        ],
        fact: `The helium in party balloons comes from α decay. α particles emitted by uranium and thorium in rocks pick up two electrons and become helium gas, trapped underground for millions of years.`
      },
      beta: {
        title: `Beta decay`,
        lead: `Inside the nucleus, a neutron turns into a proton (β⁻) or a proton into a neutron (β⁺). A stays the same, Z changes by one.`,
        cap: `Left: a single decay. Right: the energy of the β particle over many decays (simplified spectrum shape).`,
        points: [
          `<b>β⁻</b>: n → p + e⁻ + ν̄. Example: {14,6,C} → {14,7,N} + e⁻ + ν̄. The electron is created at that instant; it was not sitting inside the nucleus.`,
          `<b>β⁺</b>: p → n + e⁺ + ν. The positron (antimatter) soon meets an electron: both vanish into two γ photons of 511 keV. A proton can also capture one of the atom's electrons (electron capture).`,
          `The electron's energy differs from one decay to the next, because it shares the energy with an almost undetectable particle: the <b>neutrino</b>.`,
          `The cause is the <b>weak interaction</b>: one quark changes type (d → u for β⁻).`
        ],
        fact: `In 1930 energy seemed to go missing in β decay. Wolfgang Pauli proposed an invisible particle to save energy conservation. The neutrino was only detected in 1956. About 60 billion neutrinos from the Sun cross every square centimetre of your skin each second.`
      },
      gamma: {
        title: `Gamma radiation`,
        lead: `After an α or β decay the new nucleus is often left excited. It settles down by emitting a γ photon: light of very high energy.`,
        cap: `Decay scheme of caesium-137, the way nuclear physicists draw it. Heights are energies.`,
        points: [
          `γ emission changes neither A nor Z. Only the energy of the nucleus goes down.`,
          `The energy levels of a nucleus are discrete (that is quantum physics!), so each nucleus emits γ rays of precise energies.`,
          `Example: by β⁻ decay {137Cs} becomes excited {137mBa}, which emits a γ of 662 keV.`,
          `Measuring these energies identifies radioactive atoms like a barcode. This is gamma spectrometry.`
        ],
        fact: `A γ photon from caesium-137 carries about 300,000 times the energy of a photon of visible light.`
      },
      law: {
        title: `Chance and the half-life`,
        lead: `Nobody can say when one given nucleus will decay. But for a large number of nuclei, the outcome is very predictable.`,
        cap: `400 nuclei. Each has the same chance of decaying at every instant. Dashed: the theoretical law.`,
        points: [
          `Every nucleus has the same decay rate λ (probability per unit time), whatever its age. A nucleus has no memory.`,
          `The <b>half-life T½</b> is the time after which half of the nuclei have decayed. After 2 T½ a quarter is left, after 10 T½ about 0.1%.`,
          `Law: N(t) = N₀ · (½)<sup>t/T½</sup> = N₀ · e<sup>−λt</sup>, with T½ = ln 2 / λ.`,
          `The <b>activity</b> A = λN is the number of decays per second. Unit: the becquerel (1 Bq = 1 decay per second).`
        ],
        fact: `Half-lives range from a fraction of a millisecond (polonium-214: 164 µs) to billions of years (uranium-238: 4.5 billion years, about the age of the Earth).`
      },
      quantum: {
        title: `The quantum secret: tunnelling`,
        lead: `In classical physics an α particle could never leave the nucleus: it does not have enough energy to get over the barrier. Quantum mechanics lets it go through.`,
        cap: `Numerical solution of the Schrödinger equation for a particle in a well closed by a barrier (square barrier, arbitrary units). With a barrier 1.6 times thicker, the leak is about 5 times slower.`,
        points: [
          `The nucleus is a <b>well</b> surrounded by a <b>barrier</b>. In uranium-238 the α has 4.2 MeV, while the barrier is more than 25 MeV high.`,
          `A quantum particle is described by a <b>wave function ψ</b>. |ψ|² gives the probability of finding it at each place.`,
          `The wave does not stop dead at the barrier: a small part leaks through. So there is a small probability of finding the α outside. This is the <b>tunnel effect</b> (Gamow, 1928).`,
          `The animation solves the Schrödinger equation live. The probability inside drops by the same fraction in each time interval: the exponential law appears by itself.`,
          `Make the barrier a little thicker and the leak slows down enormously. That is why half-lives span from microseconds to billions of years.`
        ],
        fact: `In uranium-238 the α hits the barrier about 10²¹ times per second, with a chance of about 10⁻³⁸ each time. Its half-life is 4.5 billion years. Polonium-212 emits α particles with twice the energy of those from thorium-232 and decays 10²⁴ times faster.`
      },
      chain: {
        title: `Decay chains`,
        lead: `The daughter nucleus is often radioactive too. Decays follow one another until a stable nucleus is reached.`,
        cap: `The uranium-238 chain on the chart of nuclides. Yellow: α. Blue: β⁻.`,
        points: [
          `Uranium-238 needs 14 steps to become stable lead-206: 8 α and 6 β⁻.`,
          `On the chart, an α moves 2 squares down and 2 to the left; a β⁻ moves 1 up and 1 to the left.`,
          `The half-lives along the chain go from 164 microseconds to 4.5 billion years.`,
          `One link is a gas: <b>radon-222</b>. It seeps out of the ground and can build up in houses. It is the largest source of natural exposure.`
        ],
        fact: `The decay of uranium, thorium and potassium provides about half of the Earth's internal heat. It helps to drive volcanoes and plate tectonics.`
      },
      matter: {
        title: `Radiation meets matter`,
        lead: `α, β and γ radiation is ionising: it tears electrons off the atoms it passes. The more it ionises, the sooner it stops.`,
        cap: `Illustration for 662 keV γ rays: about 30% get through 1 cm of lead.`,
        points: [
          `<b>α</b>: heavy and doubly charged. Stopped by a sheet of paper or a few centimetres of air. It cannot get through skin, but an α emitter is dangerous if breathed in or swallowed.`,
          `<b>β</b>: light electrons. They travel a few metres in air and are stopped by a few millimetres of aluminium or plastic.`,
          `<b>γ</b>: no charge, very penetrating. Never completely stopped, only weakened: every centimetre of lead removes the same fraction.`,
          `Three rules of protection: less <b>time</b>, more <b>distance</b> (twice as far, four times less) and <b>shielding</b>.`
        ],
        fact: `An exponential again: 1 cm of lead lets about 30% of the γ rays from caesium-137 through, 2 cm about 8%, 3 cm about 2%.`
      },
      detect: {
        title: `Detecting and measuring`,
        lead: `Our senses do not notice radiation. Detectors turn each particle into an electrical pulse that can be counted.`,
        cap: `A Geiger counter. Only particles that enter the tube are counted. The rate is given with its counting uncertainty.`,
        points: [
          `In a <b>Geiger counter</b> the particle ionises the gas; a high voltage amplifies this into an avalanche: one click.`,
          `<b>Becquerel (Bq)</b>: activity of the source, in decays per second. <b>Gray (Gy)</b>: energy absorbed per kilogram. <b>Sievert (Sv)</b>: effect on the body, taking the type of radiation into account.`,
          `A detector sees only part of the particles: those that head its way and interact. This efficiency has to be calibrated.`,
          `Because decay is random, counting N events has an uncertainty of about √N. 100 counts: ±10%. 10,000 counts: ±1%.`
        ],
        fact: `The old unit, the curie, is the activity of 1 gram of radium: 37 billion becquerels. The becquerel is a very small unit!`
      },
      around: {
        title: `Radioactivity around us`,
        lead: `Radioactivity is natural and it is everywhere: in rocks, air, food and in you. It is also a remarkable tool.`,
        cap: `Move the slider: the age of a sample and the fraction of carbon-14 that is left.`,
        points: [
          `Your body contains about 4,000 Bq of potassium-40 and 3,000 Bq of carbon-14: thousands of decays every second. A banana: about 15 Bq.`,
          `Natural exposure is about 2.4 mSv per year as a world average, roughly half of it from radon.`,
          `<b>Carbon-14 dating</b>: a living thing keeps taking in {14C}. After death it decays with T½ = 5,700 years. The fraction left gives the age, up to about 50,000 years.`,
          `Other uses: electricity, medical imaging and treatment, sterilisation, smoke detectors, space probes, tracing atoms in chemistry and biology.`
        ],
        fact: `In Copenhagen, at Niels Bohr's institute, George de Hevesy used radioactive atoms as tracers to follow how plants and animals take up elements. He received the Nobel Prize in Chemistry in 1943.`
      },
      quiz: {
        title: `Check what you remember`,
        lead: `Six questions. Take your time.`,
        q: [
          { q: `Which radiation is stopped by a single sheet of paper?`, o: [`α`, `β`, `γ`], a: 0, e: `The α particle is heavy and doubly charged: it ionises a lot and stops very quickly.` },
          { q: `After 3 half-lives, what fraction of the nuclei is left?`, o: [`1/3`, `1/6`, `1/8`, `none`], a: 2, e: `½ × ½ × ½ = 1/8, or 12.5%.` },
          { q: `What happens inside the nucleus in β⁻ decay?`, o: [`A neutron becomes a proton`, `A proton becomes a neutron`, `The nucleus loses 4 nucleons`], a: 0, e: `n → p + e⁻ + ν̄. Z goes up by 1, A does not change.` },
          { q: `How does the α particle get out of the nucleus?`, o: [`It jumps over the barrier`, `It tunnels through the barrier`, `An electron pushes it out`], a: 1, e: `Its wave leaks through the barrier: there is a small probability of finding it outside.` },
          { q: `Can we predict the moment when one given nucleus will decay?`, o: [`Yes, if we know its age`, `Yes, by measuring its temperature`, `No, only a probability`], a: 2, e: `Chance is fundamental here. Only the behaviour of a large number of nuclei is predictable.` },
          { q: `What changes in the nucleus when it emits a γ ray?`, o: [`Z`, `A`, `Neither A nor Z, only its energy`], a: 2, e: `The γ photon carries energy away; the numbers of protons and neutrons stay the same.` }
        ]
      }
    }
  },

  da: {
    ui: {
      brand: `Radioaktivitet`, sub: `Animeret kursus · cirka 15 min`, chapter: `Kapitel`, of: `af`,
      prev: `Tilbage`, next: `Næste`, start: `Start kurset forfra`, pause: `Pause`, play: `Afspil`,
      fact: `Vidste du det?`, keys: `Det vigtigste`, restart: `Kør igen`, reset: `Nulstil`,
      thin: `Tynd barriere`, thick: `Tyk barriere`, age: `Prøvens alder`,
      score: `Dit resultat`, right: `Rigtigt.`, wrong: `Ikke helt.`, chapters: `Kapitler`
    },
    cv: {
      source: `kilde`, aTrack: `α: kort, tykt`, bTrack: `β: langt, tyndt, bugtet`, mu: `kosmisk myon`,
      proton: `proton`, neutron: `neutron`, stable: `stabil`, radio: `radioaktiv`, years: `år`,
      nucleons: `nukleoner`, protons: `protoner`, neutrons: `neutroner`,
      c12: `kulstof-12`, c13: `kulstof-13`, c14: `kulstof-14`,
      axN: `N (neutroner)`, axZ: `Z (protoner)`, tooN: `for mange neutroner → β⁻`, tooP: `for mange protoner → β⁺`,
      tooH: `for tung → α`, bplus: `β⁺ / indfangning`, model: `dråbemodellen`,
      speed: `≈ 15.000 km/s`, many: `mange henfald`, eE: `elektronens energi (keV)`,
      eP: `positronens energi (keV)`, shared: `delt energi`, annih: `annihilation`,
      excited: `exciteret kerne`, ground: `grundtilstand`, energy: `energi`,
      left: `kerner tilbage`, parent: `radioaktiv kerne`, daughter: `henfaldet kerne`,
      well: `brønd = kerne`, barrier: `barriere`, outside: `udenfor`, pin: `Sandsynlighed for stadig at være i kernen`,
      time: `tid`, zoom: `×10`, thin: `tynd`, thick: `tyk`,
      paper: `papir`, alu: `aluminium 3 mm`, lead: `bly 1 cm`, pass: `slipper igennem`,
      counter: `tæller`, counts: `tællinger`, rate: `tællehastighed`, rel: `relativ usikkerhed`, tube: `geigerrør`,
      missed: `ikke registreret`, ageL: `Alder`, remain: `¹⁴C tilbage`, limit: `praktisk grænse`, halfLives: `halveringstider`,
      hl: [`4,47 milliarder år`,`24,1 dage`,`1,16 minutter`,`245.500 år`,`75.400 år`,`1.600 år`,`3,82 dage`,`3,1 minutter`,`27 minutter`,`19,9 minutter`,`164 mikrosekunder`,`22,2 år`,`5,01 dage`,`138 dage`,`stabil`],
      steps: `8 α + 6 β⁻`
    },
    ch: {
      intro: {
        title: `Stråling fra atomets indre`,
        lead: `Nogle atomkerner er ustabile. Helt af sig selv omdannes de og udsender partikler eller lys. Det kaldes radioaktivitet.`,
        cap: `Et tågekammer set fra oven. Tykke, korte spor: α. Tynde, bugtede spor: β. Lange, lige spor: kosmiske myoner.`,
        points: [
          `1896: Henri Becquerel opdager, at uransalte sværter en fotografisk plade, selv i mørke.`,
          `1898: Marie og Pierre Curie opdager polonium og radium og finder på ordet <i>radioaktivitet</i>.`,
          `Det er en egenskab ved <b>kernen</b>. Varme, tryk og kemiske reaktioner kan i praksis ikke ændre den.`,
          `I et tågekammer efterlader hver partikel et spor af små dråber, ligesom kondensstriben efter et fly. Det er det, animationen viser.`
        ],
        fact: `Marie Curie er den eneste, der har fået Nobelprisen i to forskellige naturvidenskaber: fysik (1903) og kemi (1911). Hendes notesbøger er stadig radioaktive i dag.`
      },
      atom: {
        title: `Kernen: protoner og neutroner`,
        lead: `Et atom er mest tomrum. Næsten hele massen ligger i en lillebitte kerne af protoner og neutroner.`,
        cap: `Tre isotoper af kulstof. Rød: protoner. Grå: neutroner.`,
        points: [
          `<b>Z</b> = antallet af protoner (atomnummeret). Det bestemmer grundstoffet: 6 protoner er altid kulstof.`,
          `<b>A</b> = protoner + neutroner (nukleontallet). Man skriver {14,6,C}: A øverst, Z nederst.`,
          `<b>Isotoper</b> har samme Z, men forskelligt antal neutroner. Samme kemi, forskellig kerne.`,
          `{12C} og {13C} er stabile. {14C} har to neutroner mere end {12C} og er radioaktiv.`
        ],
        fact: `Hvis et atom var så stort som et fodboldstadion, ville kernen være en ært i midten med over 99,9 % af massen.`
      },
      stability: {
        title: `Hvorfor er nogle kerner ustabile?`,
        lead: `I kernen kæmper to kræfter mod hinanden. Kun bestemte blandinger af protoner og neutroner holder sammen for evigt.`,
        cap: `Hver firkant er en kerne. Kortet er beregnet med dråbemodellen (Weizsäckers formel); det rigtige kernekort afviger i detaljerne.`,
        points: [
          `Den <b>stærke kernekraft</b> limer nabonukleoner sammen, men den rækker kun omkring 10⁻¹⁵ m.`,
          `Den <b>elektriske kraft</b> skubber protonerne fra hinanden, og den virker gennem hele kernen.`,
          `Lette stabile kerner har N ≈ Z. Tunge kerner har brug for ekstra neutroner til at fortynde frastødningen.`,
          `Væk fra den stabile linje henfalder en kerne for at komme tættere på den: β⁻ ved for mange neutroner, β⁺ ved for mange protoner, α hvis den er for tung.`
        ],
        fact: `Omkring 250 nuklider er stabile ud af over 3.000 kendte. Den tungeste stabile kerne er bly-208. Bismuth-209 blev længe anset for stabil, men henfalder med en halveringstid på 2×10¹⁹ år: en milliard gange universets alder.`
      },
      alpha: {
        title: `Alfahenfald`,
        lead: `En tung kerne udsender en klump med 2 protoner og 2 neutroner: en helium-4-kerne, som kaldes en α-partikel.`,
        cap: `Radium-226 udsender en α-partikel og bliver til radon-222. Kernen er tegnet skematisk.`,
        points: [
          `Kernen mister 4 nukleoner, heraf 2 protoner: <b>A − 4, Z − 2</b>. Den bliver til et andet grundstof.`,
          `Eksempel: {226,88,Ra} → {222,86,Rn} + {4,2,He}. Radium bliver til radon.`,
          `Nukleontal og ladning er bevaret: tæl efter på begge sider af pilen.`,
          `α-partiklen flyver ud med 4 til 9 MeV, omkring 15.000 km/s. Energien er skarpt bestemt: et fingeraftryk for kernen.`
        ],
        fact: `Helium i balloner stammer fra alfahenfald. α-partikler fra uran og thorium i klipperne opfanger to elektroner og bliver til heliumgas, som har været fanget i undergrunden i millioner af år.`
      },
      beta: {
        title: `Betahenfald`,
        lead: `Inde i kernen bliver en neutron til en proton (β⁻) eller en proton til en neutron (β⁺). A er uændret, Z ændres med én.`,
        cap: `Til venstre: ét henfald. Til højre: β-partiklens energi over mange henfald (forenklet spektrum).`,
        points: [
          `<b>β⁻</b>: n → p + e⁻ + ν̄. Eksempel: {14,6,C} → {14,7,N} + e⁻ + ν̄. Elektronen opstår i samme øjeblik; den lå ikke inde i kernen.`,
          `<b>β⁺</b>: p → n + e⁺ + ν. Positronen (antistof) møder hurtigt en elektron: begge forsvinder og bliver til to γ-fotoner på 511 keV. En proton kan også indfange en af atomets elektroner (elektronindfangning).`,
          `Elektronens energi er forskellig fra henfald til henfald, fordi den deler energien med en næsten usynlig partikel: <b>neutrinoen</b>.`,
          `Årsagen er den <b>svage vekselvirkning</b>: en kvark skifter type (d → u ved β⁻).`
        ],
        fact: `I 1930 så det ud, som om der forsvandt energi i betahenfald. Wolfgang Pauli foreslog en usynlig partikel for at redde energibevarelsen. Neutrinoen blev først påvist i 1956. Omkring 60 milliarder neutrinoer fra Solen passerer hver kvadratcentimeter af din hud hvert sekund.`
      },
      gamma: {
        title: `Gammastråling`,
        lead: `Efter et α- eller β-henfald er den nye kerne ofte exciteret. Den falder til ro ved at udsende en γ-foton: lys med meget høj energi.`,
        cap: `Henfaldsskema for cæsium-137, sådan som kernefysikere tegner det. Højderne er energier.`,
        points: [
          `γ-udsendelse ændrer hverken A eller Z. Kun kernens energi falder.`,
          `Kernens energiniveauer er diskrete (det er kvantefysik!), så hver kerne udsender γ-stråling med helt bestemte energier.`,
          `Eksempel: {137Cs} bliver ved β⁻-henfald til exciteret {137mBa}, som udsender en γ-foton på 662 keV.`,
          `Måler man energierne, kan man genkende radioaktive stoffer som med en stregkode. Det hedder gammaspektrometri.`
        ],
        fact: `En γ-foton fra cæsium-137 har omkring 300.000 gange så meget energi som en foton af synligt lys.`
      },
      law: {
        title: `Tilfældighed og halveringstid`,
        lead: `Ingen kan sige, hvornår en bestemt kerne henfalder. Men for et stort antal kerner er resultatet meget forudsigeligt.`,
        cap: `400 kerner. Hver har samme chance for at henfalde i hvert øjeblik. Stiplet: den teoretiske lov.`,
        points: [
          `Hver kerne har samme henfaldsrate λ (sandsynlighed pr. tidsenhed), uanset hvor gammel den er. En kerne har ingen hukommelse.`,
          `<b>Halveringstiden T½</b> er den tid, der går, før halvdelen af kernerne er henfaldet. Efter 2 T½ er en fjerdedel tilbage, efter 10 T½ cirka 0,1 %.`,
          `Henfaldsloven: N(t) = N₀ · (½)<sup>t/T½</sup> = N₀ · e<sup>−λt</sup>, hvor T½ = ln 2 / λ.`,
          `<b>Aktiviteten</b> A = λN er antallet af henfald pr. sekund. Enhed: becquerel (1 Bq = 1 henfald pr. sekund).`
        ],
        fact: `Halveringstider spænder fra brøkdele af et millisekund (polonium-214: 164 µs) til milliarder af år (uran-238: 4,5 milliarder år, omtrent Jordens alder).`
      },
      quantum: {
        title: `Kvantehemmeligheden: tunneleffekten`,
        lead: `I klassisk fysik kunne en α-partikel aldrig forlade kernen: den har ikke energi nok til at komme over barrieren. Kvantemekanikken lader den gå igennem.`,
        cap: `Numerisk løsning af Schrödingerligningen for en partikel i en brønd lukket af en barriere (firkantet barriere, vilkårlige enheder). Med en barriere, der er 1,6 gange tykkere, går lækagen cirka 5 gange langsommere.`,
        points: [
          `Kernen er en <b>brønd</b> omgivet af en <b>barriere</b>. I uran-238 har α-partiklen 4,2 MeV, mens barrieren er over 25 MeV høj.`,
          `En kvantepartikel beskrives med en <b>bølgefunktion ψ</b>. |ψ|² giver sandsynligheden for at finde den hvert sted.`,
          `Bølgen stopper ikke brat ved barrieren: en lille del siver igennem. Der er altså en lille sandsynlighed for at finde α-partiklen udenfor. Det er <b>tunneleffekten</b> (Gamow, 1928).`,
          `Animationen løser Schrödingerligningen, mens du ser på. Sandsynligheden indeni falder med samme brøkdel i hvert tidsrum: eksponentialloven kommer helt af sig selv.`,
          `Gør barrieren lidt tykkere, og lækagen bliver enormt meget langsommere. Derfor spænder halveringstider fra mikrosekunder til milliarder af år.`
        ],
        fact: `I uran-238 rammer α-partiklen barrieren omkring 10²¹ gange i sekundet med en chance på cirka 10⁻³⁸ hver gang. Dens halveringstid er 4,5 milliarder år. Polonium-212 udsender α-partikler med dobbelt så høj energi som thorium-232 og henfalder 10²⁴ gange hurtigere.`
      },
      chain: {
        title: `Henfaldskæder`,
        lead: `Datterkernen er ofte også radioaktiv. Henfaldene fortsætter, indtil der dannes en stabil kerne.`,
        cap: `Uran-238-kæden på kernekortet. Gul: α. Blå: β⁻.`,
        points: [
          `Uran-238 skal igennem 14 trin for at blive til stabilt bly-206: 8 α og 6 β⁻.`,
          `På kortet flytter et α-henfald 2 felter ned og 2 til venstre; et β⁻-henfald 1 op og 1 til venstre.`,
          `Halveringstiderne i kæden går fra 164 mikrosekunder til 4,5 milliarder år.`,
          `Ét led er en gas: <b>radon-222</b>. Den siver op af jorden og kan samle sig i huse. Radon er den største kilde til naturlig bestråling.`
        ],
        fact: `Henfald af uran, thorium og kalium leverer omkring halvdelen af Jordens indre varme. Det er med til at drive vulkaner og pladetektonik.`
      },
      matter: {
        title: `Stråling møder stof`,
        lead: `α-, β- og γ-stråling er ioniserende: den river elektroner løs fra de atomer, den passerer. Jo mere den ioniserer, jo hurtigere stopper den.`,
        cap: `Illustration for γ-stråling på 662 keV: omkring 30 % slipper igennem 1 cm bly.`,
        points: [
          `<b>α</b>: tung og dobbelt ladet. Stoppes af et stykke papir eller få centimeter luft. Den kan ikke trænge gennem huden, men en α-kilde er farlig, hvis den indåndes eller sluges.`,
          `<b>β</b>: lette elektroner. De når nogle meter i luft og stoppes af få millimeter aluminium eller plast.`,
          `<b>γ</b>: ingen ladning, meget gennemtrængende. Den stoppes aldrig helt, kun svækkes: hver centimeter bly fjerner den samme brøkdel.`,
          `Tre regler for beskyttelse: kortere <b>tid</b>, større <b>afstand</b> (dobbelt så langt væk, fire gange mindre) og <b>afskærmning</b>.`
        ],
        fact: `Eksponentielt igen: 1 cm bly lader omkring 30 % af γ-strålingen fra cæsium-137 slippe igennem, 2 cm omkring 8 % og 3 cm omkring 2 %.`
      },
      detect: {
        title: `Påvisning og måling`,
        lead: `Vores sanser mærker ikke stråling. Detektorer omdanner hver partikel til en elektrisk puls, som kan tælles.`,
        cap: `En geigertæller. Kun partikler, der kommer ind i røret, bliver talt. Tællehastigheden angives med sin tælleusikkerhed.`,
        points: [
          `I en <b>geigertæller</b> ioniserer partiklen gassen; en høj spænding forstærker det til en lavine: ét klik.`,
          `<b>Becquerel (Bq)</b>: kildens aktivitet, i henfald pr. sekund. <b>Gray (Gy)</b>: absorberet energi pr. kilogram. <b>Sievert (Sv)</b>: virkningen på kroppen, hvor der tages hensyn til strålingens type.`,
          `En detektor ser kun en del af partiklerne: dem, der flyver i dens retning og vekselvirker. Denne effektivitet skal kalibreres.`,
          `Fordi henfald er tilfældige, har en tælling på N hændelser en usikkerhed på cirka √N. 100 tællinger: ±10 %. 10.000 tællinger: ±1 %.`
        ],
        fact: `Den gamle enhed curie er aktiviteten af 1 gram radium: 37 milliarder becquerel. En becquerel er altså en meget lille enhed!`
      },
      around: {
        title: `Radioaktivitet omkring os`,
        lead: `Radioaktivitet er naturlig og findes overalt: i klipper, i luften, i maden og i dig. Den er også et fantastisk værktøj.`,
        cap: `Flyt skyderen: prøvens alder og den brøkdel af kulstof-14, der er tilbage.`,
        points: [
          `Din krop indeholder omkring 4.000 Bq kalium-40 og 3.000 Bq kulstof-14: tusindvis af henfald hvert sekund. En banan: cirka 15 Bq.`,
          `Den naturlige bestråling er omkring 2,4 mSv om året i gennemsnit på verdensplan, og cirka halvdelen kommer fra radon.`,
          `<b>Kulstof-14-datering</b>: en levende organisme optager hele tiden {14C}. Efter døden henfalder det med T½ = 5.700 år. Den brøkdel, der er tilbage, giver alderen, op til cirka 50.000 år.`,
          `Andre anvendelser: elproduktion, medicinsk billeddannelse og behandling, sterilisering, røgalarmer, rumsonder og sporstoffer i kemi og biologi.`
        ],
        fact: `I København, på Niels Bohrs institut, brugte George de Hevesy radioaktive atomer som sporstoffer til at følge, hvordan planter og dyr optager grundstoffer. Han fik Nobelprisen i kemi i 1943.`
      },
      quiz: {
        title: `Tjek, hvad du har lært`,
        lead: `Seks spørgsmål. Tag dig god tid.`,
        q: [
          { q: `Hvilken stråling stoppes af et enkelt stykke papir?`, o: [`α`, `β`, `γ`], a: 0, e: `α-partiklen er tung og dobbelt ladet: den ioniserer meget og stopper hurtigt.` },
          { q: `Hvor stor en brøkdel af kernerne er tilbage efter 3 halveringstider?`, o: [`1/3`, `1/6`, `1/8`, `ingen`], a: 2, e: `½ × ½ × ½ = 1/8, altså 12,5 %.` },
          { q: `Hvad sker der i kernen ved et β⁻-henfald?`, o: [`En neutron bliver til en proton`, `En proton bliver til en neutron`, `Kernen mister 4 nukleoner`], a: 0, e: `n → p + e⁻ + ν̄. Z stiger med 1, A er uændret.` },
          { q: `Hvordan slipper α-partiklen ud af kernen?`, o: [`Den hopper over barrieren`, `Den tunnelerer gennem barrieren`, `En elektron skubber den ud`], a: 1, e: `Dens bølge siver gennem barrieren: der er en lille sandsynlighed for at finde den udenfor.` },
          { q: `Kan man forudsige, hvornår en bestemt kerne henfalder?`, o: [`Ja, hvis man kender dens alder`, `Ja, ved at måle dens temperatur`, `Nej, kun en sandsynlighed`], a: 2, e: `Tilfældigheden er grundlæggende. Kun opførslen af et stort antal kerner kan forudsiges.` },
          { q: `Hvad ændres i kernen, når den udsender γ-stråling?`, o: [`Z`, `A`, `Hverken A eller Z, kun energien`], a: 2, e: `γ-fotonen fører energi væk; antallet af protoner og neutroner er uændret.` }
        ]
      }
    }
  }
};
