// Second batch of chapters (quantum mechanics and more radioactivity). Loaded after content.js:
// it sets the new chapter order and adds text, canvas labels and quiz questions to window.COURSE.
(function () {
  const D = window.COURSE;
  D.order = ['intro','atom','forces','stability','binding','pauli','valley',
             'alpha','beta','capture','gamma','law','chain','equil',
             'particle','wave','waves','wavefn','strange','shadows','ball','scale','entangle',
             'levels','uncert','music','quantum','gn','weak','proof',
             'matter','detect','detectors','gasregions','gasbeta','nai','junction','hpge','aspec','lsc','choose',
             'mca','effic','background','deadtime',
             'gspec','ident','halflife','icpoes','icpms',
             'fission','around','quiz'];
  D.parts = [['intro','atom','forces','stability','binding','pauli','valley'], ['alpha','beta','capture','gamma','law','chain','equil'],
             ['particle','wave','waves','wavefn','strange','shadows','ball','scale','entangle'], ['levels','uncert','music','quantum','gn','weak','proof'],
             ['matter','detect','detectors','gasregions','gasbeta','nai','junction','hpge','aspec','lsc','choose'], ['mca','effic','background','deadtime'],
             ['gspec','ident','halflife','icpoes','icpms'], ['fission','around','quiz']];

  // measured binding energy per nucleon (MeV): mass number, value, label
  D.binding = [[2,1.112,'²H'],[3,2.573],[4,7.074,'⁴He'],[6,5.332],[7,5.606],[9,6.463],[11,6.928],[12,7.680,'¹²C'],[14,7.476],[16,7.976],
    [20,8.032],[24,8.261],[28,8.448],[32,8.493],[40,8.551],[48,8.723],[56,8.790,'⁵⁶Fe'],[62,8.795],[64,8.736],[84,8.718],[90,8.710],
    [98,8.635],[120,8.505,'¹²⁰Sn'],[132,8.428],[138,8.393],[144,8.327],[158,8.202],[174,8.084],[184,8.005],[197,7.916],[208,7.867,'²⁰⁸Pb'],
    [232,7.615],[235,7.591],[238,7.570,'²³⁸U']];
  // alpha emitters: symbol, A, Z, alpha energy (MeV), half-life (s), label side (0 none, 1 right, -1 left), label shift down (px)
  const Y = 3.15576e7, d = 86400;
  D.alphas = [['Th',232,90,4.012,1.40e10*Y,1,-4],['U',238,92,4.198,4.468e9*Y,1,9],['U',234,92,4.775,2.455e5*Y,0],['Th',230,90,4.687,7.54e4*Y,0],
    ['Ra',226,88,4.784,1600*Y,1],['Th',228,90,5.423,1.912*Y,0],['Po',210,84,5.304,138.4*d,-1],['Rn',222,86,5.490,3.822*d,1],['Ra',224,88,5.685,3.63*d,0],
    ['Po',218,84,6.002,186,1],['Rn',220,86,6.288,55.6,0],['Po',216,84,6.778,0.145,1],['Po',214,84,7.687,1.64e-4,1],['Po',212,84,8.785,2.99e-7,-1]];

  const add = {
    fr: {
      ui: { sub: `Cours animé · environ 30 min`, few: `Peu de noyaux`, many: `Beaucoup de noyaux`, one: `Une fente`, two: `Deux fentes`, shortD: `Fille à vie courte`, longD: `Fille à vie longue` },
      parts: [`Le noyau`, `Les désintégrations`, `La mécanique quantique`, `Mesurer et utiliser`],
      cv: {
        axA: `A (nombre de nucléons)`, axB: `énergie de liaison par nucléon (MeV)`, fus: `fusion →`, fis: `← fission`, most: `les plus liés`,
        s1: `1. capture d'un électron K`, s2: `2. un neutrino s'échappe`, s3: `3. trou comblé : rayon X`,
        par: `mère`, dau: `fille`, stb: `stable`, eqA: `activité de la mère`, eqB: `activité de la fille`, tB: `temps (demi-vies de la fille)`, tA: `temps (demi-vies de la mère)`,
        eqOK: `Équilibre : même activité`, eqGrow: `L'activité de la fille monte…`, noEq: `Pas d'équilibre : la fille s'accumule`, ratio: `fille / mère`,
        slit2: `deux fentes`, slit1: `une fente`, screen: `écran`, npart: `particules`,
        spec: `spectre : des raies`, eph: `énergie du photon`, 
        pos: `position x`, mom: `impulsion p`, narrow: `paquet étroit`, wide: `paquet large`,
        axE: `énergie de la particule α (MeV)`, axT: `demi-vie`, tu: [`1 µs`, `1 ms`, `1 s`, `1 jour`, `1 an`, `10⁶ ans`, `10⁹ ans`], gam: `formule de Gamow (ajustée)`,
        neu: `neutron`, pro: `proton`, charge: `charge`,
        det: `détecteur (germanium)`, photo: `effet photoélectrique`, compton: `diffusion Compton`, thru: `traverse sans interagir`,
        peak: `pic 662 keV`, edge: `front Compton`, cont: `fond Compton`, axEk: `énergie déposée (keV)`, logc: `coups (échelle log)`,
        fiss: `fissions`, gen: `génération`, free: `neutrons libres`, dies: `Les neutrons s'échappent : la réaction s'éteint`, grows: `Réaction en chaîne`
      },
      ch: {
        binding: {
          title: `Masse, énergie et liaison`,
          lead: `Un noyau pèse moins lourd que ses protons et ses neutrons pris séparément. La masse manquante est devenue de l'énergie de liaison : E = mc².`,
          cap: `Énergie de liaison par nucléon mesurée pour quelques noyaux. Plus le point est haut, plus le noyau est solidement lié.`,
          points: [
            `Exemple : 2 protons + 2 neutrons pèsent 4,0319 u, mais un noyau d'hélium 4 seulement 4,0015 u. La différence, 0,0304 u, correspond à 28,3 MeV d'énergie de liaison.`,
            `En divisant par le nombre de nucléons on obtient la courbe : elle monte vite, culmine vers le fer et le nickel (8,8 MeV par nucléon), puis redescend lentement.`,
            `Toute transformation qui fait monter les noyaux sur la courbe libère de l'énergie : la <b>fusion</b> des noyaux légers, la <b>fission</b> des noyaux lourds et les désintégrations radioactives.`,
            `L'énergie d'une désintégration est simplement la masse qui disparaît, multipliée par c². Elle se compte en MeV, un million de fois plus que les eV des réactions chimiques.`
          ],
          fact: `Le Soleil fusionne environ 600 millions de tonnes d'hydrogène par seconde et perd 4 millions de tonnes de masse sous forme de lumière. Ses protons sont trop lents pour vaincre leur répulsion électrique : ils ne fusionnent que grâce à l'effet tunnel.`
        },
        capture: {
          title: `La capture électronique`,
          lead: `Un noyau qui a trop de protons a une autre solution : avaler un des électrons internes de son propre atome. Un proton devient alors un neutron.`,
          cap: `Le fer 55 capture un électron K et devient du manganèse 55. Seules les deux couches électroniques internes sont dessinées.`,
          points: [
            `p + e⁻ → n + ν. Même résultat que β⁺ : A inchangé, Z − 1. Exemple : {55,26,Fe} + e⁻ → {55,25,Mn} + ν.`,
            `Rien de chargé ne sort du noyau : seulement un neutrino, toujours avec la même énergie.`,
            `L'électron capturé laisse un trou dans la couche interne. Un électron extérieur y tombe et l'atome émet un <b>rayon X</b> (ici 5,9 keV) ou éjecte un autre électron (électron Auger). C'est ainsi qu'on détecte cette désintégration.`,
            `La capture est la seule possibilité quand l'énergie disponible est inférieure à 1,022 MeV (deux fois la masse de l'électron, le seuil d'énergie de la désintégration β⁺).`
          ],
          fact: `Le potassium 40 se désintègre par capture électronique en argon 40 dans environ 11 % des cas. Presque tout l'argon de l'air, près de 1 % de l'atmosphère, a été produit ainsi. C'est aussi la base de la datation potassium-argon des roches.`
        },
        equil: {
          title: `Mère et fille : l'équilibre`,
          lead: `Quand le noyau fils est lui aussi radioactif, ses atomes sont créés et détruits en même temps. Tout dépend de celui des deux qui vit le plus longtemps.`,
          cap: `1 000 atomes : mère (bleu), fille (jaune), stable (gris). Courbes : activités calculées avec la loi de décroissance.`,
          points: [
            `Les atomes fils naissent au rythme de l'activité de la mère et disparaissent au rythme de leur propre activité.`,
            `Si la mère vit beaucoup plus longtemps, l'activité de la fille monte jusqu'à <b>égaler</b> celle de la mère : chaque désintégration de la mère est suivie d'une désintégration de la fille. C'est l'<b>équilibre séculaire</b>, atteint après environ 7 demi-vies de la fille.`,
            `À l'équilibre il y a très peu d'atomes fils, mais ils se désintègrent vite : même activité.`,
            `Si la fille vit plus longtemps que la mère, il n'y a pas d'équilibre : la fille s'accumule, puis décroît à son propre rythme.`,
            `Dans un minerai d'uranium ancien, tous les maillons de la chaîne ont la même activité que l'uranium 238.`
          ],
          fact: `Le célèbre rayon γ de 662 keV « du césium 137 » est en réalité émis par son fils, le baryum 137m (demi-vie 2,55 minutes). Les deux sont à l'équilibre en une vingtaine de minutes, si bien que personne ne le remarque.`
        },
        waves: {
          title: `Les particules sont aussi des ondes`,
          lead: `Envoie des particules une par une à travers deux fentes. Chacune arrive en un seul point, mais ensemble elles dessinent la figure d'une onde.`,
          cap: `Expérience des deux fentes simulée. Chaque point est une particule détectée sur l'écran ; les barres comptent les arrivées.`,
          points: [
            `Chaque particule arrive en un point précis : c'est un corpuscule. Mais les points s'accumulent en franges, comme le feraient des ondes passant par les deux fentes : c'est aussi une onde.`,
            `Louis de Broglie (1924) : une particule de quantité de mouvement p a une longueur d'onde λ = h / p.`,
            `L'onde ne donne que des <b>probabilités</b> : là où son intensité |ψ|² est grande, la particule a de fortes chances d'arriver ; là où elle est nulle, elle n'arrive jamais. Personne ne peut prévoir où tombera la suivante.`,
            `C'est le même hasard que celui de la désintégration radioactive : la physique quantique prévoit les statistiques, pas l'événement individuel.`,
            `On l'a observé avec des électrons, des neutrons, des atomes et même des molécules de 2 000 atomes.`
          ],
          fact: `Le célèbre chat de Schrödinger (1935) commence par un atome radioactif. La théorie quantique décrit l'atome comme à la fois désintégré et intact tant que personne ne regarde. Schrödinger a mis un chat dans la boîte pour montrer à quel point cela paraît étrange pour des objets ordinaires.`
        },
        levels: {
          title: `L'énergie monte par marches`,
          lead: `Une onde enfermée ne peut vibrer que de certaines façons, comme une corde de guitare. Pour une particule enfermée, cela veut dire que seules certaines énergies sont permises.`,
          cap: `Une particule dans une boîte, le modèle quantique le plus simple. Chaque niveau a son onde stationnaire. Chaque saut vers le bas émet un photon qui emporte exactement la différence d'énergie.`,
          points: [
            `Seul un nombre entier de demi-ondes tient dans la boîte : n = 1, 2, 3… Les énergies valent E₁, 4 E₁, 9 E₁… Rien n'est permis entre deux.`,
            `Plus la boîte est petite, plus les marches sont hautes : quelques eV pour les électrons d'un atome, de l'ordre du million d'eV pour les nucléons d'un noyau 100 000 fois plus petit.`,
            `Quand le système descend d'un niveau à un autre, il émet un photon qui a exactement la différence. D'où les raies très fines des rayons γ.`,
            `Exemple : après la désintégration β⁻ du cobalt 60, le nickel 60 descend deux marches et émet deux γ, 1 173 et 1 332 keV, l'un après l'autre.`,
            `Protons et neutrons remplissent leurs niveaux par couches, comme les électrons dans l'atome. Les noyaux à couches pleines (2, 8, 20, 28, 50, 82 ou 126 protons ou neutrons, les <b>nombres magiques</b>) sont particulièrement stables.`
          ],
          fact: `Le plomb 208 est doublement magique : 82 protons et 126 neutrons. C'est pourquoi il est le plus lourd des noyaux stables et le point d'arrivée de la chaîne du thorium.`
        },
        uncert: {
          title: `Le principe d'incertitude de Heisenberg`,
          lead: `Une onde ne peut pas être à la fois très courte dans l'espace et avoir une seule longueur d'onde. Une particule ne peut donc pas avoir en même temps une position précise et une quantité de mouvement précise.`,
          cap: `Deux paquets d'ondes libres (solution exacte de l'équation de Schrödinger). Celui qui est serré en position contient beaucoup d'impulsions différentes et s'étale vite.`,
          points: [
            `Δx · Δp ≥ ħ / 2 : mieux la position est définie, plus la quantité de mouvement est dispersée, et inversement.`,
            `Ce n'est pas un défaut de nos instruments. C'est une propriété des ondes.`,
            `Enferme un proton ou un neutron dans un noyau (Δx ≈ 10⁻¹⁵ m) : sa quantité de mouvement ne peut pas être nulle et son énergie cinétique vaut plusieurs MeV. Enferme un électron dans un atome (10⁻¹⁰ m) : quelques eV. Voilà pourquoi les énergies nucléaires sont un million de fois plus grandes que les énergies chimiques.`,
            `Une relation semblable relie l'énergie et le temps : un état qui ne vit qu'un temps τ a une énergie floue d'environ ħ / τ.`
          ],
          fact: `L'état excité du fer 57 à 14,4 keV vit environ 140 nanosecondes : son énergie est définie à 5 milliardièmes d'eV près. Avec ce rayon γ, des physiciens ont mesuré en 1960 que la lumière perd de l'énergie en montant de 22 mètres contre la gravité, comme Einstein l'avait prédit.`
        },
        gn: {
          title: `L'effet tunnel à l'épreuve des mesures`,
          lead: `Si la désintégration α est un effet tunnel, un peu plus d'énergie doit raccourcir énormément la demi-vie. Les mesures le confirment.`,
          cap: `Énergie α et demi-vie mesurées pour 14 noyaux des chaînes de l'uranium et du thorium. En pointillés : la formule de Gamow pour l'effet tunnel, ajustée sur ces points.`,
          points: [
            `Chaque point est un vrai noyau. L'échelle verticale est logarithmique : elle va de la microseconde à dix milliards d'années.`,
            `Du thorium 232 (4,0 MeV, 14 milliards d'années) au polonium 212 (8,8 MeV, 0,3 microseconde) : 2,2 fois plus d'énergie, une demi-vie 10²⁴ fois plus courte.`,
            `Geiger et Nuttall ont remarqué cette règle en 1911, sans pouvoir l'expliquer. En 1928, George Gamow l'a déduite de l'effet tunnel : plus la particule α a d'énergie, plus la barrière à traverser est mince et basse.`,
            `Ce fut l'un des premiers grands succès de la mécanique quantique appliquée au noyau.`
          ],
          fact: `L'effet tunnel travaille autour de toi. Une clé USB enregistre chaque bit en faisant passer des électrons par effet tunnel à travers une couche isolante. Le microscope à effet tunnel s'en sert pour voir les atomes un par un.`
        },
        weak: {
          title: `La désintégration bêta vue de l'intérieur`,
          lead: `Protons et neutrons sont faits de trois quarks. Dans la désintégration β⁻, un quark change de nature. La force responsable est l'interaction faible.`,
          cap: `Un neutron (quarks u d d) devient un proton (u u d). Distances et durées ne sont pas à l'échelle : le W n'existe que moins de 10⁻²⁶ s.`,
          points: [
            `Un neutron, c'est u d d ; un proton, u u d. Un quark u porte la charge +⅔, un quark d la charge −⅓.`,
            `Un quark d se change en quark u en émettant un <b>boson W⁻</b>, le messager de l'interaction faible.`,
            `Le W⁻ se désintègre presque aussitôt en un électron et un antineutrino. La charge électrique est conservée à chaque étape.`,
            `Le W est 86 fois plus lourd qu'un proton : la désintégration n'a pas l'énergie de le fabriquer. La mécanique quantique n'autorise cet « emprunt » d'énergie que pendant un temps extrêmement court (incertitude énergie-temps). C'est pourquoi l'interaction est faible et n'agit que sur 10⁻¹⁸ m.`,
            `La désintégration β⁺ est l'image miroir : u → d + W⁺, puis W⁺ → e⁺ + ν.`
          ],
          fact: `Un neutron libre, hors d'un noyau, est radioactif : sa demi-vie est d'environ 10 minutes. Dans un noyau stable il ne peut pas se désintégrer, car le noyau obtenu serait plus lourd. Le boson W a été observé au CERN en 1983.`
        },
        gspec: {
          title: `Lire un spectre gamma`,
          lead: `Un rayon γ reste invisible tant qu'il n'a pas donné son énergie à un électron du détecteur. Ce qu'il donne dépend du type de collision.`,
          cap: `Simulation simplifiée de γ de 662 keV dans un détecteur au germanium. En bas : spectre de l'énergie déposée, en échelle logarithmique.`,
          points: [
            `<b>Effet photoélectrique</b> : le photon est absorbé et donne toute son énergie à un électron.`,
            `<b>Diffusion Compton</b> : le photon rebondit sur un électron, lui cède une partie de son énergie et repart dans une autre direction avec le reste.`,
            `Si tout finit par être absorbé, le coup tombe dans le <b>pic d'absorption totale</b> à 662 keV. Si le photon diffusé s'échappe, il tombe dans le <b>fond Compton</b>, qui s'arrête au front Compton (477 keV).`,
            `Au-dessus de 1,022 MeV, un troisième processus apparaît : le photon peut se transformer en une paire électron-positon.`,
            `La position des pics dit quels noyaux sont présents ; leur surface dit en quelle quantité.`
          ],
          fact: `Un détecteur au germanium, refroidi à environ −190 °C, sépare des rayons γ dont les énergies ne diffèrent que de 0,2 %. Une seule mesure peut identifier des dizaines de noyaux radioactifs différents dans un échantillon.`
        },
        fission: {
          title: `Fission et réaction en chaîne`,
          lead: `Un noyau très lourd peut se casser en deux. Il libère beaucoup d'énergie et quelques neutrons, qui peuvent casser d'autres noyaux à leur tour.`,
          cap: `Réaction en chaîne schématique. Chaque fission (éclair) libère 2 ou 3 neutrons. Avec peu de noyaux, la plupart des neutrons s'échappent ; avec beaucoup, le nombre de fissions grandit.`,
          points: [
            `Exemple : n + {235U} → {141Ba} + {92Kr} + 3 n. Environ 200 MeV sont libérés, 40 fois plus que dans une désintégration α.`,
            `Les deux fragments ont trop de neutrons : ils sont radioactifs β⁻. Ce sont les principaux déchets radioactifs des réacteurs nucléaires.`,
            `Si en moyenne exactement un neutron de chaque fission provoque une nouvelle fission, la réaction est stable : c'est un réacteur. Des barres de contrôle absorbent les neutrons en trop.`,
            `La fission se produit aussi toute seule, sans neutron : la <b>fission spontanée</b> est une forme de radioactivité, et encore une fois un effet tunnel. Elle est très rare dans l'uranium.`,
            `La fission a été découverte en 1938 (Hahn, Strassmann) et expliquée par Lise Meitner et Otto Frisch, qui a porté la nouvelle à Niels Bohr à Copenhague.`
          ],
          fact: `La nature a construit un réacteur avant nous. À Oklo, au Gabon, il y a environ 2 milliards d'années, un gisement d'uranium imbibé d'eau a entretenu une réaction en chaîne par intermittence pendant des centaines de milliers d'années.`
        }
      },
      quizLead: `Dix questions. Prends ton temps.`,
      quiz: [
        { q: `Dans l'expérience des deux fentes, on envoie les particules une par une. Que voit-on sur l'écran ?`, o: [`Deux bandes, une derrière chaque fente`, `Des franges qui se construisent point par point`, `Un brouillard uniforme`], a: 1, e: `Chaque particule arrive en un point, mais la probabilité d'arrivée suit la figure de l'onde.` },
        { q: `Quels noyaux sont les plus solidement liés ?`, o: [`Les plus légers, comme l'hydrogène`, `Ceux proches du fer et du nickel`, `Les plus lourds, comme l'uranium`], a: 1, e: `C'est pourquoi fusionner des noyaux légers et casser des noyaux lourds libèrent tous deux de l'énergie.` },
        { q: `Dans une capture électronique, que devient le numéro atomique Z ?`, o: [`Il augmente de 1`, `Il diminue de 1`, `Il ne change pas`], a: 1, e: `Un proton et l'électron capturé deviennent un neutron et un neutrino.` },
        { q: `Une mère à vie longue a une fille à vie courte. Au bout d'un temps assez long, l'activité de la fille…`, o: [`égale celle de la mère`, `devient beaucoup plus grande`, `tombe à zéro`], a: 0, e: `Chaque désintégration de la mère est suivie d'une désintégration de la fille : c'est l'équilibre séculaire.` }
      ]
    },

    en: {
      ui: { sub: `Animated course · about 30 min`, few: `Few nuclei`, many: `Many nuclei`, one: `One slit`, two: `Two slits`, shortD: `Short-lived daughter`, longD: `Long-lived daughter` },
      parts: [`The nucleus`, `Decays`, `Quantum mechanics`, `Measuring and using`],
      cv: {
        axA: `A (number of nucleons)`, axB: `binding energy per nucleon (MeV)`, fus: `fusion →`, fis: `← fission`, most: `most tightly bound`,
        s1: `1. a K electron is captured`, s2: `2. a neutrino escapes`, s3: `3. hole filled: X-ray`,
        par: `parent`, dau: `daughter`, stb: `stable`, eqA: `parent activity`, eqB: `daughter activity`, tB: `time (daughter half-lives)`, tA: `time (parent half-lives)`,
        eqOK: `Equilibrium: same activity`, eqGrow: `Daughter activity is rising…`, noEq: `No equilibrium: the daughter piles up`, ratio: `daughter / parent`,
        slit2: `two slits`, slit1: `one slit`, screen: `screen`, npart: `particles`,
        spec: `spectrum: sharp lines`, eph: `photon energy`,
        pos: `position x`, mom: `momentum p`, narrow: `narrow packet`, wide: `wide packet`,
        axE: `energy of the α particle (MeV)`, axT: `half-life`, tu: [`1 µs`, `1 ms`, `1 s`, `1 day`, `1 year`, `10⁶ years`, `10⁹ years`], gam: `Gamow's formula (fitted)`,
        neu: `neutron`, pro: `proton`, charge: `charge`,
        det: `detector (germanium)`, photo: `photoelectric effect`, compton: `Compton scattering`, thru: `passes without interacting`,
        peak: `662 keV peak`, edge: `Compton edge`, cont: `Compton continuum`, axEk: `deposited energy (keV)`, logc: `counts (log scale)`,
        fiss: `fissions`, gen: `generation`, free: `free neutrons`, dies: `Neutrons escape: the reaction dies out`, grows: `Chain reaction`
      },
      ch: {
        binding: {
          title: `Mass, energy and binding`,
          lead: `A nucleus weighs less than its protons and neutrons taken separately. The missing mass has become binding energy: E = mc².`,
          cap: `Measured binding energy per nucleon for selected nuclei. The higher the point, the more tightly bound the nucleus.`,
          points: [
            `Example: 2 protons + 2 neutrons weigh 4.0319 u, but a helium-4 nucleus only 4.0015 u. The difference, 0.0304 u, corresponds to 28.3 MeV of binding energy.`,
            `Dividing by the number of nucleons gives the curve: it rises quickly, peaks near iron and nickel (8.8 MeV per nucleon), then slowly falls.`,
            `Any change that moves nuclei up the curve releases energy: <b>fusion</b> of light nuclei, <b>fission</b> of heavy ones, and radioactive decay.`,
            `The energy of a decay is simply the mass that disappears, multiplied by c². It is counted in MeV, a million times more than the eV of chemical reactions.`
          ],
          fact: `The Sun fuses about 600 million tonnes of hydrogen every second and loses 4 million tonnes of mass as light. Its protons are too slow to overcome their electric repulsion: they only fuse thanks to quantum tunnelling.`
        },
        capture: {
          title: `Electron capture`,
          lead: `A nucleus with too many protons has another option: swallow one of the inner electrons of its own atom. A proton then becomes a neutron.`,
          cap: `Iron-55 captures a K electron and becomes manganese-55. Only the two inner electron shells are drawn.`,
          points: [
            `p + e⁻ → n + ν. Same result as β⁺: A unchanged, Z − 1. Example: {55,26,Fe} + e⁻ → {55,25,Mn} + ν.`,
            `Nothing charged leaves the nucleus: only a neutrino, always with the same energy.`,
            `The captured electron leaves a hole in the inner shell. An outer electron drops into it and the atom emits an <b>X-ray</b> (here 5.9 keV) or ejects another electron (an Auger electron). That is how this decay is detected.`,
            `Capture is the only possibility when the available energy is below 1.022 MeV (twice the electron mass, the energy threshold for β⁺ decay).`
          ],
          fact: `Potassium-40 decays by electron capture into argon-40 in about 11 % of cases. Almost all the argon in the air, nearly 1 % of the atmosphere, was produced this way. It is also the basis of potassium–argon dating of rocks.`
        },
        equil: {
          title: `Parent and daughter: equilibrium`,
          lead: `When the daughter is radioactive too, its atoms are created and destroyed at the same time. What happens depends on which of the two lives longer.`,
          cap: `1,000 atoms: parent (blue), daughter (yellow), stable (grey). Curves: activities computed from the decay law.`,
          points: [
            `Daughter atoms are born at the rate of the parent's activity and disappear at the rate of their own activity.`,
            `If the parent lives much longer, the daughter's activity climbs until it <b>equals</b> the parent's: every decay of the parent is followed by one of the daughter. This is <b>secular equilibrium</b>, reached after about 7 half-lives of the daughter.`,
            `At equilibrium there are very few daughter atoms, but they decay fast: same activity.`,
            `If the daughter lives longer than the parent, there is no equilibrium: the daughter piles up, then decays at its own pace.`,
            `In an old uranium ore, every link of the chain has the same activity as uranium-238.`
          ],
          fact: `The famous 662 keV γ ray "of caesium-137" is in fact emitted by its daughter, barium-137m (half-life 2.55 minutes). The two are in equilibrium within about twenty minutes, so nobody notices.`
        },
        waves: {
          title: `Particles are also waves`,
          lead: `Send particles one at a time through two slits. Each one lands at a single point, but together they draw the pattern of a wave.`,
          cap: `Simulated two-slit experiment. Each dot is one particle detected on the screen; the bars count the arrivals.`,
          points: [
            `Each particle arrives at one precise point: it is a particle. But the dots pile up in fringes, as waves passing through both slits would: it is also a wave.`,
            `Louis de Broglie (1924): a particle with momentum p has a wavelength λ = h / p.`,
            `The wave only gives <b>probabilities</b>: where its intensity |ψ|² is large, the particle is likely to land; where it is zero, it never does. Nobody can predict where the next one will land.`,
            `It is the same chance as in radioactive decay: quantum physics predicts the statistics, not the individual event.`,
            `This has been observed with electrons, neutrons, atoms, and even molecules of 2,000 atoms.`
          ],
          fact: `Schrödinger's famous cat (1935) starts with a radioactive atom. Quantum theory describes the atom as both decayed and intact as long as nobody looks. Schrödinger put a cat in the box to show how strange that sounds for everyday objects.`
        },
        levels: {
          title: `Energy comes in steps`,
          lead: `A wave that is shut in can only vibrate in certain ways, like a guitar string. For a confined particle, this means that only certain energies are allowed.`,
          cap: `A particle in a box, the simplest quantum model. Each level has its standing wave. Each jump down emits a photon that carries exactly the energy difference.`,
          points: [
            `Only a whole number of half-waves fits in the box: n = 1, 2, 3… The energies are E₁, 4 E₁, 9 E₁… Nothing in between is allowed.`,
            `The smaller the box, the higher the steps: a few eV for the electrons of an atom, around a million eV for the nucleons of a nucleus 100,000 times smaller.`,
            `When the system drops from one level to another, it emits a photon with exactly the difference. Hence the very sharp lines of γ rays.`,
            `Example: after the β⁻ decay of cobalt-60, nickel-60 comes down two steps and emits two γ rays, 1,173 and 1,332 keV, one after the other.`,
            `Protons and neutrons fill their levels in shells, like electrons in an atom. Nuclei with full shells (2, 8, 20, 28, 50, 82 or 126 protons or neutrons, the <b>magic numbers</b>) are especially stable.`
          ],
          fact: `Lead-208 is doubly magic: 82 protons and 126 neutrons. This is why it is the heaviest stable nucleus and the end point of the thorium chain.`
        },
        uncert: {
          title: `Heisenberg's uncertainty principle`,
          lead: `A wave cannot be both very short in space and have a single wavelength. So a particle cannot have a precise position and a precise momentum at the same time.`,
          cap: `Two free wave packets (exact solution of the Schrödinger equation). The one squeezed in position contains many different momenta and spreads out fast.`,
          points: [
            `Δx · Δp ≥ ħ / 2: the better the position is defined, the more the momentum is spread, and the other way round.`,
            `This is not a flaw in our instruments. It is a property of waves.`,
            `Shut a proton or a neutron in a nucleus (Δx ≈ 10⁻¹⁵ m): its momentum cannot be zero and its kinetic energy is several MeV. Shut an electron in an atom (10⁻¹⁰ m): a few eV. That is why nuclear energies are a million times larger than chemical energies.`,
            `A similar relation links energy and time: a state that lives only for a time τ has an energy blurred by about ħ / τ.`
          ],
          fact: `The excited state of iron-57 at 14.4 keV lives about 140 nanoseconds, so its energy is defined to within 5 billionths of an eV. With this γ ray, physicists measured in 1960 that light loses energy when it climbs 22 metres against gravity, as Einstein had predicted.`
        },
        gn: {
          title: `Tunnelling put to the test`,
          lead: `If α decay is tunnelling, a little more energy should shorten the half-life enormously. The measurements agree.`,
          cap: `Measured α energy and half-life of 14 nuclei from the uranium and thorium chains. Dashed: Gamow's tunnelling formula, fitted to these points.`,
          points: [
            `Each dot is a real nucleus. The vertical scale is logarithmic: it runs from a microsecond to ten billion years.`,
            `From thorium-232 (4.0 MeV, 14 billion years) to polonium-212 (8.8 MeV, 0.3 microseconds): 2.2 times more energy, a half-life 10²⁴ times shorter.`,
            `Geiger and Nuttall noticed this rule in 1911, without being able to explain it. In 1928 George Gamow derived it from tunnelling: the more energy the α particle has, the thinner and lower the barrier it has to cross.`,
            `It was one of the first great successes of quantum mechanics applied to the nucleus.`
          ],
          fact: `Tunnelling is at work around you. A USB stick stores each bit by making electrons tunnel through an insulating layer. The scanning tunnelling microscope uses it to see atoms one by one.`
        },
        weak: {
          title: `Beta decay seen from inside`,
          lead: `Protons and neutrons are made of three quarks. In β⁻ decay, one quark changes type. The force responsible is the weak interaction.`,
          cap: `A neutron (quarks u d d) becomes a proton (u u d). Distances and durations are not to scale: the W only exists for less than 10⁻²⁶ s.`,
          points: [
            `A neutron is u d d; a proton is u u d. A u quark has charge +⅔, a d quark has charge −⅓.`,
            `A d quark turns into a u quark by emitting a <b>W⁻ boson</b>, the messenger of the weak interaction.`,
            `The W⁻ decays almost at once into an electron and an antineutrino. Electric charge is conserved at every step.`,
            `The W is 86 times heavier than a proton: the decay does not have the energy to make it. Quantum mechanics allows this "loan" of energy only for an extremely short time (energy–time uncertainty). That is why the interaction is weak and only acts over 10⁻¹⁸ m.`,
            `β⁺ decay is the mirror image: u → d + W⁺, then W⁺ → e⁺ + ν.`
          ],
          fact: `A free neutron, outside a nucleus, is radioactive: its half-life is about 10 minutes. Inside a stable nucleus it cannot decay, because the nucleus obtained would be heavier. The W boson was observed at CERN in 1983.`
        },
        gspec: {
          title: `Reading a gamma spectrum`,
          lead: `A γ ray stays invisible until it has given its energy to an electron in the detector. How much it gives depends on the kind of collision.`,
          cap: `Simplified simulation of 662 keV γ rays in a germanium detector. Bottom: spectrum of the deposited energy, on a logarithmic scale.`,
          points: [
            `<b>Photoelectric effect</b>: the photon is absorbed and gives all its energy to an electron.`,
            `<b>Compton scattering</b>: the photon bounces off an electron, gives it part of its energy and leaves in another direction with the rest.`,
            `If everything ends up absorbed, the count falls in the <b>full-energy peak</b> at 662 keV. If the scattered photon escapes, it falls in the <b>Compton continuum</b>, which stops at the Compton edge (477 keV).`,
            `Above 1.022 MeV a third process appears: the photon can turn into an electron–positron pair.`,
            `The position of the peaks tells which nuclei are present; their area tells how much.`
          ],
          fact: `A germanium detector, cooled to about −190 °C, separates γ rays whose energies differ by only 0.2 %. A single measurement can identify dozens of different radioactive nuclei in a sample.`
        },
        fission: {
          title: `Fission and chain reaction`,
          lead: `A very heavy nucleus can break in two. It releases a lot of energy and a few neutrons, which can break other nuclei in turn.`,
          cap: `Schematic chain reaction. Each fission (flash) frees 2 or 3 neutrons. With few nuclei, most neutrons escape; with many, the number of fissions grows.`,
          points: [
            `Example: n + {235U} → {141Ba} + {92Kr} + 3 n. About 200 MeV is released, 40 times more than in an α decay.`,
            `The two fragments have too many neutrons: they are β⁻ radioactive. They are the main radioactive waste of nuclear reactors.`,
            `If on average exactly one neutron from each fission causes a new fission, the reaction is steady: that is a reactor. Control rods absorb the surplus neutrons.`,
            `Fission also happens by itself, without a neutron: <b>spontaneous fission</b> is a form of radioactivity, and once again a tunnel effect. It is very rare in uranium.`,
            `Fission was discovered in 1938 (Hahn, Strassmann) and explained by Lise Meitner and Otto Frisch, who took the news to Niels Bohr in Copenhagen.`
          ],
          fact: `Nature built a reactor before we did. At Oklo in Gabon, about 2 billion years ago, a uranium deposit soaked with water kept a chain reaction going on and off for hundreds of thousands of years.`
        }
      },
      quizLead: `Ten questions. Take your time.`,
      quiz: [
        { q: `In the two-slit experiment, particles are sent one at a time. What appears on the screen?`, o: [`Two bands, one behind each slit`, `Fringes that build up dot by dot`, `A uniform fog`], a: 1, e: `Each particle lands at one point, but the probability of landing follows the wave pattern.` },
        { q: `Which nuclei are the most tightly bound?`, o: [`The lightest, like hydrogen`, `Those near iron and nickel`, `The heaviest, like uranium`], a: 1, e: `That is why fusing light nuclei and splitting heavy ones both release energy.` },
        { q: `In electron capture, what happens to the atomic number Z?`, o: [`It goes up by 1`, `It goes down by 1`, `It does not change`], a: 1, e: `A proton and the captured electron become a neutron and a neutrino.` },
        { q: `A long-lived parent has a short-lived daughter. After a long enough time, the daughter's activity…`, o: [`equals the parent's`, `becomes much larger`, `drops to zero`], a: 0, e: `Every decay of the parent is followed by one of the daughter: this is secular equilibrium.` }
      ]
    },

    da: {
      ui: { sub: `Animeret kursus · cirka 30 min`, few: `Få kerner`, many: `Mange kerner`, one: `Én spalte`, two: `To spalter`, shortD: `Kortlivet datter`, longD: `Langlivet datter` },
      parts: [`Kernen`, `Henfald`, `Kvantemekanik`, `Måling og anvendelse`],
      cv: {
        axA: `A (antal nukleoner)`, axB: `bindingsenergi pr. nukleon (MeV)`, fus: `fusion →`, fis: `← fission`, most: `stærkest bundet`,
        s1: `1. en K-elektron indfanges`, s2: `2. en neutrino slipper væk`, s3: `3. hullet fyldes: røntgen`,
        par: `moder`, dau: `datter`, stb: `stabil`, eqA: `moderens aktivitet`, eqB: `datterens aktivitet`, tB: `tid (datterens halveringstider)`, tA: `tid (moderens halveringstider)`,
        eqOK: `Ligevægt: samme aktivitet`, eqGrow: `Datterens aktivitet stiger…`, noEq: `Ingen ligevægt: datteren hober sig op`, ratio: `datter / moder`,
        slit2: `to spalter`, slit1: `én spalte`, screen: `skærm`, npart: `partikler`,
        spec: `spektrum: skarpe linjer`, eph: `fotonens energi`,
        pos: `position x`, mom: `impuls p`, narrow: `smal bølgepakke`, wide: `bred bølgepakke`,
        axE: `α-partiklens energi (MeV)`, axT: `halveringstid`, tu: [`1 µs`, `1 ms`, `1 s`, `1 døgn`, `1 år`, `10⁶ år`, `10⁹ år`], gam: `Gamows formel (tilpasset)`,
        neu: `neutron`, pro: `proton`, charge: `ladning`,
        det: `detektor (germanium)`, photo: `fotoelektrisk effekt`, compton: `Comptonspredning`, thru: `passerer uden vekselvirkning`,
        peak: `662 keV-top`, edge: `Comptonkant`, cont: `Comptonkontinuum`, axEk: `afsat energi (keV)`, logc: `tællinger (log-skala)`,
        fiss: `fissioner`, gen: `generation`, free: `frie neutroner`, dies: `Neutronerne slipper væk: reaktionen dør ud`, grows: `Kædereaktion`
      },
      ch: {
        binding: {
          title: `Masse, energi og binding`,
          lead: `En kerne vejer mindre end sine protoner og neutroner hver for sig. Den manglende masse er blevet til bindingsenergi: E = mc².`,
          cap: `Målt bindingsenergi pr. nukleon for udvalgte kerner. Jo højere punktet ligger, jo stærkere er kernen bundet.`,
          points: [
            `Eksempel: 2 protoner + 2 neutroner vejer 4,0319 u, men en helium-4-kerne kun 4,0015 u. Forskellen, 0,0304 u, svarer til 28,3 MeV bindingsenergi.`,
            `Dividerer man med antallet af nukleoner, får man kurven: den stiger hurtigt, topper omkring jern og nikkel (8,8 MeV pr. nukleon) og falder så langsomt.`,
            `Enhver omdannelse, der flytter kerner op ad kurven, frigør energi: <b>fusion</b> af lette kerner, <b>fission</b> af tunge kerner og radioaktive henfald.`,
            `Energien i et henfald er simpelthen den masse, der forsvinder, ganget med c². Den måles i MeV, en million gange mere end de eV, der indgår i kemiske reaktioner.`
          ],
          fact: `Solen fusionerer omkring 600 millioner ton brint hvert sekund og mister 4 millioner ton masse som lys. Dens protoner er for langsomme til at overvinde den elektriske frastødning: de fusionerer kun takket være tunneleffekten.`
        },
        capture: {
          title: `Elektronindfangning`,
          lead: `En kerne med for mange protoner har en anden mulighed: at sluge en af de inderste elektroner i sit eget atom. En proton bliver så til en neutron.`,
          cap: `Jern-55 indfanger en K-elektron og bliver til mangan-55. Kun de to inderste elektronskaller er tegnet.`,
          points: [
            `p + e⁻ → n + ν. Samme resultat som β⁺: A uændret, Z − 1. Eksempel: {55,26,Fe} + e⁻ → {55,25,Mn} + ν.`,
            `Intet ladet forlader kernen: kun en neutrino, altid med samme energi.`,
            `Den indfangede elektron efterlader et hul i den inderste skal. En ydre elektron falder ned i hullet, og atomet udsender en <b>røntgenfoton</b> (her 5,9 keV) eller skyder en anden elektron ud (en Auger-elektron). Sådan påviser man henfaldet.`,
            `Indfangning er den eneste mulighed, når den tilgængelige energi er under 1,022 MeV (to gange elektronens masse, energitærsklen for β⁺-henfald).`
          ],
          fact: `Kalium-40 henfalder ved elektronindfangning til argon-40 i omkring 11 % af tilfældene. Næsten al argon i luften, knap 1 % af atmosfæren, er dannet på den måde. Det er også grundlaget for kalium-argon-datering af bjergarter.`
        },
        equil: {
          title: `Moder og datter: ligevægt`,
          lead: `Når datterkernen også er radioaktiv, bliver dens atomer dannet og ødelagt på samme tid. Hvad der sker, afhænger af, hvem af de to der lever længst.`,
          cap: `1.000 atomer: moder (blå), datter (gul), stabil (grå). Kurver: aktiviteter beregnet med henfaldsloven.`,
          points: [
            `Datteratomer dannes i takt med moderens aktivitet og forsvinder i takt med deres egen aktivitet.`,
            `Hvis moderen lever meget længere, stiger datterens aktivitet, indtil den er <b>lig med</b> moderens: hvert henfald af moderen følges af et henfald af datteren. Det er <b>sekulær ligevægt</b>, som nås efter cirka 7 af datterens halveringstider.`,
            `Ved ligevægt er der meget få datteratomer, men de henfalder hurtigt: samme aktivitet.`,
            `Hvis datteren lever længere end moderen, opstår der ingen ligevægt: datteren hober sig op og henfalder derefter i sit eget tempo.`,
            `I en gammel uranmalm har alle led i kæden samme aktivitet som uran-238.`
          ],
          fact: `Den berømte γ-linje på 662 keV »fra cæsium-137« udsendes i virkeligheden af datteren barium-137m (halveringstid 2,55 minutter). De to er i ligevægt efter cirka tyve minutter, så ingen lægger mærke til det.`
        },
        waves: {
          title: `Partikler er også bølger`,
          lead: `Send partikler én ad gangen gennem to spalter. Hver partikel lander i ét punkt, men tilsammen tegner de mønsteret fra en bølge.`,
          cap: `Simuleret dobbeltspalteforsøg. Hver prik er én partikel, der er registreret på skærmen; søjlerne tæller ankomsterne.`,
          points: [
            `Hver partikel ankommer i ét bestemt punkt: den er en partikel. Men prikkerne samler sig i striber, sådan som bølger gennem begge spalter ville gøre: den er også en bølge.`,
            `Louis de Broglie (1924): en partikel med impulsen p har bølgelængden λ = h / p.`,
            `Bølgen giver kun <b>sandsynligheder</b>: hvor dens intensitet |ψ|² er stor, lander partiklen sandsynligvis; hvor den er nul, lander den aldrig. Ingen kan forudsige, hvor den næste lander.`,
            `Det er den samme tilfældighed som ved radioaktivt henfald: kvantefysikken forudsiger statistikken, ikke den enkelte hændelse.`,
            `Det er set med elektroner, neutroner, atomer og endda molekyler med 2.000 atomer.`
          ],
          fact: `Schrödingers berømte kat (1935) begynder med et radioaktivt atom. Kvanteteorien beskriver atomet som både henfaldet og intakt, så længe ingen kigger. Schrödinger satte en kat i kassen for at vise, hvor mærkeligt det lyder for hverdagens ting.`
        },
        levels: {
          title: `Energi kommer i trin`,
          lead: `En bølge, der er spærret inde, kan kun svinge på bestemte måder, ligesom en guitarstreng. For en indespærret partikel betyder det, at kun bestemte energier er tilladt.`,
          cap: `En partikel i en kasse, den enkleste kvantemodel. Hvert niveau har sin stående bølge. Hvert spring nedad udsender en foton med præcis energiforskellen.`,
          points: [
            `Der kan kun være et helt antal halve bølger i kassen: n = 1, 2, 3… Energierne er E₁, 4 E₁, 9 E₁… Intet derimellem er tilladt.`,
            `Jo mindre kassen er, jo højere er trinene: nogle få eV for elektronerne i et atom, omkring en million eV for nukleonerne i en kerne, der er 100.000 gange mindre.`,
            `Når systemet falder fra ét niveau til et andet, udsender det en foton med præcis forskellen. Derfor er γ-linjer så skarpe.`,
            `Eksempel: efter β⁻-henfaldet af kobolt-60 går nikkel-60 to trin ned og udsender to γ-fotoner, 1.173 og 1.332 keV, lige efter hinanden.`,
            `Protoner og neutroner fylder deres niveauer i skaller, ligesom elektronerne i et atom. Kerner med fyldte skaller (2, 8, 20, 28, 50, 82 eller 126 protoner eller neutroner, de <b>magiske tal</b>) er særligt stabile.`
          ],
          fact: `Bly-208 er dobbelt magisk: 82 protoner og 126 neutroner. Derfor er den den tungeste stabile kerne og endepunktet for thoriumkæden.`
        },
        uncert: {
          title: `Heisenbergs usikkerhedsrelation`,
          lead: `En bølge kan ikke både være meget kort i rummet og have én bestemt bølgelængde. En partikel kan derfor ikke have både en præcis position og en præcis impuls på samme tid.`,
          cap: `To frie bølgepakker (eksakt løsning af Schrödingerligningen). Den, der er klemt sammen i position, indeholder mange forskellige impulser og breder sig hurtigt ud.`,
          points: [
            `Δx · Δp ≥ ħ / 2: jo bedre positionen er bestemt, jo mere spredt er impulsen, og omvendt.`,
            `Det er ikke en fejl ved vores instrumenter. Det er en egenskab ved bølger.`,
            `Spær en proton eller neutron inde i en kerne (Δx ≈ 10⁻¹⁵ m): dens impuls kan ikke være nul, og dens bevægelsesenergi er flere MeV. Spær en elektron inde i et atom (10⁻¹⁰ m): nogle få eV. Derfor er kerneenergier en million gange større end kemiske energier.`,
            `En lignende relation forbinder energi og tid: en tilstand, der kun lever i tiden τ, har en energi, der er uskarp med cirka ħ / τ.`
          ],
          fact: `Den exciterede tilstand i jern-57 ved 14,4 keV lever omkring 140 nanosekunder, så dens energi er bestemt med en nøjagtighed på 5 milliardtedele eV. Med denne γ-stråling målte fysikere i 1960, at lys mister energi, når det stiger 22 meter op mod tyngdekraften, sådan som Einstein havde forudsagt.`
        },
        gn: {
          title: `Tunneleffekten sat på prøve`,
          lead: `Hvis α-henfald er en tunneleffekt, må lidt mere energi forkorte halveringstiden enormt. Målingerne bekræfter det.`,
          cap: `Målt α-energi og halveringstid for 14 kerner fra uran- og thoriumkæderne. Stiplet: Gamows tunnelformel, tilpasset disse punkter.`,
          points: [
            `Hvert punkt er en virkelig kerne. Den lodrette skala er logaritmisk: den går fra et mikrosekund til ti milliarder år.`,
            `Fra thorium-232 (4,0 MeV, 14 milliarder år) til polonium-212 (8,8 MeV, 0,3 mikrosekunder): 2,2 gange mere energi, en halveringstid, der er 10²⁴ gange kortere.`,
            `Geiger og Nuttall opdagede denne regel i 1911 uden at kunne forklare den. I 1928 udledte George Gamow den af tunneleffekten: jo mere energi α-partiklen har, jo tyndere og lavere er den barriere, den skal igennem.`,
            `Det var en af kvantemekanikkens første store sejre i kernefysikken.`
          ],
          fact: `Tunneleffekten arbejder omkring dig. En USB-nøgle gemmer hver bit ved at lade elektroner tunnelere gennem et isolerende lag. Scanning-tunnelmikroskopet bruger den til at se atomer ét for ét.`
        },
        weak: {
          title: `Betahenfald set indefra`,
          lead: `Protoner og neutroner består af tre kvarker. Ved β⁻-henfald skifter én kvark type. Kraften bag er den svage vekselvirkning.`,
          cap: `En neutron (kvarkerne u d d) bliver til en proton (u u d). Afstande og tider er ikke i rigtigt målestoksforhold: W-bosonen findes kun i under 10⁻²⁶ s.`,
          points: [
            `En neutron er u d d; en proton er u u d. En u-kvark har ladningen +⅔, en d-kvark ladningen −⅓.`,
            `En d-kvark bliver til en u-kvark ved at udsende en <b>W⁻-boson</b>, den svage vekselvirknings budbringer.`,
            `W⁻ henfalder næsten med det samme til en elektron og en antineutrino. Den elektriske ladning er bevaret i hvert trin.`,
            `W-bosonen er 86 gange tungere end en proton: henfaldet har ikke energi til at skabe den. Kvantemekanikken tillader kun dette »lån« af energi i ekstremt kort tid (energi-tid-usikkerhed). Derfor er vekselvirkningen svag og rækker kun 10⁻¹⁸ m.`,
            `β⁺-henfald er spejlbilledet: u → d + W⁺, derefter W⁺ → e⁺ + ν.`
          ],
          fact: `En fri neutron uden for en kerne er radioaktiv: dens halveringstid er omkring 10 minutter. Inde i en stabil kerne kan den ikke henfalde, fordi den nye kerne ville være tungere. W-bosonen blev observeret på CERN i 1983.`
        },
        gspec: {
          title: `At læse et gammaspektrum`,
          lead: `En γ-foton er usynlig, indtil den har afgivet sin energi til en elektron i detektoren. Hvor meget den afgiver, afhænger af typen af sammenstød.`,
          cap: `Forenklet simulering af γ-fotoner på 662 keV i en germaniumdetektor. Nederst: spektrum over den afsatte energi på logaritmisk skala.`,
          points: [
            `<b>Fotoelektrisk effekt</b>: fotonen absorberes og giver hele sin energi til en elektron.`,
            `<b>Comptonspredning</b>: fotonen støder mod en elektron, afgiver en del af sin energi og fortsætter i en anden retning med resten.`,
            `Hvis alt ender med at blive absorberet, havner tællingen i <b>fuldenergitoppen</b> ved 662 keV. Hvis den spredte foton slipper ud, havner den i <b>Comptonkontinuet</b>, som stopper ved Comptonkanten (477 keV).`,
            `Over 1,022 MeV dukker en tredje proces op: fotonen kan omdannes til et elektron-positron-par.`,
            `Toppenes placering fortæller, hvilke kerner der er til stede; deres areal fortæller, hvor meget der er.`
          ],
          fact: `En germaniumdetektor, kølet til omkring −190 °C, kan adskille γ-linjer, hvis energier kun afviger 0,2 % fra hinanden. En enkelt måling kan identificere snesevis af forskellige radioaktive kerner i en prøve.`
        },
        fission: {
          title: `Fission og kædereaktion`,
          lead: `En meget tung kerne kan gå i to stykker. Det frigør meget energi og nogle få neutroner, som igen kan spalte andre kerner.`,
          cap: `Skematisk kædereaktion. Hver fission (glimt) frigør 2 eller 3 neutroner. Med få kerner slipper de fleste neutroner væk; med mange vokser antallet af fissioner.`,
          points: [
            `Eksempel: n + {235U} → {141Ba} + {92Kr} + 3 n. Der frigøres omkring 200 MeV, 40 gange mere end ved et α-henfald.`,
            `De to fragmenter har for mange neutroner: de er β⁻-radioaktive. De udgør det vigtigste radioaktive affald fra kernereaktorer.`,
            `Hvis præcis én neutron fra hver fission i gennemsnit udløser en ny fission, er reaktionen stabil: det er en reaktor. Kontrolstave absorberer de overskydende neutroner.`,
            `Fission sker også helt af sig selv, uden en neutron: <b>spontan fission</b> er en form for radioaktivitet og endnu en gang en tunneleffekt. Den er meget sjælden i uran.`,
            `Fission blev opdaget i 1938 (Hahn, Strassmann) og forklaret af Lise Meitner og Otto Frisch, som bragte nyheden til Niels Bohr i København.`
          ],
          fact: `Naturen byggede en reaktor før os. I Oklo i Gabon holdt en vandmættet uranforekomst for omkring 2 milliarder år siden en kædereaktion i gang med mellemrum i hundredtusindvis af år.`
        }
      },
      quizLead: `Ti spørgsmål. Tag dig god tid.`,
      quiz: [
        { q: `I dobbeltspalteforsøget sendes partiklerne én ad gangen. Hvad ser man på skærmen?`, o: [`To bånd, ét bag hver spalte`, `Striber, der bygges op prik for prik`, `En jævn tåge`], a: 1, e: `Hver partikel lander i ét punkt, men sandsynligheden for, hvor den lander, følger bølgemønsteret.` },
        { q: `Hvilke kerner er stærkest bundet?`, o: [`De letteste, som brint`, `Dem omkring jern og nikkel`, `De tungeste, som uran`], a: 1, e: `Derfor frigør både fusion af lette kerner og spaltning af tunge kerner energi.` },
        { q: `Hvad sker der med atomnummeret Z ved elektronindfangning?`, o: [`Det stiger med 1`, `Det falder med 1`, `Det ændres ikke`], a: 1, e: `En proton og den indfangede elektron bliver til en neutron og en neutrino.` },
        { q: `En langlivet moder har en kortlivet datter. Efter tilstrækkelig lang tid er datterens aktivitet…`, o: [`lig med moderens`, `meget større`, `faldet til nul`], a: 0, e: `Hvert henfald af moderen følges af et henfald af datteren: det er sekulær ligevægt.` }
      ]
    }
  };

  // Third batch: "it is strange, and it works" (two chapters and two quiz questions)
  const add2 = {
    fr: {
      ui: { noLook: `Sans détecteur`, look: `Observer les fentes` },
      cv: {
        intu: `ce que prévoit l'intuition`, intuSub: `de petites billes`, real: `ce que donne l'expérience`, realSub: `des électrons`,
        str0: `Même expérience, résultats différents`, str1: `On observe les fentes : les franges disparaissent`,
        gTitle: `L'aimant de l'électron (g/2)`, calc: `calcul`, meas: `mesure`, same: `chiffres identiques`,
        tl: [`atome de Bohr`, `radioactivité α`, `transistor`, `laser`, `intrication`, `kg défini par h`], zero: `Un siècle de tests : aucune expérience ne l'a contredite`
      },
      ch: {
        strange: {
          title: `Étrange, mais vrai`,
          lead: `La mécanique quantique contredit le bon sens. C'est normal : notre intuition s'est construite avec des billes et des vagues à notre échelle, pas avec des atomes.`,
          cap: `À gauche : ce qu'on attendrait si les électrons étaient de petites billes. À droite : ce que donne l'expérience. Allume le détecteur aux fentes et les franges disparaissent.`,
          points: [
            `<b>Choc n° 1.</b> Un électron seul se comporte comme s'il passait par les deux fentes à la fois. De petites billes feraient simplement deux tas.`,
            `<b>Choc n° 2.</b> Rien ne décide où chaque électron arrive, ni quand un noyau se désintègre. Seules les probabilités sont fixées. Les expériences ont écarté les causes cachées simples que les physiciens espéraient trouver.`,
            `<b>Choc n° 3.</b> Si l'on mesure par quelle fente passe chaque électron, les franges disparaissent. Observer n'est pas neutre : une mesure change ce qui se passe.`,
            `Tu n'arrives pas à te le représenter, et les physiciens non plus. Richard Feynman, prix Nobel : « Je crois pouvoir dire que personne ne comprend la mécanique quantique. »`,
            `Ce qu'on sait faire, c'est calculer. La théorie dit exactement ce qui sera mesuré, et c'est cela « comprendre » ici. Un atome n'est ni une petite bille ni une petite vague : c'est un objet quantique, et les équations le décrivent correctement.`
          ],
          fact: `Niels Bohr, qui a bâti une grande partie de la théorie à Copenhague, aurait dit que celui qui n'est pas choqué par la théorie quantique ne l'a pas comprise. Être troublé est le signe que tu suis.`
        },
        proof: {
          title: `C'est vérifié, et ça marche`,
          lead: `Personne ne te demande de trouver la mécanique quantique naturelle. La science demande une seule chose : ses prédictions sont-elles en accord avec l'expérience ? Depuis cent ans, la réponse est oui, à chaque fois.`,
          cap: `En haut : le magnétisme de l'électron, calculé puis mesuré. En bas : quelques tests et inventions qui reposent sur la mécanique quantique.`,
          points: [
            `La force du petit aimant que porte l'électron a été calculée et mesurée : les deux nombres sont identiques sur 12 chiffres. C'est comme prévoir la distance Paris – New York à moins de l'épaisseur d'un cheveu près.`,
            `Einstein lui-même n'aimait pas ce rôle du hasard et pensait qu'il manquait quelque chose. Des expériences sur des paires de particules intriquées ont tranché en faveur de la mécanique quantique (prix Nobel 2022).`,
            `Tout ce cours en découle : les demi-vies, les raies γ très fines, la particule α qui traverse sa barrière.`,
            `Chaque téléphone contient des milliards de transistors conçus grâce à la mécanique quantique. Les lasers, les LED, les panneaux solaires et les horloges atomiques du GPS en dépendent aussi.`,
            `Les atomes suivent ces règles, qu'elles nous plaisent ou non. Tu n'as pas besoin de les trouver évidentes. Accepte-les comme tu acceptes que la Terre est ronde et qu'elle tourne : parce que les preuves le montrent. L'habitude vient avec la pratique.`
          ],
          fact: `Depuis 2019, le kilogramme lui-même est défini à partir de la constante de Planck h, le nombre qui est au cœur de la mécanique quantique. Et la seconde est définie depuis 1967 par un saut quantique de l'atome de césium : 9 192 631 770 oscillations.`
        }
      },
      quizLead: `Douze questions. Prends ton temps.`,
      quiz: [
        { q: `Que deviennent les franges si un détecteur indique par quelle fente passe chaque électron ?`, o: [`Elles deviennent plus nettes`, `Elles disparaissent`, `Rien ne change`], a: 1, e: `Une mesure change ce qui se passe : dès que le chemin est connu, l'interférence disparaît.` },
        { q: `Pourquoi les physiciens font-ils confiance à la mécanique quantique, alors qu'elle est difficile à imaginer ?`, o: [`Parce qu'elle est facile à se représenter`, `Parce que ses prédictions sont en accord avec toutes les expériences`, `Parce qu'Einstein l'aimait bien`], a: 1, e: `L'accord avec l'expérience est le seul juge, ici sur 12 chiffres. La trouver étrange est normal.` }
      ]
    },
    en: {
      ui: { noLook: `No detector`, look: `Watch the slits` },
      cv: {
        intu: `what intuition expects`, intuSub: `tiny balls`, real: `what the experiment gives`, realSub: `electrons`,
        str0: `Same experiment, different result`, str1: `We watch the slits: the fringes disappear`,
        gTitle: `The electron's magnet (g/2)`, calc: `calculated`, meas: `measured`, same: `identical digits`,
        tl: [`Bohr's atom`, `α decay`, `transistor`, `laser`, `entanglement`, `kg defined by h`], zero: `A century of tests: no experiment has contradicted it`
      },
      ch: {
        strange: {
          title: `Strange, but true`,
          lead: `Quantum mechanics contradicts common sense. That is normal: our intuition was built with balls and water waves at our own scale, not with atoms.`,
          cap: `Left: what we would expect if electrons were tiny balls. Right: what the experiment gives. Switch on the detector at the slits and the fringes disappear.`,
          points: [
            `<b>Shock 1.</b> A single electron behaves as if it went through both slits at once. Tiny balls would simply make two piles.`,
            `<b>Shock 2.</b> Nothing decides where each electron lands, or when a nucleus decays. Only the probabilities are fixed. Experiments have ruled out the simple hidden causes that physicists hoped to find.`,
            `<b>Shock 3.</b> If you measure which slit each electron goes through, the fringes disappear. Observing is not neutral: a measurement changes what happens.`,
            `You cannot picture this, and neither can physicists. Richard Feynman, Nobel laureate: "I think I can safely say that nobody understands quantum mechanics."`,
            `What we can do is calculate. The theory says exactly what will be measured, and that is what "understanding" means here. An atom is neither a small ball nor a small wave: it is a quantum object, and the equations describe it correctly.`
          ],
          fact: `Niels Bohr, who built much of the theory in Copenhagen, is reported to have said that anyone who is not shocked by quantum theory has not understood it. Being confused is a sign that you are following.`
        },
        proof: {
          title: `It has been tested, and it works`,
          lead: `Nobody asks you to find quantum mechanics natural. Science asks one thing only: do its predictions agree with experiment? For a hundred years the answer has been yes, every time.`,
          cap: `Top: the magnetism of the electron, calculated then measured. Bottom: a few of the tests and inventions that rest on quantum mechanics.`,
          points: [
            `The strength of the tiny magnet carried by the electron has been calculated and measured: the two numbers are identical over 12 digits. That is like predicting the distance from London to New York to within less than the width of a hair.`,
            `Einstein himself disliked this role of chance and thought something was missing. Experiments on pairs of entangled particles settled the question in favour of quantum mechanics (Nobel Prize 2022).`,
            `Everything in this course follows from it: the half-lives, the very sharp γ lines, the α particle crossing its barrier.`,
            `Every phone contains billions of transistors designed with quantum mechanics. Lasers, LEDs, solar panels and the atomic clocks behind GPS depend on it too.`,
            `Atoms follow these rules whether we like them or not. You do not need to find them obvious. Accept them the way you accept that the Earth is round and moving: because the evidence shows it. Familiarity comes with practice.`
          ],
          fact: `Since 2019 the kilogram itself has been defined from Planck's constant h, the number at the heart of quantum mechanics. And since 1967 the second has been defined by a quantum jump in the caesium atom: 9,192,631,770 oscillations.`
        }
      },
      quizLead: `Twelve questions. Take your time.`,
      quiz: [
        { q: `What happens to the fringes if a detector shows which slit each electron goes through?`, o: [`They get sharper`, `They disappear`, `Nothing changes`], a: 1, e: `A measurement changes what happens: once the path is known, the interference is gone.` },
        { q: `Why do physicists trust quantum mechanics, although it is hard to picture?`, o: [`Because it is easy to imagine`, `Because its predictions agree with every experiment`, `Because Einstein liked it`], a: 1, e: `Agreement with experiment is the only judge, here over 12 digits. Finding it strange is normal.` }
      ]
    },
    da: {
      ui: { noLook: `Uden detektor`, look: `Observér spalterne` },
      cv: {
        intu: `hvad intuitionen venter`, intuSub: `små kugler`, real: `hvad forsøget giver`, realSub: `elektroner`,
        str0: `Samme forsøg, forskelligt resultat`, str1: `Vi observerer spalterne: striberne forsvinder`,
        gTitle: `Elektronens magnet (g/2)`, calc: `beregnet`, meas: `målt`, same: `ens cifre`,
        tl: [`Bohrs atom`, `α-henfald`, `transistor`, `laser`, `sammenfiltring`, `kg defineret ved h`], zero: `100 års test: intet forsøg har modsagt den`
      },
      ch: {
        strange: {
          title: `Mærkeligt, men sandt`,
          lead: `Kvantemekanikken strider mod sund fornuft. Det er helt normalt: vores intuition er bygget op med bolde og bølger i vores egen størrelse, ikke med atomer.`,
          cap: `Til venstre: hvad man ville vente, hvis elektroner var små kugler. Til højre: hvad forsøget giver. Tænd detektoren ved spalterne, og striberne forsvinder.`,
          points: [
            `<b>Chok nr. 1.</b> En enkelt elektron opfører sig, som om den gik gennem begge spalter på én gang. Små kugler ville bare lave to bunker.`,
            `<b>Chok nr. 2.</b> Intet afgør, hvor hver elektron lander, eller hvornår en kerne henfalder. Kun sandsynlighederne ligger fast. Forsøg har udelukket de enkle skjulte årsager, som fysikerne håbede at finde.`,
            `<b>Chok nr. 3.</b> Hvis man måler, hvilken spalte hver elektron går igennem, forsvinder striberne. At observere er ikke neutralt: en måling ændrer det, der sker.`,
            `Du kan ikke forestille dig det, og det kan fysikerne heller ikke. Richard Feynman, nobelpristager: »Jeg tror roligt, jeg kan sige, at ingen forstår kvantemekanik.«`,
            `Det, vi kan, er at regne. Teorien fortæller præcis, hvad man vil måle, og det er det, »at forstå« betyder her. Et atom er hverken en lille kugle eller en lille bølge: det er et kvanteobjekt, og ligningerne beskriver det korrekt.`
          ],
          fact: `Niels Bohr, som byggede en stor del af teorien op i København, skal have sagt, at den, der ikke bliver chokeret over kvanteteorien, ikke har forstået den. At være forvirret er et tegn på, at du følger med.`
        },
        proof: {
          title: `Det er afprøvet, og det virker`,
          lead: `Ingen beder dig om at synes, at kvantemekanikken er naturlig. Videnskaben spørger kun om én ting: stemmer forudsigelserne med forsøgene? I hundrede år har svaret været ja, hver gang.`,
          cap: `Øverst: elektronens magnetisme, beregnet og målt. Nederst: nogle af de test og opfindelser, der bygger på kvantemekanikken.`,
          points: [
            `Styrken af den lille magnet, som elektronen bærer, er både beregnet og målt: de to tal er ens på 12 cifre. Det svarer til at forudsige afstanden København – New York med en nøjagtighed bedre end et hårs bredde.`,
            `Einstein brød sig selv ikke om tilfældighedens rolle og mente, at der manglede noget. Forsøg med par af sammenfiltrede partikler afgjorde sagen til fordel for kvantemekanikken (Nobelprisen 2022).`,
            `Alt i dette kursus følger af den: halveringstiderne, de skarpe γ-linjer og α-partiklen, der går gennem sin barriere.`,
            `Hver telefon indeholder milliarder af transistorer, der er designet ved hjælp af kvantemekanik. Lasere, lysdioder, solceller og atomurene bag GPS afhænger også af den.`,
            `Atomerne følger disse regler, uanset om vi kan lide dem eller ej. Du behøver ikke synes, at de er indlysende. Acceptér dem, ligesom du accepterer, at Jorden er rund og bevæger sig: fordi beviserne viser det. Fortroligheden kommer med øvelsen.`
          ],
          fact: `Siden 2019 har selve kilogrammet været defineret ud fra Plancks konstant h, det tal, der er kernen i kvantemekanikken. Og sekundet har siden 1967 været defineret ved et kvantespring i cæsiumatomet: 9.192.631.770 svingninger.`
        }
      },
      quizLead: `Tolv spørgsmål. Tag dig god tid.`,
      quiz: [
        { q: `Hvad sker der med striberne, hvis en detektor viser, hvilken spalte hver elektron går igennem?`, o: [`De bliver skarpere`, `De forsvinder`, `Der sker ingenting`], a: 1, e: `En måling ændrer det, der sker: når vejen er kendt, er interferensen væk.` },
        { q: `Hvorfor stoler fysikerne på kvantemekanikken, selv om den er svær at forestille sig?`, o: [`Fordi den er let at forestille sig`, `Fordi dens forudsigelser stemmer med alle forsøg`, `Fordi Einstein kunne lide den`], a: 1, e: `Overensstemmelse med forsøgene er det, der tæller, her på 12 cifre. Det er normalt at synes, den er mærkelig.` }
      ]
    }
  };

  // Fourth batch: why nuclei are stable or not (3 chapters), detectors and identification (10 chapters)
  const add3 = {
    fr: {
      ui: { sub: `Cours animé · environ 50 min`, toc: `Aller au chapitre`, sizeA: `Taille du noyau (A)`, tooN: `Trop de neutrons`, tooP: `Trop de protons`, heavy: `Noyau lourd`, oddA: `A impair`, evenA: `A pair`,
            mGas: `Gaz`, mScin: `Scintillateur`, mSemi: `Semi-conducteur`, dNaI: `Scintillateur`, dGe: `Germanium`, vac: `Sous vide`, air: `Dans l'air`, cold: `Refroidi`, warm: `Non refroidi`, h3: `Tritium`, c14: `Carbone 14` },
      parts: [`Le noyau et sa stabilité`, `Les désintégrations`, `La mécanique quantique`, `Les détecteurs`, `Identifier les noyaux`, `Énergie et usages`],
      cv: {
        perNuc: `énergie par nucléon (MeV)`, fStrong: `attraction (interaction forte)`, fElec: `répulsion électrique`, fAsym: `excès de neutrons`, fNet: `liaison nette`, fPairs: `paires de protons qui se repoussent`, fRange: `portée de l'interaction forte`,
        pBm: `Un neutron devient proton et descend : β⁻`, pBp: `Un proton devient neutron et descend : β⁺`, pOK: `Même hauteur des deux côtés : stable`, pCoul: `répulsion électrique`,
        vMass: `masse (MeV au-dessus du plus léger)`, vOO: `impair-impair`, vEE: `pair-pair`,
        dGas: `gaz`, dScin: `cristal scintillant NaI(Tl)`, dSemi: `cristal de germanium`, dPmt: `photomultiplicateur`, dPairs: `paires électron-ion`, dPhot: `photons de lumière`, dEh: `paires électron-trou`, dPer: `par MeV déposé`, dSignal: `signal électrique`, dHist: `hauteur des impulsions`,
        idNaI: `Scintillateur NaI(Tl)`, idGe: `Détecteur au germanium`, axEg: `énergie (keV)`, aVac: `chambre sous vide`, aAir: `chambre pleine d'air (1 cm)`, aDet: `détecteur`, aSmear: `pics étalés et décalés`, axEa: `énergie mesurée (MeV)`,
        hCounts: `coups par 20 s`, hTime: `temps (min)`, hCand: `candidats`,
        gGas: `gaz en circulation (argon + méthane)`, gWire: `fil d'anode, haute tension`, gWin: `fenêtre très mince`, gSample: `échantillon`,
        nCrys: `cristal NaI(Tl)`, nCath: `photocathode`, nDyn: `dynodes`, nAnode: `anode`,
        hCrys: `germanium ultra-pur`, hWarm: `sans froid : bruit thermique`, hLN: `azote liquide, −196 °C`, hSpec: `spectre`,
        lVial: `flacon : échantillon + liquide scintillant`, lCoin: `coïncidence`, lYes: `compté`, lNo: `rejeté (bruit)`, lAxis: `énergie (keV, échelle log)`,
        oMist: `échantillon en brouillard`, oPlasma: `plasma d'argon ≈ 7 000 °C`, oGrat: `réseau`, oWl: `longueur d'onde (nm)`,
        mPlasma: `plasma d'argon`, mVac: `sous vide`, mCones: `cônes`, mQuad: `quadripôle : filtre de masse`, mDetI: `détecteur`, mSel: `masse choisie`, mSpec: `uranium naturel : coups (échelle log)`, mAxis: `masse (u)`
      },
      ch: {
        forces: {
          title: `Un bras de fer dans le noyau`,
          lead: `Un noyau ne tient que si l'attraction entre ses nucléons l'emporte sur la répulsion électrique entre ses protons. Or ces deux forces ne grandissent pas de la même façon.`,
          cap: `Bilan d'énergie par nucléon dans le modèle de la goutte liquide, des noyaux légers aux noyaux lourds. Déplace le curseur pour changer la taille du noyau.`,
          points: [
            `L'<b>interaction forte</b> est environ 100 fois plus intense que la force électrique, mais elle n'agit qu'entre nucléons qui se touchent. Chaque nucléon n'est retenu que par ses quelques voisins, quelle que soit la taille du noyau.`,
            `Les nucléons de la surface ont moins de voisins et sont moins bien liés. Les petits noyaux sont presque tout en surface : voilà pourquoi les noyaux très légers sont peu liés.`,
            `La <b>répulsion électrique</b> est plus faible mais de longue portée : chaque proton repousse tous les autres. Avec Z protons, cela fait Z(Z−1)/2 paires : 28 dans l'oxygène, 4 186 dans l'uranium.`,
            `Quand le noyau grossit, l'attraction par nucléon plafonne alors que la répulsion par nucléon continue d'augmenter. Au-delà du plomb (Z = 82), la répulsion finit toujours par gagner : tous les noyaux plus lourds sont radioactifs.`,
            `Les neutrons aident : ils ajoutent de l'attraction sans ajouter de répulsion. Mais trop de neutrons coûte aussi de l'énergie, comme le montrent les chapitres suivants.`
          ],
          fact: `Les neutrons servent de colle. Deux protons seuls ne peuvent pas former un noyau : l'hélium 2 n'existe pas. Ajoute un neutron et tu obtiens l'hélium 3, qui est stable.`
        },
        pauli: {
          title: `Pourquoi pas seulement des neutrons ?`,
          lead: `Si les neutrons apportent de l'attraction sans répulsion, pourquoi ne pas construire des noyaux uniquement avec des neutrons ? À cause d'une règle quantique : deux particules identiques ne peuvent pas occuper le même état.`,
          cap: `Modèle simplifié : niveaux d'énergie des protons (à gauche) et des neutrons (à droite), deux par niveau. Un nucléon change de nature quand il peut descendre sur un niveau libre plus bas.`,
          points: [
            `<b>Principe d'exclusion de Pauli</b> : chaque niveau d'énergie du noyau accepte au plus deux protons et deux neutrons. Protons et neutrons remplissent deux échelles séparées, en partant du bas.`,
            `Avec trop de neutrons, les derniers sont perchés haut sur leur échelle alors que des niveaux de protons plus bas sont encore libres. Un neutron se change en proton et descend : de l'énergie est libérée. C'est la <b>désintégration β⁻</b>.`,
            `Avec trop de protons, c'est l'inverse : un proton se change en neutron. C'est la <b>désintégration β⁺</b> ou la capture électronique.`,
            `Le noyau est stable vis-à-vis de β quand les deux échelles sont remplies à la même hauteur. Pour les noyaux légers, cela donne N ≈ Z.`,
            `Dans les noyaux lourds, la répulsion électrique soulève toute l'échelle des protons. Pour arriver à la même hauteur, il faut alors plus de neutrons que de protons : le plomb 208 a 126 neutrons pour 82 protons.`
          ],
          fact: `Un noyau fait uniquement de neutrons ne tient pas… mais une étoile à neutrons, si : c'est la gravité, et non l'interaction forte, qui serre environ 10⁵⁷ neutrons dans une boule de 20 km de diamètre.`
        },
        valley: {
          title: `Descendre au fond de la vallée`,
          lead: `Le vrai juge, c'est l'énergie. Un noyau est radioactif dès qu'il existe une transformation qui mène à une masse totale plus faible. La masse perdue devient l'énergie du rayonnement.`,
          cap: `Masses des noyaux ayant le même nombre de nucléons, d'après le modèle de la goutte liquide. Chaque marche descendue est une désintégration β ; le noyau du fond est stable.`,
          points: [
            `Prends tous les noyaux de même A (les isobares). En fonction de Z, leurs masses dessinent une vallée. Une désintégration β change Z d'une unité sans changer A : le noyau avance d'un pas dans la vallée.`,
            `Un pas n'est possible que vers le bas. Les β⁻ descendent du côté riche en neutrons, les β⁺ et les captures électroniques du côté riche en protons. Le noyau le plus bas n'a nulle part où aller : il est stable.`,
            `<b>A impair</b> : une seule vallée, donc un seul noyau stable.`,
            `<b>A pair</b> : les nucléons aiment se mettre par paires. Les noyaux à Z pair et N pair sont plus liés que ceux à Z impair et N impair : il y a deux courbes. Plusieurs noyaux pair-pair peuvent être stables, et les impair-impair ne le sont presque jamais.`,
            `Un noyau impair-impair peut même se trouver plus haut que ses deux voisins : le cuivre 64 (ici) et le potassium 40 se désintègrent des deux côtés.`,
            `L'énergie dit si une désintégration est possible. Sa vitesse est une autre affaire : elle dépend de la force en jeu et de la barrière à franchir. C'est pourquoi les demi-vies sont si différentes.`
          ],
          fact: `Sur environ 250 noyaux stables, près de 150 ont un nombre pair de protons et de neutrons, et seulement quatre un nombre impair des deux : ²H, ⁶Li, ¹⁰B et ¹⁴N. Le technétium (Z = 43) et le prométhium (Z = 61) n'ont aucun isotope stable.`
        },
        detectors: {
          title: `Trois façons d'attraper une particule`,
          lead: `Tous les détecteurs utilisent la même astuce : le rayonnement ionise la matière du détecteur, et les charges libérées sont transformées en impulsion électrique. Plus il y a de charges par particule, plus la mesure de l'énergie est précise.`,
          cap: `Vue schématique. La hauteur des impulsions est proportionnelle à l'énergie déposée ; les largeurs des pics sont indicatives.`,
          points: [
            `<b>Gaz</b> (compteur Geiger, compteur proportionnel, chambre d'ionisation) : la particule arrache des électrons aux atomes du gaz, environ une paire pour 30 eV. Robuste et peu coûteux ; idéal pour compter et pour mesurer une dose.`,
            `<b>Scintillateur</b> (cristal d'iodure de sodium, plastique, liquide) : l'énergie déposée devient un éclair de lumière, qu'un photomultiplicateur convertit en impulsion électrique. Très sensible, mais l'énergie n'est connue qu'approximativement.`,
            `<b>Semi-conducteur</b> (germanium, silicium) : une paire électron-trou pour 3 eV seulement, dix fois plus de charges que dans un gaz. L'énergie est mesurée à mieux que 0,2 % : c'est l'outil pour identifier les noyaux.`,
            `Un détecteur doit être étalonné avec des sources d'énergie et d'activité connues. Sans étalonnage, une impulsion n'est qu'une impulsion.`,
            `Les chapitres suivants ouvrent chaque appareil l'un après l'autre.`
          ],
          fact: `Un photomultiplicateur transforme un seul électron en un million environ, en quelques milliardièmes de seconde. Il peut détecter un unique photon de lumière.`
        },
        gasbeta: {
          title: `Le compteur proportionnel à gaz`,
          lead: `Un fil fin sous haute tension dans un gaz : la plus ancienne façon de compter les particules reste l'outil de base pour mesurer les émetteurs α et β.`,
          cap: `Compteur proportionnel à circulation de gaz, vu en coupe. Petites impulsions : particules β. Grandes impulsions : particules α.`,
          points: [
            `L'échantillon est séché sur une petite coupelle et placé sous une fenêtre très mince. Le gaz de comptage, en général de l'argon avec 10 % de méthane, circule dans la chambre.`,
            `La particule ionise le gaz le long de son trajet. Les électrons dérivent vers le fil, où le champ électrique est si intense que chacun déclenche une <b>avalanche</b> de milliers d'autres.`,
            `L'impulsion reste proportionnelle au nombre d'électrons de départ. Une particule α, qui ionise très densément, donne une impulsion bien plus grande qu'une β : le compteur les distingue.`,
            `Il compte très bien mais ne mesure presque pas l'énergie : on sait combien il y a d'activité, pas de quel noyau il s'agit. La chimie faite avant doit isoler l'élément, par exemple le strontium pour le strontium 90.`,
            `Pour les échantillons très faibles, le détecteur est entouré de plomb et d'un second compteur qui écarte les rayons cosmiques.`
          ],
          fact: `Dans un compteur Geiger, la tension est encore plus élevée : l'avalanche envahit tout le fil et toutes les impulsions ont la même taille. C'est plus simple, mais on ne distingue plus α et β.`
        },
        nai: {
          title: `Le scintillateur NaI(Tl)`,
          lead: `Un cristal d'iodure de sodium transforme l'énergie d'un rayon γ en éclair de lumière. Un photomultiplicateur transforme l'éclair en impulsion électrique.`,
          cap: `Cristal d'iodure de sodium couplé à un photomultiplicateur. Ici le nombre d'électrons double à chaque étage ; en réalité il est multiplié par un million environ au total.`,
          points: [
            `Le rayon γ met en mouvement un électron du cristal. En ralentissant, cet électron excite le cristal, qui se désexcite en émettant de la lumière bleue : environ 38 000 photons par MeV.`,
            `Le <b>thallium</b> (Tl) ajouté en petite quantité est indispensable : c'est sur les atomes de thallium que la lumière est émise, à une couleur que le cristal ne réabsorbe pas.`,
            `La lumière atteint la <b>photocathode</b>, qui émet un électron pour environ quatre photons. Une série d'électrodes (les dynodes) multiplie ensuite ces électrons par un million environ.`,
            `La hauteur de l'impulsion est proportionnelle à l'énergie déposée : on peut tracer un spectre. Mais peu d'électrons quittent la photocathode, leur nombre fluctue donc beaucoup : les pics sont larges (environ 7 % à 662 keV).`,
            `Atouts : grand, bon marché, fonctionne à température ambiante, très efficace. C'est le détecteur des portiques de contrôle et des appareils de terrain. Défaut : il ne sépare pas les raies voisines.`
          ],
          fact: `L'iodure de sodium absorbe l'humidité de l'air et jaunit : le cristal est enfermé à vie dans un boîtier étanche en aluminium.`
        },
        hpge: {
          title: `Le détecteur au germanium (HPGe)`,
          lead: `Un bloc de germanium ultra-pur, maintenu très froid et sous haute tension : c'est le meilleur outil pour identifier les émetteurs γ.`,
          cap: `Détecteur au germanium schématique. Passe sur « Non refroidi » pour voir pourquoi il faut le garder à −196 °C : la chaleur seule libère des charges et noie le signal.`,
          points: [
            `Le cristal est une diode géante branchée à l'envers : plusieurs milliers de volts en chassent toutes les charges libres. Rien ne circule, jusqu'à ce qu'un rayon γ arrive.`,
            `Le γ cède son énergie à un électron, qui libère des <b>paires électron-trou</b> : une pour 3 eV, soit environ 220 000 pour un γ de 662 keV. La tension les collecte en une fraction de microseconde.`,
            `Avec autant de charges, les fluctuations relatives sont très faibles : l'énergie est connue à environ 1,5 keV près à 662 keV, trente fois mieux qu'avec le NaI(Tl).`,
            `Le germanium doit être refroidi à l'azote liquide (−196 °C) ou par un refroidisseur électrique. À chaud, l'agitation thermique suffit à libérer des charges et le signal se perd dans le bruit.`,
            `HPGe signifie <i>high-purity germanium</i> : moins d'un atome d'impureté pour 10¹² atomes de germanium, l'un des matériaux les plus purs jamais fabriqués.`,
            `Chaque impulsion est rangée selon sa hauteur dans l'un de plusieurs milliers de canaux : cet histogramme, c'est le spectre.`
          ],
          fact: `Pour mesurer des échantillons très faibles, les détecteurs sont construits avec des matériaux triés, blindés avec du plomb ancien et parfois installés sous plus d'un kilomètre de roche, à l'abri des rayons cosmiques.`
        },
        aspec: {
          title: `Le détecteur α et la spectrométrie α`,
          lead: `Les particules α ont elles aussi des énergies bien précises, propres à chaque noyau. Mais un rien les arrête : les mesurer demande des précautions.`,
          cap: `Spectre α simulé d'uranium naturel avec du polonium 210. Dans l'air, les particules perdent une partie variable de leur énergie avant le détecteur et les pics s'étalent.`,
          points: [
            `Le détecteur est une mince diode de silicium branchée à l'envers, comme un détecteur au germanium miniature, mais qui fonctionne à température ambiante. La particule α s'arrête dans quelques centièmes de millimètre de silicium et libère une paire électron-trou pour 3,6 eV : plus d'un million pour une seule α.`,
            `L'élément recherché est d'abord séparé chimiquement, puis déposé en couche extrêmement mince, pour que les α ne perdent pas d'énergie dans la source elle-même.`,
            `Source et détecteur se font face dans une chambre sous vide : pas d'air, pas de perte d'énergie.`,
            `Chaque pic est un noyau : uranium 238 à 4,20 MeV, uranium 234 à 4,77 MeV, polonium 210 à 5,30 MeV. Les deux pics de l'uranium ont la même surface : l'uranium 234 descend de l'uranium 238 et il est à l'équilibre avec lui.`,
            `La méthode est très sensible, jusqu'au millième de becquerel, car le détecteur ne compte presque rien en l'absence de source. On l'utilise pour le plutonium, l'américium, l'uranium, le thorium, le polonium.`
          ],
          fact: `Le plutonium 239 et le plutonium 240 émettent des α distantes de seulement 12 keV (5,1566 et 5,1682 MeV). La spectrométrie α ne peut pas les séparer : on donne leur somme, ou on les sépare avec un spectromètre de masse, qui trie les atomes selon leur masse.`
        },
        lsc: {
          title: `La scintillation liquide`,
          lead: `Certains émetteurs β, comme le tritium, émettent des électrons si faibles qu'ils ne sortent même pas de l'échantillon. La solution : mettre le détecteur dans l'échantillon.`,
          cap: `Compteur à scintillation liquide. Une désintégration n'est comptée que si les deux photomultiplicateurs voient de la lumière au même instant. En bas : le spectre β, en échelle logarithmique d'énergie.`,
          points: [
            `L'échantillon est mélangé dans un petit flacon à un <b>liquide scintillant</b>. Chaque électron β naît dans le liquide et lui cède toute son énergie : rien n'est perdu en route.`,
            `Le liquide transforme cette énergie en un éclair minuscule : quelques dizaines de photons seulement pour une désintégration de tritium.`,
            `Deux photomultiplicateurs observent le flacon dans le noir. Un photomultiplicateur se déclenche parfois tout seul ; une vraie désintégration éclaire les deux à la fois. Seules ces <b>coïncidences</b> sont comptées.`,
            `Le spectre β est continu, mais son énergie maximale diffère : 18,6 keV pour le tritium, 156 keV pour le carbone 14, 546 keV pour le strontium 90. Des fenêtres en énergie permettent de les séparer.`,
            `La couleur ou la chimie de l'échantillon peut absorber une partie de la lumière : c'est l'<b>affaiblissement lumineux</b> (quenching). On le mesure et on le corrige pour chaque échantillon.`,
            `C'est la méthode de référence pour le tritium et le carbone 14, et elle compte aussi les émetteurs α avec un rendement proche de 100 %.`
          ],
          fact: `Les électrons β du tritium parcourent moins d'un centième de millimètre dans l'eau. Aucune fenêtre n'est assez mince pour les laisser passer : voilà pourquoi on les compte depuis l'intérieur du liquide.`
        },
        ident: {
          title: `Identifier les noyaux par leurs raies γ`,
          lead: `Chaque noyau radioactif émet des γ d'énergies qui lui sont propres. On mesure l'énergie des pics, on cherche dans une table, et l'on sait ce que contient l'échantillon.`,
          cap: `Spectre γ simulé d'un échantillon de sol (échelle logarithmique), vu par un scintillateur NaI(Tl) ou par un détecteur au germanium.`,
          points: [
            `Trois étapes : enregistrer le spectre, trouver l'énergie de chaque pic, comparer à une bibliothèque de raies connues.`,
            `Ici : le potassium 40 (1 461 keV), naturel dans tous les sols ; le plomb 214 (352 keV) et le bismuth 214 (609 keV) de la chaîne de l'uranium ; l'actinium 228 (911 keV) et le thallium 208 (583 keV) de la chaîne du thorium ; et le césium 137 (662 keV), qui est artificiel.`,
            `Avec le scintillateur, les raies à 583, 609 et 662 keV se fondent en une seule bosse : impossible de dire ce qu'il y a. Le germanium les sépare nettement.`,
            `L'<b>énergie</b> d'un pic dit quel noyau ; sa <b>surface</b>, avec le rendement du détecteur et la durée de mesure, donne l'activité en becquerels.`,
            `Les noyaux qui n'émettent pas de γ se révèlent parfois par leurs descendants : l'uranium 238 se mesure par le thorium 234 ou, à l'équilibre, par le plomb 214 et le bismuth 214.`
          ],
          fact: `Tout spectre montre un petit pic à 511 keV, dû à l'annihilation de positons, et souvent un pic à 1 461 keV : le potassium 40 du béton des murs.`
        },
        halflife: {
          title: `Identifier par la demi-vie`,
          lead: `Quand les énergies ne suffisent pas, le temps aide : chaque noyau radioactif a sa propre demi-vie. On compte à intervalles réguliers et l'on regarde à quelle vitesse le taux de comptage diminue.`,
          cap: `Mesure simulée : coups dans des intervalles successifs de 20 secondes, avec leur incertitude ±√N, en échelle logarithmique. La pente de la droite ajustée donne la demi-vie.`,
          points: [
            `En échelle logarithmique, une décroissance exponentielle devient une droite. Sa pente donne λ, donc T½ = ln 2 / λ.`,
            `Chaque point a une incertitude de √N. Le résultat a donc lui aussi une incertitude : une mesure, c'est toujours une valeur <b>et</b> son incertitude.`,
            `Ici l'ajustement donne environ 2,5 minutes : c'est le baryum 137m, le fils du césium 137. Cette expérience se fait dans beaucoup de lycées.`,
            `Appuie sur « Relancer » : les points changent, le résultat change un peu, mais reste compatible dans son incertitude. C'est ainsi que le hasard agit sur une mesure.`,
            `Pour les noyaux à très longue demi-vie, attendre les désintégrations est sans espoir. Mieux vaut compter les atomes eux-mêmes avec un spectromètre de masse.`
          ],
          fact: `Un gramme d'uranium 238 contient 2,5×10²¹ atomes, mais seuls 12 400 se désintègrent chaque seconde.`
        },
        icpoes: {
          title: `ICP-OES : la lumière des éléments`,
          lead: `Tout ne se mesure pas par le rayonnement nucléaire. Un plasma aussi chaud que la surface du Soleil fait briller chaque élément chimique de ses propres couleurs.`,
          cap: `Principe de la spectrométrie d'émission optique à plasma d'argon (ICP-OES). Les longueurs d'onde montrées sont de vraies raies du calcium, du strontium, du sodium et du potassium.`,
          points: [
            `L'échantillon, mis en solution, est pulvérisé en fin brouillard dans un <b>plasma d'argon</b> à 6 000 – 8 000 °C. Les molécules sont brisées et les atomes excités.`,
            `En se désexcitant, les atomes émettent de la lumière à des longueurs d'onde précises, différentes pour chaque élément. C'est la même physique que les raies γ des noyaux, mais avec les électrons et des énergies un million de fois plus petites.`,
            `Un réseau étale la lumière comme un arc-en-ciel et un capteur mesure chaque raie. La position d'une raie donne l'élément ; son intensité donne la concentration.`,
            `Cette méthode voit les <b>éléments</b>, pas les isotopes : elle ne distingue pas le strontium 90 radioactif du strontium stable.`,
            `Dans un laboratoire de radioactivité, elle mesure la chimie : la composition d'un échantillon, ou la part d'un élément qui a survécu à une séparation chimique. On ajoute par exemple du strontium stable au départ ; ce qu'il en reste à la fin donne le rendement.`
          ],
          fact: `La même idée a révélé de quoi sont faites les étoiles. En 1868, une raie inconnue a été vue dans la lumière du Soleil : un nouvel élément, baptisé hélium d'après le nom grec du Soleil, 27 ans avant qu'on le trouve sur Terre.`
        },
        icpms: {
          title: `ICP-MS : compter les atomes un par un`,
          lead: `Au lieu d'attendre que les noyaux se désintègrent, un spectromètre de masse compte les atomes eux-mêmes, triés selon leur masse. Pour les noyaux à vie longue, c'est de loin la méthode la plus sensible.`,
          cap: `Principe de la spectrométrie de masse à plasma d'argon (ICP-MS), réglée tour à tour sur les trois isotopes de l'uranium naturel. En bas : spectre de masse, échelle logarithmique.`,
          points: [
            `On utilise le même plasma d'argon, mais cette fois pour <b>ioniser</b> les atomes : chacun perd un électron et devient un ion, électriquement chargé.`,
            `Les ions sont aspirés à travers deux petits cônes vers le vide, puis dans un <b>quadripôle</b> : quatre barreaux portant des tensions oscillantes. Pour un réglage donné, seuls les ions d'une masse passent ; les autres sont rejetés sur les côtés.`,
            `À la sortie, un détecteur compte les ions un par un. En changeant le réglage on balaie les masses : on obtient un spectre de masse.`,
            `Les isotopes ont des masses différentes, ils sont donc séparés : uranium 234, 235 et 238, ou plutonium 239 et 240, que la spectrométrie α ne distingue pas.`,
            `Limites : deux noyaux différents de même nombre de masse sont confondus (strontium 90 et zirconium 90, par exemple), la chimie reste donc nécessaire. Et pour les noyaux à vie courte, il y a trop peu d'atomes : compter les désintégrations reste préférable.`
          ],
          fact: `Règle pratique : plus la demi-vie est longue, plus il y a d'atomes pour une même activité. Un becquerel d'uranium 238, c'est 2×10¹⁷ atomes ; un becquerel d'iode 131, seulement un million d'atomes.`
        }
      },
      quizLead: `Dix-huit questions. Prends ton temps.`,
      quiz: [
        { q: `Pourquoi tous les noyaux très lourds sont-ils radioactifs ?`, o: [`L'interaction forte s'affaiblit avec l'âge`, `La répulsion électrique entre protons grandit plus vite que l'attraction`, `Ils n'ont pas assez d'électrons`], a: 1, e: `Chaque proton repousse tous les autres, alors que chaque nucléon n'est retenu que par ses voisins.` },
        { q: `Quand un noyau est-il radioactif ?`, o: [`Quand il est très vieux`, `Quand une transformation mène à une masse totale plus faible`, `Quand il a plus de neutrons que de protons`], a: 1, e: `La masse perdue devient l'énergie du rayonnement. Le plomb 208, stable, a bien plus de neutrons que de protons.` },
        { q: `Comment reconnaît-on le noyau qui émet les γ d'un échantillon ?`, o: [`Au nombre de coups par seconde`, `À l'énergie des raies du spectre`, `À la couleur du détecteur`], a: 1, e: `Chaque noyau a ses propres énergies de raies, comme un code-barres. Le taux de comptage donne la quantité.` },
        { q: `Quel détecteur mesure le plus finement l'énergie des γ ?`, o: [`Un compteur Geiger`, `Un scintillateur NaI(Tl)`, `Un détecteur au germanium`], a: 2, e: `Le germanium crée le plus de charges par MeV : il sépare des raies distantes de 0,2 % seulement.` },
        { q: `Pourquoi compte-t-on le tritium en scintillation liquide ?`, o: [`Ses électrons β sont trop faibles pour traverser une fenêtre`, `Il émet des γ très énergétiques`, `Il est trop radioactif pour les autres détecteurs`], a: 0, e: `Dans le liquide scintillant, chaque électron cède toute son énergie sans rien traverser.` },
        { q: `Que compte un spectromètre de masse ICP-MS ?`, o: [`Les désintégrations`, `Les photons de lumière`, `Les atomes, triés selon leur masse`], a: 2, e: `C'est pourquoi il est imbattable pour les noyaux à vie longue, qui se désintègrent rarement.` }
      ]
    },
    en: {
      ui: { sub: `Animated course · about 50 min`, toc: `Go to chapter`, sizeA: `Size of the nucleus (A)`, tooN: `Too many neutrons`, tooP: `Too many protons`, heavy: `Heavy nucleus`, oddA: `Odd A`, evenA: `Even A`,
            mGas: `Gas`, mScin: `Scintillator`, mSemi: `Semiconductor`, dNaI: `Scintillator`, dGe: `Germanium`, vac: `In vacuum`, air: `In air`, cold: `Cooled`, warm: `Not cooled`, h3: `Tritium`, c14: `Carbon-14` },
      parts: [`The nucleus and its stability`, `Decays`, `Quantum mechanics`, `Detectors`, `Identifying nuclei`, `Energy and uses`],
      cv: {
        perNuc: `energy per nucleon (MeV)`, fStrong: `attraction (strong force)`, fElec: `electric repulsion`, fAsym: `neutron excess`, fNet: `net binding`, fPairs: `pairs of protons repelling each other`, fRange: `range of the strong force`,
        pBm: `A neutron becomes a proton and drops: β⁻`, pBp: `A proton becomes a neutron and drops: β⁺`, pOK: `Same height on both sides: stable`, pCoul: `electric repulsion`,
        vMass: `mass (MeV above the lightest)`, vOO: `odd–odd`, vEE: `even–even`,
        dGas: `gas`, dScin: `NaI(Tl) scintillating crystal`, dSemi: `germanium crystal`, dPmt: `photomultiplier`, dPairs: `electron–ion pairs`, dPhot: `photons of light`, dEh: `electron–hole pairs`, dPer: `per MeV deposited`, dSignal: `electrical signal`, dHist: `pulse height`,
        idNaI: `NaI(Tl) scintillator`, idGe: `Germanium detector`, axEg: `energy (keV)`, aVac: `vacuum chamber`, aAir: `chamber full of air (1 cm)`, aDet: `detector`, aSmear: `peaks smeared and shifted`, axEa: `measured energy (MeV)`,
        hCounts: `counts per 20 s`, hTime: `time (min)`, hCand: `candidates`,
        gGas: `flowing gas (argon + methane)`, gWire: `anode wire, high voltage`, gWin: `very thin window`, gSample: `sample`,
        nCrys: `NaI(Tl) crystal`, nCath: `photocathode`, nDyn: `dynodes`, nAnode: `anode`,
        hCrys: `ultra-pure germanium`, hWarm: `no cooling: thermal noise`, hLN: `liquid nitrogen, −196 °C`, hSpec: `spectrum`,
        lVial: `vial: sample + scintillating liquid`, lCoin: `coincidence`, lYes: `counted`, lNo: `rejected (noise)`, lAxis: `energy (keV, log scale)`,
        oMist: `sample as a mist`, oPlasma: `argon plasma ≈ 7,000 °C`, oGrat: `grating`, oWl: `wavelength (nm)`,
        mPlasma: `argon plasma`, mVac: `in vacuum`, mCones: `cones`, mQuad: `quadrupole: mass filter`, mDetI: `detector`, mSel: `selected mass`, mSpec: `natural uranium: counts (log scale)`, mAxis: `mass (u)`
      },
      ch: {
        forces: {
          title: `A tug of war inside the nucleus`,
          lead: `A nucleus only holds together if the attraction between its nucleons beats the electric repulsion between its protons. But these two forces do not grow in the same way.`,
          cap: `Energy balance per nucleon in the liquid-drop model, from light to heavy nuclei. Move the slider to change the size of the nucleus.`,
          points: [
            `The <b>strong force</b> is about 100 times more intense than the electric force, but it only acts between nucleons that touch. Each nucleon is held only by its few neighbours, whatever the size of the nucleus.`,
            `Nucleons at the surface have fewer neighbours and are less well bound. Small nuclei are almost all surface: that is why very light nuclei are weakly bound.`,
            `The <b>electric repulsion</b> is weaker but long-ranged: every proton repels all the others. With Z protons that makes Z(Z−1)/2 pairs: 28 in oxygen, 4,186 in uranium.`,
            `As the nucleus grows, the attraction per nucleon levels off while the repulsion per nucleon keeps rising. Beyond lead (Z = 82) repulsion always wins in the end: all heavier nuclei are radioactive.`,
            `Neutrons help: they add attraction without adding repulsion. But too many neutrons also cost energy, as the next chapters show.`
          ],
          fact: `Neutrons are the glue. Two protons alone cannot form a nucleus: helium-2 does not exist. Add one neutron and you get helium-3, which is stable.`
        },
        pauli: {
          title: `Why not just neutrons?`,
          lead: `If neutrons bring attraction without repulsion, why not build nuclei from neutrons only? Because of a quantum rule: two identical particles cannot occupy the same state.`,
          cap: `Simplified model: energy levels of the protons (left) and of the neutrons (right), two per level. A nucleon changes type when it can drop to a lower free level.`,
          points: [
            `<b>Pauli exclusion principle</b>: each energy level in the nucleus holds at most two protons and two neutrons. Protons and neutrons fill two separate ladders, from the bottom up.`,
            `With too many neutrons, the last ones are perched high on their ladder while lower proton levels are still free. A neutron turns into a proton and drops down: energy is released. That is <b>β⁻ decay</b>.`,
            `With too many protons it is the reverse: a proton turns into a neutron. That is <b>β⁺ decay</b> or electron capture.`,
            `The nucleus is stable against β decay when both ladders are filled to the same height. For light nuclei this gives N ≈ Z.`,
            `In heavy nuclei the electric repulsion lifts the whole proton ladder. Reaching the same height then takes more neutrons than protons: lead-208 has 126 neutrons for 82 protons.`
          ],
          fact: `A nucleus made only of neutrons does not hold together… but a neutron star does: it is gravity, not the strong force, that packs about 10⁵⁷ neutrons into a ball 20 km across.`
        },
        valley: {
          title: `Down to the bottom of the valley`,
          lead: `The real judge is energy. A nucleus is radioactive as soon as a transformation exists that leads to a lower total mass. The lost mass becomes the energy of the radiation.`,
          cap: `Masses of nuclei with the same number of nucleons, from the liquid-drop model. Each step down is a β decay; the nucleus at the bottom is stable.`,
          points: [
            `Take all the nuclei with the same A (isobars). Plotted against Z, their masses draw a valley. A β decay changes Z by one without changing A: the nucleus takes one step along the valley.`,
            `A step is only possible downhill. β⁻ decays come down from the neutron-rich side, β⁺ decays and electron captures from the proton-rich side. The lowest nucleus has nowhere to go: it is stable.`,
            `<b>Odd A</b>: a single valley, so a single stable nucleus.`,
            `<b>Even A</b>: nucleons like to pair up. Nuclei with even Z and even N are more tightly bound than those with odd Z and odd N: there are two curves. Several even–even nuclei can be stable, and odd–odd ones almost never are.`,
            `An odd–odd nucleus can even sit higher than both of its neighbours: copper-64 (here) and potassium-40 decay both ways.`,
            `Energy says whether a decay is possible. Its speed is another matter: it depends on the force involved and on the barrier to cross. That is why half-lives are so different.`
          ],
          fact: `Of about 250 stable nuclei, nearly 150 have even numbers of both protons and neutrons, and only four have odd numbers of both: ²H, ⁶Li, ¹⁰B and ¹⁴N. Technetium (Z = 43) and promethium (Z = 61) have no stable isotope at all.`
        },
        detectors: {
          title: `Three ways to catch a particle`,
          lead: `All detectors use the same trick: the radiation ionises the detector material, and the freed charges are turned into an electrical pulse. The more charges per particle, the more precise the energy measurement.`,
          cap: `Schematic view. Pulse heights are proportional to the deposited energy; the widths of the peaks are indicative.`,
          points: [
            `<b>Gas</b> (Geiger counter, proportional counter, ionisation chamber): the particle tears electrons off the gas atoms, about one pair per 30 eV. Robust and cheap; ideal for counting and for measuring a dose.`,
            `<b>Scintillator</b> (sodium iodide crystal, plastic, liquid): the deposited energy becomes a flash of light, which a photomultiplier converts into an electrical pulse. Very sensitive, but the energy is only roughly known.`,
            `<b>Semiconductor</b> (germanium, silicon): one electron–hole pair per 3 eV only, ten times more charges than in a gas. The energy is measured to better than 0.2 %: the tool for identifying nuclei.`,
            `A detector must be calibrated with sources of known energy and activity. Without calibration, a pulse is just a pulse.`,
            `The next chapters open each instrument in turn.`
          ],
          fact: `A photomultiplier turns one single electron into about a million, in a few billionths of a second. It can detect a single photon of light.`
        },
        gasbeta: {
          title: `The gas proportional counter`,
          lead: `A thin wire at high voltage in a gas: the oldest way of counting particles is still the basic tool for measuring α and β emitters.`,
          cap: `Gas-flow proportional counter, seen in section. Small pulses: β particles. Large pulses: α particles.`,
          points: [
            `The sample is dried on a small dish and placed under a very thin window. The counting gas, usually argon with 10 % methane, flows through the chamber.`,
            `The particle ionises the gas along its path. The electrons drift to the wire, where the electric field is so strong that each one triggers an <b>avalanche</b> of thousands more.`,
            `The pulse stays proportional to the number of electrons at the start. An α particle, which ionises very densely, gives a much larger pulse than a β: the counter tells them apart.`,
            `It counts very well but hardly measures energy: you learn how much activity there is, not which nucleus it is. The chemistry done beforehand must isolate the element, for example strontium for strontium-90.`,
            `For very weak samples the detector is surrounded by lead and by a second counter that rejects cosmic rays.`
          ],
          fact: `In a Geiger counter the voltage is higher still: the avalanche spreads along the whole wire and all pulses have the same size. It is simpler, but α and β can no longer be told apart.`
        },
        nai: {
          title: `The NaI(Tl) scintillator`,
          lead: `A crystal of sodium iodide turns the energy of a γ ray into a flash of light. A photomultiplier turns the flash into an electrical pulse.`,
          cap: `A sodium iodide crystal coupled to a photomultiplier. Here the number of electrons doubles at each stage; in reality it is multiplied by about a million in total.`,
          points: [
            `The γ ray sets an electron of the crystal in motion. As it slows down, this electron excites the crystal, which de-excites by emitting blue light: about 38,000 photons per MeV.`,
            `The <b>thallium</b> (Tl) added in small amounts is essential: the light is emitted at the thallium atoms, at a colour the crystal does not reabsorb.`,
            `The light reaches the <b>photocathode</b>, which emits one electron for about four photons. A series of electrodes (the dynodes) then multiplies these electrons by about a million.`,
            `The pulse height is proportional to the deposited energy: a spectrum can be recorded. But few electrons leave the photocathode, so their number fluctuates a lot: the peaks are wide (about 7 % at 662 keV).`,
            `Strengths: large, cheap, works at room temperature, very efficient. It is the detector of portal monitors and field instruments. Weakness: it does not separate neighbouring lines.`
          ],
          fact: `Sodium iodide absorbs moisture from the air and turns yellow: the crystal is sealed for life in an airtight aluminium can.`
        },
        hpge: {
          title: `The germanium detector (HPGe)`,
          lead: `A block of ultra-pure germanium, kept very cold and under high voltage: the best tool for identifying γ emitters.`,
          cap: `Schematic germanium detector. Switch to "Not cooled" to see why it must be kept at −196 °C: heat alone frees charges and drowns the signal.`,
          points: [
            `The crystal is a giant diode connected in reverse: several thousand volts sweep out all its free charges. Nothing flows, until a γ ray arrives.`,
            `The γ ray gives its energy to an electron, which frees <b>electron–hole pairs</b>: one per 3 eV, about 220,000 for a 662 keV γ ray. The voltage collects them in a fraction of a microsecond.`,
            `With so many charges, the relative fluctuations are very small: the energy is known to about 1.5 keV at 662 keV, thirty times better than with NaI(Tl).`,
            `Germanium must be cooled with liquid nitrogen (−196 °C) or with an electric cooler. When warm, thermal agitation alone frees charges and the signal is lost in the noise.`,
            `HPGe stands for <i>high-purity germanium</i>: less than one impurity atom per 10¹² germanium atoms, one of the purest materials ever made.`,
            `Each pulse is sorted by height into one of several thousand channels: that histogram is the spectrum.`
          ],
          fact: `To measure very weak samples, detectors are built from selected materials, shielded with old lead and sometimes installed under more than a kilometre of rock, away from cosmic rays.`
        },
        aspec: {
          title: `The α detector and α spectrometry`,
          lead: `α particles also have sharp energies, specific to each nucleus. But almost anything stops them: measuring them takes care.`,
          cap: `Simulated α spectrum of natural uranium with polonium-210. In air the particles lose a variable part of their energy before the detector and the peaks smear out.`,
          points: [
            `The detector is a thin silicon diode connected in reverse, like a miniature germanium detector, but it works at room temperature. The α particle stops in a few hundredths of a millimetre of silicon and frees one electron–hole pair per 3.6 eV: more than a million for a single α.`,
            `The element of interest is first separated chemically, then deposited as an extremely thin layer, so that the α particles lose no energy inside the source itself.`,
            `Source and detector face each other in a vacuum chamber: no air, no energy loss.`,
            `Each peak is one nucleus: uranium-238 at 4.20 MeV, uranium-234 at 4.77 MeV, polonium-210 at 5.30 MeV. The two uranium peaks have the same area: uranium-234 descends from uranium-238 and is in equilibrium with it.`,
            `The method is very sensitive, down to a thousandth of a becquerel, because the detector counts almost nothing when there is no source. It is used for plutonium, americium, uranium, thorium and polonium.`
          ],
          fact: `Plutonium-239 and plutonium-240 emit α particles only 12 keV apart (5.1566 and 5.1682 MeV). α spectrometry cannot separate them: their sum is reported, or they are separated with a mass spectrometer, which sorts atoms by mass.`
        },
        lsc: {
          title: `Liquid scintillation counting`,
          lead: `Some β emitters, like tritium, emit electrons so weak that they do not even get out of the sample. The solution: put the detector inside the sample.`,
          cap: `Liquid scintillation counter. A decay is only counted if both photomultipliers see light at the same instant. Bottom: the β spectrum, on a logarithmic energy scale.`,
          points: [
            `The sample is mixed in a small vial with a <b>scintillating liquid</b>. Every β electron is born inside the liquid and gives it all its energy: nothing is lost on the way.`,
            `The liquid turns this energy into a tiny flash: only a few dozen photons for one tritium decay.`,
            `Two photomultipliers watch the vial in the dark. A photomultiplier sometimes fires by itself; a real decay lights up both at once. Only these <b>coincidences</b> are counted.`,
            `The β spectrum is continuous, but its maximum energy differs: 18.6 keV for tritium, 156 keV for carbon-14, 546 keV for strontium-90. Energy windows make it possible to separate them.`,
            `The colour or the chemistry of the sample can absorb part of the light: this is <b>quenching</b>. It is measured and corrected for each sample.`,
            `It is the reference method for tritium and carbon-14, and it also counts α emitters with an efficiency close to 100 %.`
          ],
          fact: `The β electrons of tritium travel less than a hundredth of a millimetre in water. No window is thin enough to let them through: that is why they are counted from inside the liquid.`
        },
        ident: {
          title: `Identifying nuclei by their γ lines`,
          lead: `Each radioactive nucleus emits γ rays with energies of its own. Measure the energy of the peaks, look them up in a table, and you know what the sample contains.`,
          cap: `Simulated γ spectrum of a soil sample (logarithmic scale), seen by a NaI(Tl) scintillator or by a germanium detector.`,
          points: [
            `Three steps: record the spectrum, find the energy of each peak, compare with a library of known lines.`,
            `Here: potassium-40 (1,461 keV), natural in all soils; lead-214 (352 keV) and bismuth-214 (609 keV) from the uranium chain; actinium-228 (911 keV) and thallium-208 (583 keV) from the thorium chain; and caesium-137 (662 keV), which is man-made.`,
            `With the scintillator, the lines at 583, 609 and 662 keV merge into a single bump: impossible to say what is there. Germanium separates them cleanly.`,
            `The <b>energy</b> of a peak says which nucleus; its <b>area</b>, with the detector efficiency and the measuring time, gives the activity in becquerels.`,
            `Nuclei that emit no γ rays sometimes show up through their descendants: uranium-238 is measured through thorium-234 or, at equilibrium, through lead-214 and bismuth-214.`
          ],
          fact: `Every spectrum shows a small peak at 511 keV, from positron annihilation, and often a peak at 1,461 keV: the potassium-40 in the concrete of the walls.`
        },
        halflife: {
          title: `Identifying by the half-life`,
          lead: `When energies are not enough, time helps: every radioactive nucleus has its own half-life. Count at regular intervals and watch how fast the counting rate falls.`,
          cap: `Simulated measurement: counts in successive 20-second intervals, with their ±√N uncertainty, on a logarithmic scale. The slope of the fitted line gives the half-life.`,
          points: [
            `On a logarithmic scale an exponential decay becomes a straight line. Its slope gives λ, hence T½ = ln 2 / λ.`,
            `Each point has an uncertainty of √N. So the result has an uncertainty too: a measurement is always a value <b>and</b> its uncertainty.`,
            `Here the fit gives about 2.5 minutes: it is barium-137m, the daughter of caesium-137. This experiment is done in many schools.`,
            `Press "Run again": the points change, the result changes a little, but stays compatible within its uncertainty. That is how chance acts on a measurement.`,
            `For nuclei with a very long half-life, waiting for decays is hopeless. It is better to count the atoms themselves with a mass spectrometer.`
          ],
          fact: `One gram of uranium-238 contains 2.5×10²¹ atoms, but only 12,400 of them decay each second.`
        },
        icpoes: {
          title: `ICP-OES: the light of the elements`,
          lead: `Not everything is measured through nuclear radiation. A plasma as hot as the surface of the Sun makes each chemical element shine with its own colours.`,
          cap: `Principle of optical emission spectrometry with an argon plasma (ICP-OES). The wavelengths shown are real lines of calcium, strontium, sodium and potassium.`,
          points: [
            `The sample, dissolved, is sprayed as a fine mist into an <b>argon plasma</b> at 6,000 to 8,000 °C. Molecules are broken up and the atoms are excited.`,
            `As they de-excite, the atoms emit light at precise wavelengths, different for each element. It is the same physics as the γ lines of nuclei, but with the electrons and with energies a million times smaller.`,
            `A grating spreads the light out like a rainbow and a sensor measures each line. The position of a line gives the element; its intensity gives the concentration.`,
            `This method sees <b>elements</b>, not isotopes: it cannot tell radioactive strontium-90 from stable strontium.`,
            `In a radioactivity laboratory it measures the chemistry: the composition of a sample, or the share of an element that survived a chemical separation. For example, stable strontium is added at the start; what is left at the end gives the yield.`
          ],
          fact: `The same idea revealed what stars are made of. In 1868 an unknown line was seen in the light of the Sun: a new element, named helium after the Greek word for the Sun, 27 years before it was found on Earth.`
        },
        icpms: {
          title: `ICP-MS: counting atoms one by one`,
          lead: `Instead of waiting for nuclei to decay, a mass spectrometer counts the atoms themselves, sorted by mass. For long-lived nuclei it is by far the most sensitive method.`,
          cap: `Principle of mass spectrometry with an argon plasma (ICP-MS), set in turn on the three isotopes of natural uranium. Bottom: mass spectrum, logarithmic scale.`,
          points: [
            `The same argon plasma is used, but this time to <b>ionise</b> the atoms: each one loses an electron and becomes an electrically charged ion.`,
            `The ions are drawn through two small cones into a vacuum, then into a <b>quadrupole</b>: four rods carrying oscillating voltages. For a given setting only ions of one mass get through; the others are thrown to the sides.`,
            `At the exit a detector counts the ions one by one. Changing the setting scans the masses: the result is a mass spectrum.`,
            `Isotopes have different masses, so they are separated: uranium-234, 235 and 238, or plutonium-239 and 240, which α spectrometry cannot distinguish.`,
            `Limits: two different nuclei with the same mass number are confused (strontium-90 and zirconium-90, for example), so chemistry is still needed. And for short-lived nuclei there are too few atoms: counting decays remains better.`
          ],
          fact: `Rule of thumb: the longer the half-life, the more atoms there are for the same activity. One becquerel of uranium-238 is 2×10¹⁷ atoms; one becquerel of iodine-131 is only a million atoms.`
        }
      },
      quizLead: `Eighteen questions. Take your time.`,
      quiz: [
        { q: `Why are all very heavy nuclei radioactive?`, o: [`The strong force gets weaker with age`, `The electric repulsion between protons grows faster than the attraction`, `They do not have enough electrons`], a: 1, e: `Every proton repels all the others, while each nucleon is only held by its neighbours.` },
        { q: `When is a nucleus radioactive?`, o: [`When it is very old`, `When a transformation leads to a lower total mass`, `When it has more neutrons than protons`], a: 1, e: `The lost mass becomes the energy of the radiation. Stable lead-208 has far more neutrons than protons.` },
        { q: `How do we recognise the nucleus that emits the γ rays of a sample?`, o: [`By the number of counts per second`, `By the energy of the lines in the spectrum`, `By the colour of the detector`], a: 1, e: `Each nucleus has its own line energies, like a barcode. The counting rate gives the quantity.` },
        { q: `Which detector measures γ-ray energies most finely?`, o: [`A Geiger counter`, `A NaI(Tl) scintillator`, `A germanium detector`], a: 2, e: `Germanium creates the most charges per MeV: it separates lines only 0.2 % apart.` },
        { q: `Why is tritium counted by liquid scintillation?`, o: [`Its β electrons are too weak to cross a window`, `It emits very energetic γ rays`, `It is too radioactive for other detectors`], a: 0, e: `In the scintillating liquid, every electron gives up all its energy without crossing anything.` },
        { q: `What does an ICP-MS mass spectrometer count?`, o: [`Decays`, `Photons of light`, `Atoms, sorted by mass`], a: 2, e: `That is why it is unbeatable for long-lived nuclei, which rarely decay.` }
      ]
    },
    da: {
      ui: { sub: `Animeret kursus · cirka 50 min`, toc: `Gå til kapitel`, sizeA: `Kernens størrelse (A)`, tooN: `For mange neutroner`, tooP: `For mange protoner`, heavy: `Tung kerne`, oddA: `Ulige A`, evenA: `Lige A`,
            mGas: `Gas`, mScin: `Scintillator`, mSemi: `Halvleder`, dNaI: `Scintillator`, dGe: `Germanium`, vac: `I vakuum`, air: `I luft`, cold: `Kølet`, warm: `Ikke kølet`, h3: `Tritium`, c14: `Kulstof-14` },
      parts: [`Kernen og dens stabilitet`, `Henfald`, `Kvantemekanik`, `Detektorer`, `Identifikation af kerner`, `Energi og anvendelser`],
      cv: {
        perNuc: `energi pr. nukleon (MeV)`, fStrong: `tiltrækning (stærk kernekraft)`, fElec: `elektrisk frastødning`, fAsym: `neutronoverskud`, fNet: `nettobinding`, fPairs: `protonpar, der frastøder hinanden`, fRange: `den stærke kernekrafts rækkevidde`,
        pBm: `En neutron bliver til en proton og falder ned: β⁻`, pBp: `En proton bliver til en neutron og falder ned: β⁺`, pOK: `Samme højde på begge sider: stabil`, pCoul: `elektrisk frastødning`,
        vMass: `masse (MeV over den letteste)`, vOO: `ulige-ulige`, vEE: `lige-lige`,
        dGas: `gas`, dScin: `NaI(Tl)-scintillatorkrystal`, dSemi: `germaniumkrystal`, dPmt: `fotomultiplikator`, dPairs: `elektron-ion-par`, dPhot: `lysfotoner`, dEh: `elektron-hul-par`, dPer: `pr. MeV afsat`, dSignal: `elektrisk signal`, dHist: `pulshøjde`,
        idNaI: `NaI(Tl)-scintillator`, idGe: `Germaniumdetektor`, axEg: `energi (keV)`, aVac: `vakuumkammer`, aAir: `kammer fyldt med luft (1 cm)`, aDet: `detektor`, aSmear: `toppene er udtværede og forskudt`, axEa: `målt energi (MeV)`,
        hCounts: `tællinger pr. 20 s`, hTime: `tid (min)`, hCand: `kandidater`,
        gGas: `gennemstrømmende gas (argon + metan)`, gWire: `anodetråd, højspænding`, gWin: `meget tyndt vindue`, gSample: `prøve`,
        nCrys: `NaI(Tl)-krystal`, nCath: `fotokatode`, nDyn: `dynoder`, nAnode: `anode`,
        hCrys: `højrent germanium`, hWarm: `uden køling: termisk støj`, hLN: `flydende nitrogen, −196 °C`, hSpec: `spektrum`,
        lVial: `glas: prøve + scintillationsvæske`, lCoin: `koincidens`, lYes: `talt`, lNo: `afvist (støj)`, lAxis: `energi (keV, log-skala)`,
        oMist: `prøven som tåge`, oPlasma: `argonplasma ≈ 7.000 °C`, oGrat: `gitter`, oWl: `bølgelængde (nm)`,
        mPlasma: `argonplasma`, mVac: `i vakuum`, mCones: `kegler`, mQuad: `kvadrupol: massefilter`, mDetI: `detektor`, mSel: `valgt masse`, mSpec: `naturligt uran: tællinger (log-skala)`, mAxis: `masse (u)`
      },
      ch: {
        forces: {
          title: `Tovtrækning i kernen`,
          lead: `En kerne holder kun sammen, hvis tiltrækningen mellem nukleonerne er stærkere end den elektriske frastødning mellem protonerne. Men de to kræfter vokser ikke på samme måde.`,
          cap: `Energiregnskab pr. nukleon i dråbemodellen, fra lette til tunge kerner. Flyt skyderen for at ændre kernens størrelse.`,
          points: [
            `Den <b>stærke kernekraft</b> er omkring 100 gange stærkere end den elektriske kraft, men den virker kun mellem nukleoner, der rører hinanden. Hver nukleon holdes kun fast af sine få naboer, uanset hvor stor kernen er.`,
            `Nukleonerne i overfladen har færre naboer og er svagere bundet. Små kerner er næsten kun overflade: derfor er meget lette kerner svagt bundne.`,
            `Den <b>elektriske frastødning</b> er svagere, men har lang rækkevidde: hver proton frastøder alle de andre. Med Z protoner bliver det til Z(Z−1)/2 par: 28 i ilt, 4.186 i uran.`,
            `Når kernen vokser, flader tiltrækningen pr. nukleon ud, mens frastødningen pr. nukleon bliver ved med at stige. Efter bly (Z = 82) vinder frastødningen altid til sidst: alle tungere kerner er radioaktive.`,
            `Neutronerne hjælper: de giver tiltrækning uden frastødning. Men for mange neutroner koster også energi, som de næste kapitler viser.`
          ],
          fact: `Neutronerne er limen. To protoner alene kan ikke danne en kerne: helium-2 findes ikke. Tilføj én neutron, og du får helium-3, som er stabil.`
        },
        pauli: {
          title: `Hvorfor ikke bare neutroner?`,
          lead: `Hvis neutroner giver tiltrækning uden frastødning, hvorfor så ikke bygge kerner udelukkende af neutroner? På grund af en kvanteregel: to ens partikler kan ikke være i samme tilstand.`,
          cap: `Forenklet model: energiniveauer for protoner (til venstre) og neutroner (til højre), to pr. niveau. En nukleon skifter type, når den kan falde ned på et lavere, ledigt niveau.`,
          points: [
            `<b>Paulis udelukkelsesprincip</b>: hvert energiniveau i kernen kan højst rumme to protoner og to neutroner. Protoner og neutroner fylder to adskilte stiger op nedefra.`,
            `Med for mange neutroner sidder de sidste højt oppe på deres stige, mens lavere protonniveauer stadig er ledige. En neutron bliver til en proton og falder ned: der frigøres energi. Det er <b>β⁻-henfald</b>.`,
            `Med for mange protoner er det omvendt: en proton bliver til en neutron. Det er <b>β⁺-henfald</b> eller elektronindfangning.`,
            `Kernen er stabil over for β-henfald, når de to stiger er fyldt op til samme højde. For lette kerner giver det N ≈ Z.`,
            `I tunge kerner løfter den elektriske frastødning hele protonstigen. Samme højde kræver så flere neutroner end protoner: bly-208 har 126 neutroner til 82 protoner.`
          ],
          fact: `En kerne, der kun består af neutroner, kan ikke holde sammen … men det kan en neutronstjerne: her er det tyngdekraften, ikke den stærke kernekraft, der presser omkring 10⁵⁷ neutroner sammen i en kugle med en diameter på 20 km.`
        },
        valley: {
          title: `Ned i bunden af dalen`,
          lead: `Den egentlige dommer er energien. En kerne er radioaktiv, så snart der findes en omdannelse, som fører til en lavere samlet masse. Den tabte masse bliver til strålingens energi.`,
          cap: `Masser af kerner med samme antal nukleoner, beregnet med dråbemodellen. Hvert trin nedad er et β-henfald; kernen i bunden er stabil.`,
          points: [
            `Tag alle kerner med samme A (isobarer). Afbildet mod Z danner deres masser en dal. Et β-henfald ændrer Z med én uden at ændre A: kernen går ét skridt i dalen.`,
            `Et skridt er kun muligt nedad. β⁻-henfald kommer ned fra den neutronrige side, β⁺-henfald og elektronindfangning fra den protonrige side. Den laveste kerne kan ikke komme længere: den er stabil.`,
            `<b>Ulige A</b>: kun én dal og derfor kun én stabil kerne.`,
            `<b>Lige A</b>: nukleoner danner gerne par. Kerner med lige Z og lige N er stærkere bundet end kerner med ulige Z og ulige N, så der er to kurver. Flere lige-lige-kerner kan være stabile, og ulige-ulige-kerner er det næsten aldrig.`,
            `En ulige-ulige-kerne kan endda ligge højere end begge sine naboer: kobber-64 (her) og kalium-40 henfalder til begge sider.`,
            `Energien afgør, om et henfald er muligt. Hvor hurtigt det går, er en anden sag: det afhænger af den kraft, der er på spil, og af barrieren, der skal passeres. Derfor er halveringstiderne så forskellige.`
          ],
          fact: `Af omkring 250 stabile kerner har næsten 150 et lige antal af både protoner og neutroner, og kun fire et ulige antal af begge: ²H, ⁶Li, ¹⁰B og ¹⁴N. Technetium (Z = 43) og promethium (Z = 61) har slet ingen stabile isotoper.`
        },
        detectors: {
          title: `Tre måder at fange en partikel på`,
          lead: `Alle detektorer bruger det samme trick: strålingen ioniserer detektorens materiale, og de frigjorte ladninger omdannes til en elektrisk puls. Jo flere ladninger pr. partikel, jo mere præcist kan energien måles.`,
          cap: `Skematisk tegning. Pulshøjden er proportional med den afsatte energi; toppenes bredder er vejledende.`,
          points: [
            `<b>Gas</b> (geigertæller, proportionaltæller, ionkammer): partiklen river elektroner løs fra gassens atomer, cirka ét par pr. 30 eV. Robust og billig; ideel til at tælle og til at måle dosis.`,
            `<b>Scintillator</b> (natriumiodidkrystal, plast, væske): den afsatte energi bliver til et lysglimt, som en fotomultiplikator omdanner til en elektrisk puls. Meget følsom, men energien kendes kun groft.`,
            `<b>Halvleder</b> (germanium, silicium): kun 3 eV pr. elektron-hul-par, altså ti gange flere ladninger end i en gas. Energien måles bedre end 0,2 %: det er værktøjet til at identificere kerner.`,
            `En detektor skal kalibreres med kilder med kendt energi og aktivitet. Uden kalibrering er en puls bare en puls.`,
            `De næste kapitler åbner apparaterne ét for ét.`
          ],
          fact: `En fotomultiplikator gør én enkelt elektron til omkring en million på få milliardtedele af et sekund. Den kan registrere en enkelt lysfoton.`
        },
        gasbeta: {
          title: `Gasproportionaltælleren`,
          lead: `En tynd tråd under højspænding i en gas: den ældste måde at tælle partikler på er stadig grundværktøjet til måling af α- og β-kilder.`,
          cap: `Gasgennemstrømmet proportionaltæller set i snit. Små pulser: β-partikler. Store pulser: α-partikler.`,
          points: [
            `Prøven tørres ind på en lille skål og anbringes under et meget tyndt vindue. Tællegassen, som regel argon med 10 % metan, strømmer gennem kammeret.`,
            `Partiklen ioniserer gassen langs sin bane. Elektronerne driver hen mod tråden, hvor det elektriske felt er så stærkt, at hver elektron udløser en <b>lavine</b> af tusindvis af nye.`,
            `Pulsen forbliver proportional med antallet af elektroner fra start. En α-partikel, som ioniserer meget tæt, giver en langt større puls end en β-partikel: tælleren kan skelne dem.`,
            `Den tæller meget godt, men måler næsten ikke energien: man får at vide, hvor stor aktiviteten er, ikke hvilken kerne det er. Kemien forinden skal isolere grundstoffet, for eksempel strontium til måling af strontium-90.`,
            `Til meget svage prøver omgives detektoren af bly og af en ekstra tæller, der sorterer den kosmiske stråling fra.`
          ],
          fact: `I en geigertæller er spændingen endnu højere: lavinen breder sig langs hele tråden, og alle pulser bliver lige store. Det er enklere, men man kan ikke længere skelne α fra β.`
        },
        nai: {
          title: `NaI(Tl)-scintillatoren`,
          lead: `En krystal af natriumiodid omdanner en γ-fotons energi til et lysglimt. En fotomultiplikator omdanner glimtet til en elektrisk puls.`,
          cap: `Natriumiodidkrystal koblet til en fotomultiplikator. Her fordobles antallet af elektroner i hvert trin; i virkeligheden ganges det med omkring en million i alt.`,
          points: [
            `γ-fotonen sætter en elektron i krystallen i bevægelse. Mens den bremses, exciterer elektronen krystallen, som falder til ro ved at udsende blåt lys: omkring 38.000 fotoner pr. MeV.`,
            `Den lille mængde <b>thallium</b> (Tl) er afgørende: lyset udsendes ved thalliumatomerne, i en farve, som krystallen ikke selv absorberer igen.`,
            `Lyset rammer <b>fotokatoden</b>, som udsender én elektron for cirka hver fjerde foton. En række elektroder (dynoderne) ganger derefter antallet af elektroner med omkring en million.`,
            `Pulshøjden er proportional med den afsatte energi: man kan optage et spektrum. Men der forlader kun få elektroner fotokatoden, så antallet svinger meget: toppene er brede (cirka 7 % ved 662 keV).`,
            `Styrker: stor, billig, virker ved stuetemperatur, meget effektiv. Det er detektoren i portalmonitorer og feltinstrumenter. Svaghed: den kan ikke adskille linjer, der ligger tæt.`
          ],
          fact: `Natriumiodid suger fugt fra luften og bliver gult: krystallen er for altid lukket inde i en lufttæt aluminiumskapsel.`
        },
        hpge: {
          title: `Germaniumdetektoren (HPGe)`,
          lead: `En blok af højrent germanium, holdt meget kold og under højspænding: det bedste værktøj til at identificere γ-kilder.`,
          cap: `Skematisk germaniumdetektor. Skift til »Ikke kølet« for at se, hvorfor den skal holdes på −196 °C: varmen alene frigør ladninger og drukner signalet.`,
          points: [
            `Krystallen er en kæmpe diode koblet i spærreretningen: flere tusind volt fjerner alle frie ladninger. Der løber ingen strøm, før en γ-foton ankommer.`,
            `γ-fotonen giver sin energi til en elektron, som frigør <b>elektron-hul-par</b>: ét pr. 3 eV, altså omkring 220.000 for en γ-foton på 662 keV. Spændingen samler dem ind på en brøkdel af et mikrosekund.`,
            `Med så mange ladninger er de relative udsving meget små: energien kendes med cirka 1,5 keV ved 662 keV, tredive gange bedre end med NaI(Tl).`,
            `Germanium skal køles med flydende nitrogen (−196 °C) eller en elektrisk køler. Når krystallen er varm, frigør varmebevægelsen alene ladninger, og signalet forsvinder i støjen.`,
            `HPGe står for <i>high-purity germanium</i>: under ét fremmedatom pr. 10¹² germaniumatomer, et af de reneste materialer, der nogensinde er fremstillet.`,
            `Hver puls sorteres efter højde i en af flere tusind kanaler: det histogram er spektret.`
          ],
          fact: `Til måling af meget svage prøver bygges detektorerne af udvalgte materialer, afskærmes med gammelt bly og placeres nogle gange under mere end en kilometer klippe, i læ for den kosmiske stråling.`
        },
        aspec: {
          title: `α-detektoren og α-spektrometri`,
          lead: `α-partikler har også skarpt bestemte energier, som er særlige for hver kerne. Men næsten alt stopper dem: det kræver omhu at måle dem.`,
          cap: `Simuleret α-spektrum af naturligt uran med polonium-210. I luft mister partiklerne en varierende del af deres energi før detektoren, og toppene tværes ud.`,
          points: [
            `Detektoren er en tynd siliciumdiode koblet i spærreretningen, som en germaniumdetektor i miniformat, men den virker ved stuetemperatur. α-partiklen stopper i nogle få hundrededele millimeter silicium og frigør ét elektron-hul-par pr. 3,6 eV: over en million for en enkelt α-partikel.`,
            `Det ønskede grundstof skilles først kemisk fra og afsættes derefter som et ekstremt tyndt lag, så α-partiklerne ikke mister energi i selve kilden.`,
            `Kilde og detektor sidder over for hinanden i et vakuumkammer: ingen luft, intet energitab.`,
            `Hver top er én kerne: uran-238 ved 4,20 MeV, uran-234 ved 4,77 MeV, polonium-210 ved 5,30 MeV. De to urantoppe har samme areal: uran-234 nedstammer fra uran-238 og er i ligevægt med den.`,
            `Metoden er meget følsom, ned til en tusindedel becquerel, fordi detektoren næsten intet tæller, når der ikke er nogen kilde. Den bruges til plutonium, americium, uran, thorium og polonium.`
          ],
          fact: `Plutonium-239 og plutonium-240 udsender α-partikler med kun 12 keV's forskel (5,1566 og 5,1682 MeV). α-spektrometri kan ikke adskille dem: man angiver summen, eller man adskiller dem med et massespektrometer, som sorterer atomer efter masse.`
        },
        lsc: {
          title: `Væskescintillationstælling`,
          lead: `Nogle β-kilder, som tritium, udsender så svage elektroner, at de ikke engang slipper ud af prøven. Løsningen: læg detektoren ind i prøven.`,
          cap: `Væskescintillationstæller. Et henfald tælles kun, hvis begge fotomultiplikatorer ser lys i samme øjeblik. Nederst: β-spektret på en logaritmisk energiskala.`,
          points: [
            `Prøven blandes i et lille glas med en <b>scintillationsvæske</b>. Hver β-elektron opstår inde i væsken og afgiver hele sin energi til den: intet går tabt undervejs.`,
            `Væsken omdanner energien til et lillebitte lysglimt: kun nogle få snese fotoner for et tritiumhenfald.`,
            `To fotomultiplikatorer holder øje med glasset i mørke. En fotomultiplikator giver nogle gange signal af sig selv; et ægte henfald får begge til at reagere samtidig. Kun disse <b>koincidenser</b> tælles.`,
            `β-spektret er kontinuert, men den maksimale energi er forskellig: 18,6 keV for tritium, 156 keV for kulstof-14, 546 keV for strontium-90. Med energivinduer kan man skille dem ad.`,
            `Prøvens farve eller kemi kan absorbere en del af lyset: det kaldes <b>quenching</b>. Det måles og korrigeres for hver prøve.`,
            `Det er referencemetoden for tritium og kulstof-14, og den tæller også α-kilder med en effektivitet tæt på 100 %.`
          ],
          fact: `β-elektronerne fra tritium når under en hundrededel millimeter i vand. Intet vindue er tyndt nok til at lade dem slippe igennem: derfor tæller man dem indefra i væsken.`
        },
        ident: {
          title: `Identifikation af kerner ud fra γ-linjer`,
          lead: `Hver radioaktiv kerne udsender γ-stråling med sine egne energier. Mål toppenes energi, slå op i en tabel, og du ved, hvad prøven indeholder.`,
          cap: `Simuleret γ-spektrum af en jordprøve (logaritmisk skala), set med en NaI(Tl)-scintillator eller en germaniumdetektor.`,
          points: [
            `Tre trin: optag spektret, find energien af hver top, sammenlign med et bibliotek af kendte linjer.`,
            `Her: kalium-40 (1.461 keV), som findes naturligt i al jord; bly-214 (352 keV) og bismuth-214 (609 keV) fra urankæden; actinium-228 (911 keV) og thallium-208 (583 keV) fra thoriumkæden; og cæsium-137 (662 keV), som er menneskeskabt.`,
            `Med scintillatoren smelter linjerne ved 583, 609 og 662 keV sammen til én pukkel: umuligt at sige, hvad der er. Germanium skiller dem tydeligt ad.`,
            `En tops <b>energi</b> fortæller, hvilken kerne det er; dens <b>areal</b> giver sammen med detektorens effektivitet og måletiden aktiviteten i becquerel.`,
            `Kerner, der ikke udsender γ-stråling, afsløres nogle gange af deres døtre: uran-238 måles via thorium-234 eller, ved ligevægt, via bly-214 og bismuth-214.`
          ],
          fact: `Alle spektre viser en lille top ved 511 keV fra positronannihilation og ofte en top ved 1.461 keV: kalium-40 i væggenes beton.`
        },
        halflife: {
          title: `Identifikation ud fra halveringstiden`,
          lead: `Når energierne ikke er nok, hjælper tiden: hver radioaktiv kerne har sin egen halveringstid. Tæl med faste mellemrum, og se, hvor hurtigt tællehastigheden falder.`,
          cap: `Simuleret måling: tællinger i på hinanden følgende intervaller på 20 sekunder med usikkerheden ±√N, på logaritmisk skala. Hældningen af den tilpassede linje giver halveringstiden.`,
          points: [
            `På en logaritmisk skala bliver et eksponentielt henfald til en ret linje. Hældningen giver λ og dermed T½ = ln 2 / λ.`,
            `Hvert punkt har en usikkerhed på √N. Resultatet har derfor også en usikkerhed: en måling er altid en værdi <b>og</b> dens usikkerhed.`,
            `Her giver tilpasningen cirka 2,5 minutter: det er barium-137m, datteren af cæsium-137. Forsøget laves på mange gymnasier.`,
            `Tryk på »Kør igen«: punkterne ændrer sig, resultatet ændrer sig lidt, men er stadig foreneligt inden for usikkerheden. Sådan virker tilfældigheden i en måling.`,
            `For kerner med meget lang halveringstid er det håbløst at vente på henfald. Det er bedre at tælle selve atomerne med et massespektrometer.`
          ],
          fact: `Ét gram uran-238 indeholder 2,5×10²¹ atomer, men kun 12.400 af dem henfalder hvert sekund.`
        },
        icpoes: {
          title: `ICP-OES: grundstoffernes lys`,
          lead: `Ikke alt måles ved hjælp af kernestråling. Et plasma, der er lige så varmt som Solens overflade, får hvert grundstof til at lyse med sine egne farver.`,
          cap: `Princippet i optisk emissionsspektrometri med argonplasma (ICP-OES). De viste bølgelængder er virkelige linjer fra calcium, strontium, natrium og kalium.`,
          points: [
            `Prøven opløses og forstøves til en fin tåge i et <b>argonplasma</b> på 6.000 til 8.000 °C. Molekylerne slås i stykker, og atomerne exciteres.`,
            `Når atomerne falder til ro, udsender de lys ved bestemte bølgelængder, som er forskellige for hvert grundstof. Det er samme fysik som kernernes γ-linjer, men med elektronerne og med energier, der er en million gange mindre.`,
            `Et gitter spreder lyset ud som en regnbue, og en sensor måler hver linje. En linjes placering giver grundstoffet; dens styrke giver koncentrationen.`,
            `Metoden ser <b>grundstoffer</b>, ikke isotoper: den kan ikke skelne radioaktivt strontium-90 fra stabilt strontium.`,
            `I et radioaktivitetslaboratorium måler den kemien: en prøves sammensætning, eller hvor stor en del af et grundstof der har overlevet en kemisk separation. Man tilsætter for eksempel stabilt strontium fra start; det, der er tilbage til sidst, giver udbyttet.`
          ],
          fact: `Samme idé afslørede, hvad stjernerne består af. I 1868 så man en ukendt linje i Solens lys: et nyt grundstof, som fik navnet helium efter det græske ord for Solen, 27 år før det blev fundet på Jorden.`
        },
        icpms: {
          title: `ICP-MS: at tælle atomer ét for ét`,
          lead: `I stedet for at vente på, at kernerne henfalder, tæller et massespektrometer selve atomerne, sorteret efter masse. For langlivede kerner er det langt den mest følsomme metode.`,
          cap: `Princippet i massespektrometri med argonplasma (ICP-MS), indstillet på skift til de tre isotoper i naturligt uran. Nederst: massespektrum, logaritmisk skala.`,
          points: [
            `Man bruger det samme argonplasma, men denne gang til at <b>ionisere</b> atomerne: hvert atom mister en elektron og bliver til en elektrisk ladet ion.`,
            `Ionerne suges gennem to små kegler ind i vakuum og derefter ind i en <b>kvadrupol</b>: fire stave med svingende spændinger. Ved en given indstilling slipper kun ioner med én bestemt masse igennem; de andre kastes ud til siderne.`,
            `Ved udgangen tæller en detektor ionerne én for én. Ved at ændre indstillingen gennemløber man masserne: resultatet er et massespektrum.`,
            `Isotoper har forskellig masse og bliver derfor adskilt: uran-234, 235 og 238, eller plutonium-239 og 240, som α-spektrometri ikke kan skelne.`,
            `Begrænsninger: to forskellige kerner med samme massetal forveksles (for eksempel strontium-90 og zirconium-90), så kemien er stadig nødvendig. Og for kortlivede kerner er der for få atomer: her er det bedre at tælle henfald.`
          ],
          fact: `Tommelfingerregel: jo længere halveringstid, jo flere atomer er der for den samme aktivitet. Én becquerel uran-238 er 2×10¹⁷ atomer; én becquerel jod-131 er kun en million atomer.`
        }
      },
      quizLead: `Atten spørgsmål. Tag dig god tid.`,
      quiz: [
        { q: `Hvorfor er alle meget tunge kerner radioaktive?`, o: [`Den stærke kernekraft bliver svagere med alderen`, `Den elektriske frastødning mellem protonerne vokser hurtigere end tiltrækningen`, `De har ikke elektroner nok`], a: 1, e: `Hver proton frastøder alle de andre, mens hver nukleon kun holdes fast af sine naboer.` },
        { q: `Hvornår er en kerne radioaktiv?`, o: [`Når den er meget gammel`, `Når en omdannelse fører til en lavere samlet masse`, `Når den har flere neutroner end protoner`], a: 1, e: `Den tabte masse bliver til strålingens energi. Stabilt bly-208 har langt flere neutroner end protoner.` },
        { q: `Hvordan genkender man den kerne, der udsender γ-strålingen fra en prøve?`, o: [`På antallet af tællinger pr. sekund`, `På energien af linjerne i spektret`, `På detektorens farve`], a: 1, e: `Hver kerne har sine egne linjeenergier, som en stregkode. Tællehastigheden giver mængden.` },
        { q: `Hvilken detektor måler γ-energier mest præcist?`, o: [`En geigertæller`, `En NaI(Tl)-scintillator`, `En germaniumdetektor`], a: 2, e: `Germanium danner flest ladninger pr. MeV: den adskiller linjer, der kun ligger 0,2 % fra hinanden.` },
        { q: `Hvorfor tæller man tritium med væskescintillation?`, o: [`Dets β-elektroner er for svage til at komme gennem et vindue`, `Det udsender meget energirige γ-fotoner`, `Det er for radioaktivt til andre detektorer`], a: 0, e: `I scintillationsvæsken afgiver hver elektron hele sin energi uden at skulle igennem noget.` },
        { q: `Hvad tæller et ICP-MS-massespektrometer?`, o: [`Henfald`, `Lysfotoner`, `Atomer, sorteret efter masse`], a: 2, e: `Derfor er det uovertruffet til langlivede kerner, som sjældent henfalder.` }
      ]
    }
  };

  // Fifth batch: detectors in more depth (7 chapters), plus "going further" notes for the detector chapters
  const add4 = {
    fr: {
      ui: { sub: `Cours animé · environ 1 heure`, more: `Pour aller plus loin`, cRad: `Rayonnement`, cEn: `Mesure de l'énergie`, cUse: `Usages`, volt: `Tension sur le fil`, jvolt: `Tension inverse`, dist: `Distance source-détecteur`, rate: `Taux réel`, noShield: `Sans blindage`, shield: `Avec blindage` },
      parts: [`Le noyau et sa stabilité`, `Les désintégrations`, `La mécanique quantique`, `Les détecteurs`, `Mesurer juste`, `Identifier les noyaux`, `Énergie et usages`],
      cv: {
        grV: `tension`, grPulse: `taille de l'impulsion (échelle log)`, grNames: [`I · recombinaison`, `II · chambre d'ionisation`, `III · compteur proportionnel`, `IV · compteur Geiger-Müller`, `V · décharge continue`],
        jDep: `zone déplétée : volume sensible`, jFree: `charges libres`, jFrac: `zone déplétée`, jDet: `détectées (20 dernières)`, jOK: `charges collectées : impulsion`, jLost: `hors zone : charges perdues`,
        mcAmp: `impulsions amplifiées`, mcMeas: `hauteur mesurée`, mcCh: `canal`, mcSpec: `spectre : coups par canal`,
        efGeo: `géométrie`, efTot: `rendement total`, efEm: `émises`, efHit: `vers le détecteur`, efDet: `détectées`, efDist: `distance`,
        bgLead: `plomb`, bgWall: `rayonnement ambiant`, bgMu: `muon cosmique`, bgT: `durée`, bgSample: `échantillon`, bgBlank: `blanc`, bgNet: `net`, bgThr: `seuil`, bgYes: `Activité détectée`, bgNo: `Pas encore significatif`,
        dtTrue: `taux réel`, dtMeas: `mesuré`, dtLost: `perdus`, dtIdeal: `détecteur idéal`, dtAx: `taux réel (par seconde)`, dtAy: `taux mesuré`
      },
      more: {
        detect: [
          `Un tube Geiger contient un gaz noble avec un peu de vapeur d'alcool ou d'halogène, qui éteint la décharge après chaque coup.`,
          `Après chaque impulsion, le tube est aveugle pendant environ 100 microsecondes : c'est le temps mort. À fort taux de comptage, des coups sont perdus.`,
          `Une fenêtre de mica très mince laisse entrer les β, et les α seulement si elle est extrêmement fine. Pour les γ, le rendement est faible, de l'ordre de 1 % : le γ doit d'abord arracher un électron à la paroi du tube.`
        ],
        detectors: [
          `Les neutrons n'ont pas de charge et n'ionisent pas. On les détecte grâce à une réaction nucléaire qui produit des particules chargées, par exemple dans un tube rempli d'hélium 3 ou de trifluorure de bore.`,
          `Autres outils : les dosimètres thermoluminescents, qui stockent la dose et la restituent sous forme de lumière quand on les chauffe ; et les détecteurs de traces, qui gardent le chemin de chaque particule.`
        ],
        gasbeta: [
          `Le détecteur est plat et large, l'échantillon presque au contact de la fenêtre : près de la moitié des particules émises entrent dans le gaz (géométrie 2π).`,
          `La tension de travail est choisie sur un <b>palier</b>, où le taux de comptage ne change presque pas si la tension dérive.`,
          `Les β de faible énergie sont en partie absorbés dans l'échantillon lui-même et dans la fenêtre. Le rendement dépend donc de l'énergie β et de l'épaisseur du dépôt ; il est étalonné pour chaque noyau.`,
          `Bruit de fond typique d'un compteur bas niveau : quelques dixièmes de coup par minute en β, quelques coups par jour en α.`
        ],
        nai: [
          `Autres scintillateurs : le plastique (bon marché, très rapide, grandes surfaces, pour les β et les portiques), le bromure de lanthane LaBr₃ (pics deux fois plus fins que le NaI), le sulfure de zinc ZnS(Ag) en couche mince (pour les α), l'iodure de césium CsI.`,
          `L'éclair du NaI(Tl) dure environ 0,25 microseconde : le détecteur supporte des taux de comptage élevés.`,
          `Un photomultiplicateur est sensible à la température et aux champs magnétiques : la position des pics dérive et doit être contrôlée régulièrement avec une source de référence.`,
          `Dans un détecteur NaI « puits », l'échantillon est placé dans un trou du cristal, qui capte presque tous les γ émis.`
        ],
        hpge: [
          `Formes : <b>coaxial</b> (cylindre à trou central, usage général), <b>planaire</b> (disque mince, pour les basses énergies et les rayons X), <b>puits</b> (l'échantillon est à l'intérieur du cristal, pour les très petits échantillons).`,
          `Les cristaux de type p ont un contact extérieur épais qui absorbe les γ en dessous de 40 keV environ ; les cristaux de type n et les fenêtres minces en carbone ou en béryllium laissent entrer les basses énergies.`,
          `La taille s'exprime en <i>efficacité relative</i> : le taux de comptage à 1 332 keV comparé à celui d'un cristal NaI(Tl) standard de 7,6 cm. Les détecteurs courants vont de 20 % à plus de 100 %.`,
          `La qualité s'exprime par la largeur des pics (FWHM) : environ 1,8 à 2,0 keV à 1 332 keV, et moins de 1 keV à 122 keV.`,
          `Un <b>étalonnage en rendement</b>, avec un étalon d'activité connue dans la même géométrie que les échantillons, est nécessaire pour convertir les surfaces de pics en becquerels.`,
          `On n'applique jamais la haute tension sur un cristal chaud : le courant de fuite peut détruire le transistor d'entrée du préamplificateur.`
        ],
        aspec: [
          `Le détecteur habituel est un détecteur silicium à implantation ionique (PIPS), de 300 à 1 200 mm², avec une résolution d'environ 20 keV.`,
          `Un <b>traceur</b> est ajouté dès le début : une quantité connue d'un autre isotope du même élément (plutonium 242 pour le plutonium, uranium 232 pour l'uranium, polonium 209 pour le polonium). Son pic donne le rendement de toute la chimie, et aucun étalonnage en rendement séparé n'est nécessaire.`,
          `Les sources minces sont préparées par électrodéposition sur un disque d'acier ou par microprécipitation sur un filtre.`,
          `Le comptage dure plusieurs jours pour les échantillons très faibles. Les atomes fils de recul peuvent contaminer le détecteur ; une légère pression d'air et une petite tension sur la source l'évitent.`
        ],
        lsc: [
          `Rendements typiques : environ 25 à 60 % pour le tritium (selon l'affaiblissement lumineux), environ 95 % pour le carbone 14, près de 100 % pour les émetteurs α.`,
          `La correction d'affaiblissement utilise une source γ externe que l'appareil approche du flacon : la forme du spectre obtenu indique la part de lumière perdue.`,
          `Avec trois photomultiplicateurs au lieu de deux, le rapport des coïncidences triples aux doubles donne directement le rendement, sans étalon (méthode RCTD).`,
          `Les impulsions α et β n'ont pas la même durée dans le liquide : l'analyse de forme les trie, et l'on mesure les deux dans un même échantillon.`,
          `Les émetteurs β énergétiques, comme le couple strontium 90 / yttrium 90, peuvent même être comptés dans de l'eau pure, grâce à la faible lumière Tcherenkov qu'ils produisent.`
        ]
      },
      ch: {
        gasregions: {
          title: `Un tube à gaz, trois détecteurs`,
          lead: `Le même tube rempli de gaz se comporte de façon totalement différente selon la tension appliquée sur son fil. En montant la tension, on passe de la chambre d'ionisation au compteur proportionnel, puis au compteur Geiger.`,
          cap: `À gauche : ce qui se passe dans le tube quand une particule le traverse. À droite : la taille de l'impulsion en fonction de la tension, pour une particule α (beaucoup de paires d'ions) et une particule β (peu). Courbes schématiques.`,
          points: [
            `<b>Tension trop faible</b> : électrons et ions dérivent lentement et beaucoup se recombinent avant d'être collectés. Une partie du signal est perdue.`,
            `<b>Chambre d'ionisation</b> : toutes les charges sont collectées, sans multiplication. Le signal est minuscule mais exactement proportionnel à l'énergie déposée. Elle sert à mesurer les débits de dose et à étalonner les sources radioactives.`,
            `<b>Compteur proportionnel</b> : près du fil, chaque électron déclenche une avalanche. Le signal est multiplié par 100 à 10 000 et reste proportionnel à l'ionisation de départ : on distingue α et β.`,
            `<b>Compteur Geiger-Müller</b> : l'avalanche se propage tout le long du fil. Toutes les impulsions sont énormes et identiques, quelle que soit la particule : très facile à compter, mais l'information sur l'énergie est perdue.`,
            `<b>Encore plus haut</b> : le gaz se décharge en continu et le tube est endommagé.`
          ],
          fact: `Hans Geiger a construit son premier compteur en 1908 dans le laboratoire de Rutherford, pour compter les particules α une à une. Le tube moderne, mis au point avec son étudiant Walther Müller en 1928, se vend encore presque inchangé.`
        },
        junction: {
          title: `Au cœur d'un détecteur semi-conducteur`,
          lead: `Un détecteur au germanium ou au silicium est une diode. Branchée « à l'envers », elle ne conduit rien, et c'est exactement ce qui en fait un détecteur.`,
          cap: `Diode semi-conductrice sous tension inverse (schéma). Seules les particules qui interagissent dans la zone vidée de ses charges libres donnent un signal. Déplace le curseur pour changer la tension.`,
          points: [
            `Un semi-conducteur contient quelques charges libres : des électrons, et des « trous » qui se comportent comme des charges positives. Elles masqueraient le minuscule signal d'une particule.`,
            `Dans une diode branchée en inverse, la tension repousse les charges libres loin de la jonction. Il apparaît une <b>zone déplétée</b>, sans charges libres mais avec un fort champ électrique : c'est le volume sensible.`,
            `La zone déplétée s'étend avec la tension, et d'autant plus que le cristal est pur. Avec du germanium ultra-pur elle atteint plusieurs centimètres : assez pour arrêter des γ.`,
            `Dans la zone déplétée, une particule libère des paires électron-trou. Le champ les sépare et les envoie vers les deux contacts : une impulsion. En dehors, les paires se recombinent et l'on ne voit rien.`,
            `Une particule dépense en moyenne environ 3 eV pour libérer une paire dans le germanium et 3,6 eV dans le silicium. Comme la bande interdite du germanium est plus étroite (0,67 eV contre 1,12 eV pour le silicium), la chaleur ambiante suffit à y libérer des charges : d'où le refroidissement. Le silicium fonctionne à température ambiante, mais il est trop léger pour arrêter les γ : on l'utilise pour les α, les β et les rayons X.`
          ],
          fact: `La même diode de silicium branchée en inverse, répétée des millions de fois, forme le capteur d'un appareil photo numérique. Elle détecte les photons de lumière comme un détecteur α détecte les particules α.`
        },
        choose: {
          title: `Quel détecteur pour quelle mesure ?`,
          lead: `Aucun détecteur ne sait tout faire. Le choix dépend du rayonnement, du besoin de connaître l'énergie, et de la quantité à mesurer.`,
          cards: [
            [`Compteur Geiger`, `α (fenêtre mince), β, γ (faible rendement)`, `Non`, `Recherche de contamination, contrôles rapides, enseignement`],
            [`Chambre d'ionisation`, `γ, X, β`, `Non (mesure un courant)`, `Débit de dose ; étalonnage des sources radioactives`],
            [`Compteur proportionnel à gaz`, `α et β, distingués`, `Presque pas`, `Comptage d'échantillons faibles après chimie : strontium 90, α/β global`],
            [`Scintillateur NaI(Tl)`, `γ`, `Oui, grossière (7 %)`, `Mesures de terrain, portiques, tri rapide`],
            [`Détecteur au germanium (HPGe)`, `γ et X`, `Oui, très fine (0,2 %)`, `Identifier et quantifier les émetteurs γ dans tout échantillon`],
            [`Détecteur α au silicium`, `α`, `Oui (environ 20 keV)`, `Plutonium, américium, uranium, polonium après chimie`],
            [`Scintillation liquide`, `β, même très faibles ; α`, `Oui, grossière`, `Tritium, carbone 14, strontium 90, radon dans l'eau`],
            [`ICP-OES`, `Aucun : mesure la lumière des atomes`, `—`, `Éléments chimiques, rendement d'une séparation`],
            [`ICP-MS`, `Aucun : compte les atomes`, `Trie selon la masse`, `Noyaux à vie longue : uranium, thorium, plutonium, technétium 99`]
          ],
          points: [
            `On en combine souvent plusieurs : d'abord la spectrométrie γ, qui ne demande aucune chimie ; puis une séparation chimique et une mesure α, β ou de masse pour ce que les γ ne montrent pas.`,
            `Plus un détecteur donne d'information sur l'énergie, plus on peut mesurer de noyaux à la fois dans le même échantillon.`
          ],
          fact: `Un laboratoire de mesure de la radioactivité dans l'environnement utilise tous ces appareils. Un seul échantillon de sol ou d'eau de mer peut passer par quatre ou cinq d'entre eux.`
        },
        mca: {
          title: `Des impulsions au spectre`,
          lead: `Un spectromètre ne voit pas des énergies : il voit des impulsions électriques de hauteurs différentes. Un analyseur mesure chacune d'elles et la range dans un canal.`,
          cap: `Chaque impulsion est mesurée et ajoutée au canal qui correspond à sa hauteur. Ici 32 canaux ; un vrai analyseur en a des milliers.`,
          points: [
            `Préamplificateur et amplificateur transforment la petite charge venue du détecteur en une impulsion propre, dont la <b>hauteur est proportionnelle à l'énergie</b> déposée.`,
            `L'analyseur convertit chaque hauteur en un nombre, le <b>canal</b>, et ajoute un coup dans ce canal. Après des milliers d'impulsions, l'histogramme des canaux est le spectre.`,
            `<b>Étalonnage en énergie</b> : on mesure des sources aux raies bien connues (césium 137 à 662 keV, cobalt 60 à 1 173 et 1 332 keV, europium 152…). On en tire la relation entre canal et énergie, presque une droite.`,
            `La même chaîne sert à tous les spectromètres : germanium, NaI(Tl), détecteur α au silicium, scintillation liquide.`,
            `Aujourd'hui les impulsions sont souvent numérisées directement et traitées par calcul, mais le principe reste le même.`
          ],
          fact: `Un spectre au germanium compte en général 8 192 ou 16 384 canaux, larges chacun d'un quart de keV environ.`
        },
        effic: {
          title: `Le rendement : que voit vraiment le détecteur ?`,
          lead: `Une source émet dans toutes les directions et le détecteur n'en capte qu'une partie. Pour passer d'un taux de comptage à une activité, il faut savoir laquelle.`,
          cap: `Source ponctuelle devant un détecteur de 6 cm de diamètre. La part géométrique est calculée exactement ; on suppose ici que 45 % des particules qui entrent sont détectées.`,
          points: [
            `<b>Géométrie</b> : seules les particules qui partent vers le détecteur peuvent être comptées. Deux fois plus loin, environ quatre fois moins.`,
            `<b>Rendement intrinsèque</b> : une particule qui entre n'est pas toujours détectée. Un γ peut traverser le cristal sans interagir, d'autant plus facilement que son énergie est élevée.`,
            `<b>Pertes en route</b> : absorption dans l'échantillon lui-même, dans l'air, dans la fenêtre du détecteur. Elles sont décisives pour les α et les β faibles.`,
            `Activité = taux de comptage ÷ (rendement × probabilité que le noyau émette ce rayonnement). Pour le césium 137, 85 γ de 662 keV sont émis pour 100 désintégrations.`,
            `En pratique, le rendement se mesure avec un <b>étalon</b> : une source d'activité connue, de même forme et de même matière que les échantillons. Une mesure ne vaut que ce que vaut son étalonnage.`
          ],
          fact: `Pour les gros échantillons d'environnement, un bécher de Marinelli enveloppe le détecteur avec l'échantillon, afin d'amener le plus de matière possible près du cristal.`
        },
        background: {
          title: `Bruit de fond et limite de détection`,
          lead: `Un détecteur compte même sans échantillon : radioactivité naturelle des murs, de l'air, du détecteur lui-même, et rayons cosmiques. Un échantillon faible doit se distinguer de ce bruit de fond.`,
          cap: `Mesure simulée d'un échantillon faible (0,15 coup par seconde) et d'un blanc, avec et sans blindage. Une seconde d'animation représente 20 secondes de comptage.`,
          points: [
            `On fait toujours deux mesures : l'échantillon, et un <b>blanc</b> (sans échantillon). La différence est le signal net.`,
            `Les deux comptages fluctuent (√N). On ne croit le signal net que s'il dépasse nettement les fluctuations du bruit de fond : c'est le <b>seuil de décision</b>.`,
            `Réduire le bruit de fond est le meilleur moyen de voir les petites activités : blindage de plomb (5 à 15 cm), matériaux choisis pour leur pureté, radon chassé par de l'azote.`,
            `Les muons cosmiques traversent le plomb. On les élimine avec un second détecteur qui se déclenche en même temps (anticoïncidence), ou en s'installant sous terre.`,
            `Compter plus longtemps aide aussi : l'incertitude diminue comme la racine carrée du temps. Quatre fois plus longtemps pour une incertitude deux fois plus petite.`
          ],
          fact: `Le plomb lui-même contient du plomb 210 radioactif (demi-vie 22 ans). Les meilleurs blindages utilisent du plomb vieux de plusieurs siècles, parfois récupéré dans des épaves romaines, où il a eu le temps de disparaître.`
        },
        deadtime: {
          title: `Trop de coups : le temps mort`,
          lead: `Après chaque impulsion, un détecteur a besoin d'un instant pour récupérer. Une particule qui arrive pendant ce temps mort est perdue. À fort taux de comptage, le détecteur sous-estime.`,
          cap: `Arrivées aléatoires de particules sur un détecteur dont le temps mort vaut 100 microsecondes, valeur typique d'un compteur Geiger. Traits noirs : comptées. Traits rouges : perdues.`,
          points: [
            `Les arrivées sont aléatoires : même à un taux moyen modéré, deux particules arrivent parfois très près l'une de l'autre.`,
            `Pour un temps mort non paralysable τ et un taux mesuré m, le taux réel vaut n = m / (1 − m·τ). L'appareil applique cette correction.`,
            `Temps morts typiques : environ 100 microsecondes pour un tube Geiger, quelques microsecondes pour un compteur proportionnel ou un spectromètre.`,
            `En spectrométrie, deux impulsions qui se chevauchent s'additionnent et tombent au mauvais endroit du spectre : c'est l'<b>empilement</b>.`,
            `La règle pratique : éloigner ou diluer une source trop forte, plutôt que de se fier à une grosse correction.`
          ],
          fact: `Dans un champ très intense, un tube Geiger se comporte comme un détecteur paralysable : chaque nouvelle arrivée prolonge le temps mort, si bien qu'il peut saturer et n'indiquer presque rien. Les appareils modernes le détectent et affichent une alarme de surcharge.`
        }
      },
      quizLead: `Vingt questions. Prends ton temps.`,
      quiz: [
        { q: `Dans quel régime toutes les impulsions d'un tube à gaz ont-elles la même taille ?`, o: [`Chambre d'ionisation`, `Compteur proportionnel`, `Compteur Geiger-Müller`], a: 2, e: `L'avalanche envahit tout le fil : on compte très facilement, mais on ne distingue plus α et β.` },
        { q: `Pourquoi mesure-t-on toujours un « blanc », sans échantillon ?`, o: [`Pour refroidir le détecteur`, `Pour connaître le bruit de fond et le soustraire`, `Pour régler la haute tension`], a: 1, e: `Le signal net est la différence entre l'échantillon et le blanc, avec son incertitude.` }
      ]
    },
    en: {
      ui: { sub: `Animated course · about 1 hour`, more: `Going further`, cRad: `Radiation`, cEn: `Energy measurement`, cUse: `Used for`, volt: `Voltage on the wire`, jvolt: `Reverse voltage`, dist: `Source–detector distance`, rate: `True rate`, noShield: `No shielding`, shield: `With shielding` },
      parts: [`The nucleus and its stability`, `Decays`, `Quantum mechanics`, `Detectors`, `Measuring properly`, `Identifying nuclei`, `Energy and uses`],
      cv: {
        grV: `voltage`, grPulse: `pulse size (log scale)`, grNames: [`I · recombination`, `II · ionisation chamber`, `III · proportional counter`, `IV · Geiger–Müller counter`, `V · continuous discharge`],
        jDep: `depleted zone: sensitive volume`, jFree: `free charges`, jFrac: `depleted zone`, jDet: `detected (last 20)`, jOK: `charges collected: a pulse`, jLost: `outside the zone: charges lost`,
        mcAmp: `amplified pulses`, mcMeas: `measured height`, mcCh: `channel`, mcSpec: `spectrum: counts per channel`,
        efGeo: `geometry`, efTot: `total efficiency`, efEm: `emitted`, efHit: `towards the detector`, efDet: `detected`, efDist: `distance`,
        bgLead: `lead`, bgWall: `ambient radiation`, bgMu: `cosmic muon`, bgT: `time`, bgSample: `sample`, bgBlank: `blank`, bgNet: `net`, bgThr: `threshold`, bgYes: `Activity detected`, bgNo: `Not significant yet`,
        dtTrue: `true rate`, dtMeas: `measured`, dtLost: `lost`, dtIdeal: `ideal detector`, dtAx: `true rate (per second)`, dtAy: `measured rate`
      },
      more: {
        detect: [
          `A Geiger tube contains a noble gas with a little alcohol or halogen vapour, which puts out the discharge after each count.`,
          `After each pulse the tube is blind for about 100 microseconds: this is the dead time. At high counting rates, counts are lost.`,
          `A very thin mica window lets β particles in, and α particles only if it is extremely thin. For γ rays the efficiency is low, around 1 %: the γ ray must first knock an electron out of the tube wall.`
        ],
        detectors: [
          `Neutrons have no charge and do not ionise. They are detected through a nuclear reaction that produces charged particles, for example in a tube filled with helium-3 or boron trifluoride.`,
          `Other tools: thermoluminescent dosimeters, which store the dose and give it back as light when heated; and track detectors, which keep the path of each particle.`
        ],
        gasbeta: [
          `The detector is flat and wide, with the sample almost touching the window: nearly half of the emitted particles enter the gas (2π geometry).`,
          `The working voltage is chosen on a <b>plateau</b>, where the counting rate hardly changes if the voltage drifts.`,
          `Low-energy β particles are partly absorbed in the sample itself and in the window. The efficiency therefore depends on the β energy and on the thickness of the deposit; it is calibrated for each nucleus.`,
          `Typical background of a low-level counter: a few tenths of a count per minute for β, a few counts per day for α.`
        ],
        nai: [
          `Other scintillators: plastic (cheap, very fast, large areas, for β particles and portal monitors), lanthanum bromide LaBr₃ (peaks twice as narrow as NaI), zinc sulphide ZnS(Ag) in a thin layer (for α particles), caesium iodide CsI.`,
          `The flash of NaI(Tl) lasts about 0.25 microsecond: the detector copes with high counting rates.`,
          `A photomultiplier is sensitive to temperature and to magnetic fields: the position of the peaks drifts and must be checked regularly with a reference source.`,
          `In a NaI "well" detector, the sample sits in a hole in the crystal, which catches nearly all the γ rays emitted.`
        ],
        hpge: [
          `Shapes: <b>coaxial</b> (a cylinder with a central hole, general use), <b>planar</b> (a thin disc, for low energies and X-rays), <b>well</b> (the sample is inside the crystal, for very small samples).`,
          `p-type crystals have a thick outer contact that absorbs γ rays below about 40 keV; n-type crystals and thin carbon or beryllium windows let low energies in.`,
          `Size is given as <i>relative efficiency</i>: the counting rate at 1,332 keV compared with that of a standard 7.6 cm NaI(Tl) crystal. Common detectors range from 20 % to more than 100 %.`,
          `Quality is given by the width of the peaks (FWHM): about 1.8 to 2.0 keV at 1,332 keV, and less than 1 keV at 122 keV.`,
          `An <b>efficiency calibration</b>, with a standard of known activity in the same geometry as the samples, is needed to convert peak areas into becquerels.`,
          `High voltage is never applied to a warm crystal: the leakage current can destroy the input transistor of the preamplifier.`
        ],
        aspec: [
          `The usual detector is an ion-implanted silicon detector (PIPS), 300 to 1,200 mm² in area, with a resolution of about 20 keV.`,
          `A <b>tracer</b> is added at the very start: a known amount of another isotope of the same element (plutonium-242 for plutonium, uranium-232 for uranium, polonium-209 for polonium). Its peak gives the yield of the whole chemistry, and no separate efficiency calibration is needed.`,
          `Thin sources are prepared by electrodeposition on a steel disc or by micro-precipitation on a filter.`,
          `Counting takes several days for very weak samples. Recoiling daughter atoms can contaminate the detector; a slight air pressure and a small voltage on the source prevent it.`
        ],
        lsc: [
          `Typical efficiencies: about 25 to 60 % for tritium (depending on quenching), about 95 % for carbon-14, nearly 100 % for α emitters.`,
          `Quench correction uses an external γ source that the instrument brings close to the vial: the shape of the spectrum obtained tells how much light is being lost.`,
          `With three photomultipliers instead of two, the ratio of triple to double coincidences gives the efficiency directly, without a standard (TDCR method).`,
          `α and β pulses do not last the same time in the liquid: pulse-shape analysis sorts them, and both are measured in the same sample.`,
          `Energetic β emitters, such as the strontium-90 / yttrium-90 pair, can even be counted in plain water, through the faint Cherenkov light they produce.`
        ]
      },
      ch: {
        gasregions: {
          title: `One gas tube, three detectors`,
          lead: `The same gas-filled tube behaves completely differently depending on the voltage applied to its wire. Raising the voltage takes you from the ionisation chamber to the proportional counter, then to the Geiger counter.`,
          cap: `Left: what happens in the tube when a particle crosses it. Right: the size of the pulse against the voltage, for an α particle (many ion pairs) and a β particle (few). Schematic curves.`,
          points: [
            `<b>Voltage too low</b>: electrons and ions drift slowly and many recombine before being collected. Part of the signal is lost.`,
            `<b>Ionisation chamber</b>: all the charges are collected, with no multiplication. The signal is tiny but exactly proportional to the energy deposited. It is used to measure dose rates and to calibrate radioactive sources.`,
            `<b>Proportional counter</b>: near the wire each electron triggers an avalanche. The signal is multiplied by 100 to 10,000 and stays proportional to the initial ionisation: α and β can be told apart.`,
            `<b>Geiger–Müller counter</b>: the avalanche spreads all along the wire. All pulses are huge and identical, whatever the particle: very easy to count, but the energy information is lost.`,
            `<b>Higher still</b>: the gas discharges continuously and the tube is damaged.`
          ],
          fact: `Hans Geiger built his first counter in 1908 in Rutherford's laboratory, to count α particles one by one. The modern tube, developed with his student Walther Müller in 1928, is still sold almost unchanged.`
        },
        junction: {
          title: `Inside a semiconductor detector`,
          lead: `A germanium or silicon detector is a diode. Connected "the wrong way round", it conducts nothing, and that is exactly what makes it a detector.`,
          cap: `A semiconductor diode under reverse voltage (schematic). Only the particles that interact in the zone emptied of its free charges give a signal. Move the slider to change the voltage.`,
          points: [
            `A semiconductor contains a few free charges: electrons, and "holes" that behave like positive charges. They would hide the tiny signal of a particle.`,
            `In a diode connected in reverse, the voltage pushes the free charges away from the junction. A <b>depleted zone</b> appears, with no free charges but a strong electric field: this is the sensitive volume.`,
            `The depleted zone grows with the voltage, and all the more when the crystal is pure. With ultra-pure germanium it reaches several centimetres: enough to stop γ rays.`,
            `In the depleted zone, a particle frees electron–hole pairs. The field separates them and sends them to the two contacts: a pulse. Outside it, the pairs recombine and nothing is seen.`,
            `A particle needs about 3 eV on average to free a pair in germanium and 3.6 eV in silicon. Because germanium has a smaller band gap (0.67 eV vs 1.12 eV in silicon), room-temperature heat alone frees charges in it: hence the cooling. Silicon works at room temperature, but it is too light to stop γ rays: it is used for α particles, β particles and X-rays.`
          ],
          fact: `The same reverse-biased silicon diode, repeated millions of times, makes the sensor of a digital camera. It detects photons of light the way an α detector detects α particles.`
        },
        choose: {
          title: `Which detector for which measurement?`,
          lead: `No detector can do everything. The choice depends on the radiation, on whether the energy is needed, and on the amount to be measured.`,
          cards: [
            [`Geiger counter`, `α (thin window), β, γ (low efficiency)`, `No`, `Searching for contamination, quick checks, teaching`],
            [`Ionisation chamber`, `γ, X, β`, `No (measures a current)`, `Dose rate; calibrating radioactive sources`],
            [`Gas proportional counter`, `α and β, told apart`, `Hardly`, `Counting weak samples after chemistry: strontium-90, gross α/β`],
            [`NaI(Tl) scintillator`, `γ`, `Yes, coarse (7 %)`, `Field measurements, portal monitors, fast screening`],
            [`Germanium detector (HPGe)`, `γ and X`, `Yes, very fine (0.2 %)`, `Identifying and quantifying γ emitters in any sample`],
            [`Silicon α detector`, `α`, `Yes (about 20 keV)`, `Plutonium, americium, uranium, polonium after chemistry`],
            [`Liquid scintillation`, `β, even very weak ones; α`, `Yes, coarse`, `Tritium, carbon-14, strontium-90, radon in water`],
            [`ICP-OES`, `None: measures light from atoms`, `—`, `Chemical elements, yield of a separation`],
            [`ICP-MS`, `None: counts atoms`, `Sorts by mass`, `Long-lived nuclei: uranium, thorium, plutonium, technetium-99`]
          ],
          points: [
            `Several are often combined: first γ spectrometry, which needs no chemistry; then a chemical separation and an α, β or mass measurement for what γ rays do not show.`,
            `The more energy information a detector gives, the more nuclei can be measured at once in the same sample.`
          ],
          fact: `A laboratory that measures radioactivity in the environment uses all of these instruments. A single sample of soil or sea water may go through four or five of them.`
        },
        mca: {
          title: `From pulses to a spectrum`,
          lead: `A spectrometer does not see energies: it sees electrical pulses of different heights. An analyser measures each one and puts it in a channel.`,
          cap: `Each pulse is measured and added to the channel that matches its height. Here 32 channels; a real analyser has thousands.`,
          points: [
            `Preamplifier and amplifier turn the small charge from the detector into a clean pulse whose <b>height is proportional to the energy</b> deposited.`,
            `The analyser converts each height into a number, the <b>channel</b>, and adds one count to that channel. After thousands of pulses, the histogram of the channels is the spectrum.`,
            `<b>Energy calibration</b>: sources with well-known lines are measured (caesium-137 at 662 keV, cobalt-60 at 1,173 and 1,332 keV, europium-152…). This gives the relation between channel and energy, almost a straight line.`,
            `The same chain serves all spectrometers: germanium, NaI(Tl), silicon α detector, liquid scintillation.`,
            `Today pulses are often digitised directly and processed by calculation, but the principle is the same.`
          ],
          fact: `A germanium spectrum usually has 8,192 or 16,384 channels, each about a quarter of a keV wide.`
        },
        effic: {
          title: `Efficiency: what does the detector really see?`,
          lead: `A source emits in all directions and the detector only catches part of it. To go from a counting rate to an activity, you have to know which part.`,
          cap: `A point source in front of a detector 6 cm in diameter. The geometric part is calculated exactly; here 45 % of the particles that enter are assumed to be detected.`,
          points: [
            `<b>Geometry</b>: only particles that leave towards the detector can be counted. Twice as far away, about four times fewer.`,
            `<b>Intrinsic efficiency</b>: a particle that enters is not always detected. A γ ray can cross the crystal without interacting, all the more easily when its energy is high.`,
            `<b>Losses on the way</b>: absorption in the sample itself, in the air, in the detector window. They are decisive for α particles and weak β particles.`,
            `Activity = counting rate ÷ (efficiency × probability that the nucleus emits this radiation). For caesium-137, 85 γ rays of 662 keV are emitted per 100 decays.`,
            `In practice the efficiency is measured with a <b>standard</b>: a source of known activity, with the same shape and material as the samples. A measurement is only as good as its calibration.`
          ],
          fact: `For large environmental samples, a Marinelli beaker wraps the sample around the detector, to bring as much material as possible close to the crystal.`
        },
        background: {
          title: `Background and detection limit`,
          lead: `A detector counts even with no sample: natural radioactivity of the walls, the air and the detector itself, and cosmic rays. A weak sample has to stand out from this background.`,
          cap: `Simulated measurement of a weak sample (0.15 counts per second) and of a blank, with and without shielding. One second of animation is 20 seconds of counting.`,
          points: [
            `Two measurements are always made: the sample, and a <b>blank</b> (no sample). The difference is the net signal.`,
            `Both counts fluctuate (√N). The net signal is only believed if it clearly exceeds the fluctuations of the background: this is the <b>decision threshold</b>.`,
            `Lowering the background is the best way to see small activities: lead shielding (5 to 15 cm), materials chosen for their purity, radon flushed out with nitrogen.`,
            `Cosmic muons go through lead. They are removed with a second detector that fires at the same time (anticoincidence), or by going underground.`,
            `Counting longer helps too: the uncertainty decreases as the square root of the time. Four times longer for an uncertainty twice as small.`
          ],
          fact: `Lead itself contains radioactive lead-210 (half-life 22 years). The best shields use lead several centuries old, sometimes recovered from Roman shipwrecks, in which it has had time to disappear.`
        },
        deadtime: {
          title: `Too many counts: dead time`,
          lead: `After each pulse a detector needs a moment to recover. A particle that arrives during this dead time is lost. At high counting rates the detector under-counts.`,
          cap: `Random arrivals of particles on a detector with a dead time of 100 microseconds, typical of a Geiger counter. Dark lines: counted. Red lines: lost.`,
          points: [
            `Arrivals are random: even at a moderate average rate, two particles sometimes arrive very close together.`,
            `For a non-paralysable dead time τ and a measured rate m, the true rate is n = m / (1 − m·τ). The instrument applies this correction.`,
            `Typical dead times: about 100 microseconds for a Geiger tube, a few microseconds for a proportional counter or a spectrometer.`,
            `In spectrometry, two pulses that overlap add up and land in the wrong place in the spectrum: this is <b>pile-up</b>.`,
            `The practical rule: move a strong source away or dilute it, rather than trust a large correction.`
          ],
          fact: `In a very intense field a Geiger tube behaves as a paralysable detector: each new arrival extends the dead time, so it can saturate and read almost nothing. Modern instruments detect this and show an overload alarm.`
        }
      },
      quizLead: `Twenty questions. Take your time.`,
      quiz: [
        { q: `In which mode do all the pulses of a gas tube have the same size?`, o: [`Ionisation chamber`, `Proportional counter`, `Geiger–Müller counter`], a: 2, e: `The avalanche fills the whole wire: counting is very easy, but α and β can no longer be told apart.` },
        { q: `Why is a "blank", with no sample, always measured?`, o: [`To cool the detector`, `To know the background and subtract it`, `To set the high voltage`], a: 1, e: `The net signal is the difference between sample and blank, with its uncertainty.` }
      ]
    },
    da: {
      ui: { sub: `Animeret kursus · cirka 1 time`, more: `Mere i dybden`, cRad: `Stråling`, cEn: `Energimåling`, cUse: `Bruges til`, volt: `Spænding på tråden`, jvolt: `Spænding i spærreretningen`, dist: `Afstand kilde–detektor`, rate: `Sand tællehastighed`, noShield: `Uden afskærmning`, shield: `Med afskærmning` },
      parts: [`Kernen og dens stabilitet`, `Henfald`, `Kvantemekanik`, `Detektorer`, `At måle rigtigt`, `Identifikation af kerner`, `Energi og anvendelser`],
      cv: {
        grV: `spænding`, grPulse: `pulsens størrelse (log-skala)`, grNames: [`I · rekombination`, `II · ionkammer`, `III · proportionaltæller`, `IV · Geiger-Müller-tæller`, `V · vedvarende udladning`],
        jDep: `udtømt zone: følsomt volumen`, jFree: `frie ladninger`, jFrac: `udtømt zone`, jDet: `registreret (seneste 20)`, jOK: `ladninger indsamlet: en puls`, jLost: `uden for zonen: ladninger tabt`,
        mcAmp: `forstærkede pulser`, mcMeas: `målt højde`, mcCh: `kanal`, mcSpec: `spektrum: tællinger pr. kanal`,
        efGeo: `geometri`, efTot: `samlet effektivitet`, efEm: `udsendt`, efHit: `mod detektoren`, efDet: `registreret`, efDist: `afstand`,
        bgLead: `bly`, bgWall: `stråling fra omgivelserne`, bgMu: `kosmisk myon`, bgT: `tid`, bgSample: `prøve`, bgBlank: `blindprøve`, bgNet: `netto`, bgThr: `tærskel`, bgYes: `Aktivitet påvist`, bgNo: `Endnu ikke signifikant`,
        dtTrue: `sand hastighed`, dtMeas: `målt`, dtLost: `tabt`, dtIdeal: `ideel detektor`, dtAx: `sand tællehastighed (pr. sekund)`, dtAy: `målt tællehastighed`
      },
      more: {
        detect: [
          `Et geigerrør indeholder en ædelgas med lidt alkohol- eller halogendamp, som slukker udladningen efter hver tælling.`,
          `Efter hver puls er røret blindt i omkring 100 mikrosekunder: det er dødtiden. Ved høje tællehastigheder går tællinger tabt.`,
          `Et meget tyndt glimmervindue lader β-partikler slippe ind, og α-partikler kun, hvis det er ekstremt tyndt. For γ-stråling er effektiviteten lav, omkring 1 %: γ-fotonen skal først slå en elektron løs fra rørets væg.`
        ],
        detectors: [
          `Neutroner har ingen ladning og ioniserer ikke. De påvises gennem en kernereaktion, der danner ladede partikler, for eksempel i et rør fyldt med helium-3 eller bortrifluorid.`,
          `Andre redskaber: termoluminescensdosimetre, som gemmer dosis og afgiver den som lys, når de varmes op; og spordetektorer, som bevarer hver partikels bane.`
        ],
        gasbeta: [
          `Detektoren er flad og bred, og prøven ligger næsten helt op ad vinduet: knap halvdelen af de udsendte partikler kommer ind i gassen (2π-geometri).`,
          `Arbejdsspændingen vælges på et <b>plateau</b>, hvor tællehastigheden næsten ikke ændrer sig, hvis spændingen driver.`,
          `β-partikler med lav energi absorberes delvis i selve prøven og i vinduet. Effektiviteten afhænger derfor af β-energien og af lagets tykkelse; den kalibreres for hver kerne.`,
          `Typisk baggrund i en lavniveautæller: nogle få tiendedele tællinger pr. minut for β, nogle få tællinger pr. døgn for α.`
        ],
        nai: [
          `Andre scintillatorer: plast (billig, meget hurtig, store flader, til β-partikler og portalmonitorer), lanthanbromid LaBr₃ (toppe, der er halvt så brede som med NaI), zinksulfid ZnS(Ag) i et tyndt lag (til α-partikler), cæsiumiodid CsI.`,
          `Lysglimtet i NaI(Tl) varer omkring 0,25 mikrosekund: detektoren kan klare høje tællehastigheder.`,
          `En fotomultiplikator er følsom over for temperatur og magnetfelter: toppenes placering driver og skal jævnligt kontrolleres med en referencekilde.`,
          `I en NaI-»brønddetektor« sidder prøven i et hul i krystallen, som fanger næsten al den udsendte γ-stråling.`
        ],
        hpge: [
          `Former: <b>koaksial</b> (cylinder med et hul i midten, til almindelig brug), <b>planar</b> (en tynd skive, til lave energier og røntgenstråling), <b>brønd</b> (prøven sidder inde i krystallen, til meget små prøver).`,
          `p-type-krystaller har en tyk ydre kontakt, som absorberer γ-stråling under cirka 40 keV; n-type-krystaller og tynde vinduer af kulstof eller beryllium lader lave energier slippe ind.`,
          `Størrelsen angives som <i>relativ effektivitet</i>: tællehastigheden ved 1.332 keV sammenlignet med en standard NaI(Tl)-krystal på 7,6 cm. Almindelige detektorer ligger fra 20 % til over 100 %.`,
          `Kvaliteten angives ved toppenes bredde (FWHM): omkring 1,8 til 2,0 keV ved 1.332 keV og under 1 keV ved 122 keV.`,
          `En <b>effektivitetskalibrering</b> med en standard med kendt aktivitet i samme geometri som prøverne er nødvendig for at omregne topareal til becquerel.`,
          `Man sætter aldrig højspænding på en varm krystal: lækstrømmen kan ødelægge forforstærkerens indgangstransistor.`
        ],
        aspec: [
          `Den sædvanlige detektor er en ionimplanteret siliciumdetektor (PIPS) på 300 til 1.200 mm² med en opløsning på cirka 20 keV.`,
          `En <b>tracer</b> tilsættes helt fra start: en kendt mængde af en anden isotop af samme grundstof (plutonium-242 til plutonium, uran-232 til uran, polonium-209 til polonium). Dens top giver udbyttet af hele kemien, og en særskilt effektivitetskalibrering er ikke nødvendig.`,
          `Tynde kilder fremstilles ved elektrodeposition på en stålskive eller ved mikrofældning på et filter.`,
          `Tællingen varer flere døgn for meget svage prøver. Rekylerende datteratomer kan forurene detektoren; et svagt lufttryk og en lille spænding på kilden forhindrer det.`
        ],
        lsc: [
          `Typiske effektiviteter: cirka 25 til 60 % for tritium (afhængigt af quenching), cirka 95 % for kulstof-14, næsten 100 % for α-kilder.`,
          `Quenchkorrektionen bruger en ekstern γ-kilde, som apparatet fører hen til glasset: formen af det spektrum, man får, viser, hvor meget lys der går tabt.`,
          `Med tre fotomultiplikatorer i stedet for to giver forholdet mellem tredobbelte og dobbelte koincidenser effektiviteten direkte, uden en standard (TDCR-metoden).`,
          `α- og β-pulser varer ikke lige længe i væsken: pulsformanalyse sorterer dem, så begge kan måles i samme prøve.`,
          `Energirige β-kilder som parret strontium-90 / yttrium-90 kan endda tælles i rent vand ved hjælp af det svage Cherenkov-lys, de frembringer.`
        ]
      },
      ch: {
        gasregions: {
          title: `Ét gasrør, tre detektorer`,
          lead: `Det samme gasfyldte rør opfører sig helt forskelligt, alt efter hvilken spænding der er på tråden. Når spændingen hæves, går man fra ionkammeret til proportionaltælleren og videre til geigertælleren.`,
          cap: `Til venstre: hvad der sker i røret, når en partikel passerer. Til højre: pulsens størrelse som funktion af spændingen for en α-partikel (mange ionpar) og en β-partikel (få). Skematiske kurver.`,
          points: [
            `<b>For lav spænding</b>: elektroner og ioner driver langsomt, og mange rekombinerer, før de bliver indsamlet. En del af signalet går tabt.`,
            `<b>Ionkammer</b>: alle ladninger indsamles uden forstærkning. Signalet er lillebitte, men præcis proportionalt med den afsatte energi. Det bruges til at måle dosishastighed og til at kalibrere radioaktive kilder.`,
            `<b>Proportionaltæller</b>: tæt ved tråden udløser hver elektron en lavine. Signalet forstærkes 100 til 10.000 gange og er stadig proportionalt med den oprindelige ionisering: α og β kan skelnes.`,
            `<b>Geiger-Müller-tæller</b>: lavinen breder sig langs hele tråden. Alle pulser er enorme og ens, uanset partiklen: meget let at tælle, men oplysningen om energien er væk.`,
            `<b>Endnu højere</b>: gassen udlader hele tiden, og røret tager skade.`
          ],
          fact: `Hans Geiger byggede sin første tæller i 1908 i Rutherfords laboratorium for at tælle α-partikler én for én. Det moderne rør, som han udviklede med sin studerende Walther Müller i 1928, sælges stadig næsten uændret.`
        },
        junction: {
          title: `Inde i en halvlederdetektor`,
          lead: `En germanium- eller siliciumdetektor er en diode. Koblet »den forkerte vej« leder den ingen strøm, og netop det gør den til en detektor.`,
          cap: `Halvlederdiode med spænding i spærreretningen (skematisk). Kun partikler, der vekselvirker i den zone, som er tømt for frie ladninger, giver et signal. Flyt skyderen for at ændre spændingen.`,
          points: [
            `En halvleder indeholder nogle få frie ladninger: elektroner og »huller«, der opfører sig som positive ladninger. De ville skjule det lillebitte signal fra en partikel.`,
            `I en diode koblet i spærreretningen skubber spændingen de frie ladninger væk fra overgangen. Der opstår en <b>udtømt zone</b> uden frie ladninger, men med et stærkt elektrisk felt: det er det følsomme volumen.`,
            `Den udtømte zone vokser med spændingen, og mest når krystallen er ren. Med højrent germanium når den flere centimeter: nok til at stoppe γ-stråling.`,
            `I den udtømte zone frigør en partikel elektron-hul-par. Feltet skiller dem ad og sender dem til de to kontakter: en puls. Uden for zonen rekombinerer parrene, og man ser ingenting.`,
            `En partikel bruger i gennemsnit cirka 3 eV på at frigøre et par i germanium og 3,6 eV i silicium. Fordi båndgabet i germanium er smallere (0,67 eV mod 1,12 eV i silicium), kan stuetemperaturen alene frigøre ladninger i det: derfor kølingen. Silicium virker ved stuetemperatur, men er for let til at stoppe γ-stråling: det bruges til α-partikler, β-partikler og røntgenstråling.`
          ],
          fact: `Den samme siliciumdiode i spærreretningen, gentaget millioner af gange, udgør sensoren i et digitalkamera. Den registrerer lysfotoner, ligesom en α-detektor registrerer α-partikler.`
        },
        choose: {
          title: `Hvilken detektor til hvilken måling?`,
          lead: `Ingen detektor kan det hele. Valget afhænger af strålingen, af om man har brug for energien, og af hvor meget der skal måles.`,
          cards: [
            [`Geigertæller`, `α (tyndt vindue), β, γ (lav effektivitet)`, `Nej`, `Søgning efter forurening, hurtige kontroller, undervisning`],
            [`Ionkammer`, `γ, røntgen, β`, `Nej (måler en strøm)`, `Dosishastighed; kalibrering af radioaktive kilder`],
            [`Gasproportionaltæller`, `α og β, adskilt`, `Næsten ikke`, `Tælling af svage prøver efter kemi: strontium-90, total α/β`],
            [`NaI(Tl)-scintillator`, `γ`, `Ja, groft (7 %)`, `Feltmålinger, portalmonitorer, hurtig screening`],
            [`Germaniumdetektor (HPGe)`, `γ og røntgen`, `Ja, meget fint (0,2 %)`, `Identifikation og kvantificering af γ-kilder i alle prøver`],
            [`α-detektor af silicium`, `α`, `Ja (cirka 20 keV)`, `Plutonium, americium, uran, polonium efter kemi`],
            [`Væskescintillation`, `β, også meget svag; α`, `Ja, groft`, `Tritium, kulstof-14, strontium-90, radon i vand`],
            [`ICP-OES`, `Ingen: måler lys fra atomer`, `—`, `Grundstoffer, udbyttet af en separation`],
            [`ICP-MS`, `Ingen: tæller atomer`, `Sorterer efter masse`, `Langlivede kerner: uran, thorium, plutonium, technetium-99`]
          ],
          points: [
            `Ofte kombineres flere: først γ-spektrometri, som ikke kræver kemi; derefter en kemisk separation og en α-, β- eller massemåling af det, γ-strålingen ikke viser.`,
            `Jo mere en detektor fortæller om energien, jo flere kerner kan man måle på én gang i samme prøve.`
          ],
          fact: `Et laboratorium, der måler radioaktivitet i miljøet, bruger alle disse instrumenter. En enkelt prøve af jord eller havvand kan komme igennem fire eller fem af dem.`
        },
        mca: {
          title: `Fra pulser til spektrum`,
          lead: `Et spektrometer ser ikke energier: det ser elektriske pulser med forskellig højde. En analysator måler hver puls og lægger den i en kanal.`,
          cap: `Hver puls måles og lægges i den kanal, der svarer til dens højde. Her 32 kanaler; en rigtig analysator har tusindvis.`,
          points: [
            `Forforstærker og forstærker omdanner den lille ladning fra detektoren til en pæn puls, hvis <b>højde er proportional med den afsatte energi</b>.`,
            `Analysatoren omsætter hver højde til et tal, <b>kanalen</b>, og lægger én tælling i den kanal. Efter tusindvis af pulser er histogrammet over kanalerne spektret.`,
            `<b>Energikalibrering</b>: man måler kilder med velkendte linjer (cæsium-137 ved 662 keV, kobolt-60 ved 1.173 og 1.332 keV, europium-152 …). Det giver sammenhængen mellem kanal og energi, næsten en ret linje.`,
            `Den samme kæde bruges i alle spektrometre: germanium, NaI(Tl), α-detektor af silicium, væskescintillation.`,
            `I dag digitaliseres pulserne ofte direkte og behandles ved beregning, men princippet er det samme.`
          ],
          fact: `Et germaniumspektrum har som regel 8.192 eller 16.384 kanaler, hver cirka en kvart keV bred.`
        },
        effic: {
          title: `Effektivitet: hvad ser detektoren egentlig?`,
          lead: `En kilde udsender stråling i alle retninger, og detektoren fanger kun en del af den. For at komme fra en tællehastighed til en aktivitet skal man vide, hvor stor en del.`,
          cap: `En punktkilde foran en detektor med en diameter på 6 cm. Den geometriske del er beregnet eksakt; her antages det, at 45 % af de partikler, der kommer ind, bliver registreret.`,
          points: [
            `<b>Geometri</b>: kun partikler, der flyver mod detektoren, kan tælles. Dobbelt så langt væk giver cirka fire gange færre.`,
            `<b>Indre effektivitet</b>: en partikel, der kommer ind, bliver ikke altid registreret. En γ-foton kan gå gennem krystallen uden at vekselvirke, og det sker lettere, jo højere energien er.`,
            `<b>Tab undervejs</b>: absorption i selve prøven, i luften og i detektorens vindue. De er afgørende for α-partikler og svage β-partikler.`,
            `Aktivitet = tællehastighed ÷ (effektivitet × sandsynligheden for, at kernen udsender denne stråling). For cæsium-137 udsendes 85 γ-fotoner på 662 keV pr. 100 henfald.`,
            `I praksis måles effektiviteten med en <b>standard</b>: en kilde med kendt aktivitet i samme form og materiale som prøverne. En måling er aldrig bedre end sin kalibrering.`
          ],
          fact: `Til store miljøprøver bruger man et Marinelli-bæger, som lægger prøven rundt om detektoren, så mest muligt materiale kommer tæt på krystallen.`
        },
        background: {
          title: `Baggrund og detektionsgrænse`,
          lead: `En detektor tæller også uden prøve: naturlig radioaktivitet i vægge, luft og detektoren selv samt kosmisk stråling. En svag prøve skal kunne skelnes fra denne baggrund.`,
          cap: `Simuleret måling af en svag prøve (0,15 tællinger pr. sekund) og af en blindprøve, med og uden afskærmning. Ét sekund i animationen svarer til 20 sekunders tælling.`,
          points: [
            `Man laver altid to målinger: prøven og en <b>blindprøve</b> (uden prøve). Forskellen er nettosignalet.`,
            `Begge tællinger svinger (√N). Man tror kun på nettosignalet, hvis det tydeligt overstiger baggrundens udsving: det er <b>beslutningstærsklen</b>.`,
            `At sænke baggrunden er den bedste måde at se små aktiviteter på: blyafskærmning (5 til 15 cm), materialer udvalgt for deres renhed, radon skyllet væk med nitrogen.`,
            `Kosmiske myoner går igennem bly. De fjernes med en ekstra detektor, som giver signal samtidig (antikoincidens), eller ved at gå under jorden.`,
            `Det hjælper også at tælle længere: usikkerheden falder med kvadratroden af tiden. Fire gange så lang tid giver halvt så stor usikkerhed.`
          ],
          fact: `Bly indeholder selv radioaktivt bly-210 (halveringstid 22 år). De bedste afskærmninger bruger bly, der er flere hundrede år gammelt, nogle gange hentet fra romerske skibsvrag, hvor det har haft tid til at forsvinde.`
        },
        deadtime: {
          title: `For mange tællinger: dødtid`,
          lead: `Efter hver puls har en detektor brug for et øjeblik til at komme sig. En partikel, der ankommer i denne dødtid, går tabt. Ved høje tællehastigheder tæller detektoren for lidt.`,
          cap: `Tilfældige ankomster af partikler til en detektor med en dødtid på 100 mikrosekunder, typisk for en geigertæller. Mørke streger: talt. Røde streger: tabt.`,
          points: [
            `Ankomsterne er tilfældige: selv ved en moderat gennemsnitshastighed kommer to partikler nogle gange meget tæt på hinanden.`,
            `For en ikke-paralyserbar dødtid τ og en målt hastighed m er den sande hastighed n = m / (1 − m·τ). Instrumentet foretager denne korrektion.`,
            `Typiske dødtider: omkring 100 mikrosekunder for et geigerrør, nogle få mikrosekunder for en proportionaltæller eller et spektrometer.`,
            `I spektrometri lægges to pulser, der overlapper, sammen og havner det forkerte sted i spektret: det kaldes <b>pile-up</b>.`,
            `Tommelfingerreglen: flyt en stærk kilde længere væk, eller fortynd den, i stedet for at stole på en stor korrektion.`
          ],
          fact: `I et meget kraftigt strålingsfelt opfører et geigerrør sig som en paralyserbar detektor: hver ny ankomst forlænger dødtiden, så det kan gå i mætning og næsten ikke vise noget. Moderne instrumenter opdager det og viser en overbelastningsalarm.`
        }
      },
      quizLead: `Tyve spørgsmål. Tag dig god tid.`,
      quiz: [
        { q: `I hvilket område er alle pulser fra et gasrør lige store?`, o: [`Ionkammer`, `Proportionaltæller`, `Geiger-Müller-tæller`], a: 2, e: `Lavinen fylder hele tråden: det er meget let at tælle, men α og β kan ikke længere skelnes.` },
        { q: `Hvorfor måler man altid en »blindprøve« uden prøve?`, o: [`For at køle detektoren`, `For at kende baggrunden og trække den fra`, `For at indstille højspændingen`], a: 1, e: `Nettosignalet er forskellen mellem prøve og blindprøve, med sin usikkerhed.` }
      ]
    }
  };

  // Sixth batch: everyday analogies for the quantum part (5 chapters, analogy boxes for existing chapters)
  const add5 = {
    fr: {
      ui: { sub: `Cours animé · environ 1 h 10`, ana: `Dans notre monde`, anaLim: `Où l'analogie s'arrête`, listen: `Écouter`, dur: `Durée de la note`, mass: `Masse de l'objet`, angle: `Angle entre les filtres`, wall: `Le mur`, garage: `Le garage`, stairs: `L'escalier` },
      parts: [`Le noyau et sa stabilité`, `Les désintégrations`, `Un monde étrange`, `Le noyau quantique`, `Les détecteurs`, `Mesurer juste`, `Identifier les noyaux`, `Énergie et usages`],
      cv: {
        shSide: `éclairé de côté`, shTop: `éclairé de dessus`, shWave: `« c'est une onde »`, shPart: `« c'est une particule »`, shObj: `l'objet réel`, shRect: `Vu de côté : un rectangle`, shCirc: `Vu de dessus : un cercle`, shBoth: `Les deux ombres sont vraies`, shNone: `mais l'objet n'est ni un rectangle ni un cercle`,
        bOur: `notre monde`, bQ: `monde quantique`, bBounce: `rebonds`, bThrough: `traversées`, bOpen: `porte ouverte`, bClosed: `porte fermée`, bFound: `positions trouvées à chaque ouverture`, bAny: `n'importe quelle hauteur`, bOnly: `seulement sur les marches`,
        scFr: `franges derrière deux fentes (schéma)`, scNo: `franges trop fines : on retrouve le monde classique`, scNames: [`électron`, `atome d'hélium`, `molécule de 60 atomes`, `virus`, `grain de poussière`, `ballon de football`], scMass: `masse`, scAtom: `atome`, scNuc: `noyau`, scWl: `longueur d'onde (échelle log)`,
        muT: `temps (ms)`, muF: `fréquence (Hz)`, muNote: `une note pure`, muClick: `un clic sans hauteur`, muMid: `note un peu floue`,
        enSrc: `source`, enA: `Alice`, enB: `Bob`, enSame: `résultats identiques`, enQ: `mécanique quantique`, enC: `consignes cachées`, enAx: `angle entre les deux filtres`
      },
      ana: {
        law: [`Du maïs à pop-corn dans une casserole : impossible de dire quel grain va éclater dans la seconde, mais le rythme d'ensemble est très régulier, et il ralentit quand il reste peu de grains.`, `Chaque grain éclate pour une raison (sa température, son humidité), et un grain chauffé depuis longtemps est plus près d'éclater. Un noyau, lui, n'a ni cause cachée ni âge : un noyau vieux d'un milliard d'années a exactement la même chance de se désintégrer qu'un noyau né il y a une seconde.`],
        waves: [`Imagine un terrain de foot avec un mur percé de deux portes. Tu tires des centaines de ballons, un par un, sans viser. Dans notre monde, ils s'entassent en deux tas, un derrière chaque porte. Dans le monde quantique, ils arriveraient en bandes régulières, avec des zones où aucun ballon ne tombe jamais.`, `Un ballon a une longueur d'onde de 10⁻³⁵ m : ses franges sont bien trop fines pour exister en pratique. Avec des électrons, elles sont réelles et on les photographie.`],
        strange: [`Une pièce qui tourne sur la table n'est ni pile ni face tant qu'elle tourne ; elle ne « choisit » qu'au moment où tu poses la main dessus. C'est l'image la plus proche de la superposition : avant la mesure, l'électron n'est pas « ici » ou « là ».`, `La pièce a en réalité une orientation précise à chaque instant, que l'on pourrait filmer. Pour l'électron, les expériences montrent qu'il n'y a rien de tel à filmer : le résultat n'existe pas avant la mesure.`],
        levels: [`Une rampe permet de s'arrêter à n'importe quelle hauteur ; un escalier, seulement sur les marches. Dans notre monde l'énergie est une rampe. Dans un atome ou un noyau, c'est un escalier : comme une voiture qui ne pourrait rouler qu'à 30, 50 ou 90 km/h, sans jamais passer par 40.`, `La corde de guitare, elle, n'est pas seulement une image : elle ne peut vraiment vibrer que sur certaines notes, pour la même raison mathématique que la particule dans sa boîte.`],
        uncert: [`Photographie une voiture qui passe. Avec une pose très courte, l'image est nette : tu sais où elle est, mais rien ne montre sa vitesse. Avec une pose longue, elle laisse une traînée : tu vois sa vitesse, mais plus sa position. Impossible d'avoir les deux sur la même photo.`, `La voiture possède quand même une position et une vitesse précises ; c'est la photo qui est limitée. Un électron, lui, ne possède pas les deux à la fois. Le chapitre suivant donne une analogie exacte, avec le son.`],
        quantum: [`Lance une balle de tennis contre un mur : elle rebondit, toujours. Dans le monde quantique, de temps en temps, tu la retrouverais de l'autre côté, sans trou dans le mur. Ou encore : un cycliste sans assez d'élan pour franchir une colline se retrouve pourtant dans la vallée voisine.`, `Pour une vraie balle, la probabilité est si faible qu'il faudrait la lancer pendant bien plus longtemps que l'âge de l'Univers. Pour une particule α, c'est rare mais cela arrive : c'est la radioactivité α.`],
        proof: [`Pendant deux siècles, personne n'a su pourquoi les masses s'attirent. Pourtant la loi de Newton permettait de prévoir les éclipses et de découvrir Neptune par le calcul. On peut utiliser une théorie avec une précision extrême bien avant de « comprendre » ce qu'elle décrit. La mécanique quantique en est là.`, `Pour la gravité, Einstein a fini par donner une image : l'espace-temps courbe. Pour la mécanique quantique, cent ans plus tard, les physiciens débattent encore de l'image, mais plus du tout des prédictions.`]
      },
      ch: {
        shadows: {
          title: `Ni onde ni particule : deux ombres d'un même objet`,
          lead: `Pourquoi est-ce si difficile à expliquer ? Parce que nos mots viennent de notre monde. « Onde » et « particule » sont deux images de la vie courante, et l'objet quantique n'est ni l'une ni l'autre.`,
          cap: `Un cylindre éclairé de deux côtés. De côté, son ombre est un rectangle ; de dessus, un cercle. Les deux ombres sont vraies, aucune n'est l'objet.`,
          points: [
            `Éclaire un cylindre de côté : l'ombre est un rectangle. Éclaire-le de dessus : l'ombre est un cercle. Quelqu'un qui ne verrait que les ombres dirait : « c'est tantôt un rectangle, tantôt un cercle, c'est absurde ».`,
            `C'est notre situation. Une expérience qui demande « par où passes-tu ? » reçoit la réponse d'une particule. Une expérience qui demande « comment te propages-tu ? » reçoit la réponse d'une onde.`,
            `L'électron n'est pas tantôt l'un, tantôt l'autre. C'est un troisième type d'objet, pour lequel notre langue n'a pas de mot et notre cerveau pas d'image, parce que nous n'en avons jamais vu à notre échelle.`,
            `Les mathématiques, elles, décrivent le « cylindre » directement. Voilà pourquoi la théorie peut être extrêmement précise alors que toute explication en mots reste bancale.`,
            `Niels Bohr appelait cela la <b>complémentarité</b> : il faut les deux images pour tout décrire, mais on ne peut jamais les observer en même temps.`
          ],
          fact: `Une carte plate ne peut pas montrer la Terre ronde sans la déformer : il faut plusieurs cartes, chacune juste par endroits. L'image « onde » et l'image « particule » sont deux cartes plates du monde quantique.`
        },
        ball: {
          title: `Et si notre monde était quantique ?`,
          lead: `Pour sentir à quel point c'est étrange, imaginons que les objets de tous les jours se comportent comme des électrons. Trois expériences de pensée.`,
          cap: `À gauche, notre monde. À droite, le même objet s'il obéissait aux règles quantiques à notre échelle. Ce sont des expériences de pensée : cela n'arrive pas avec de vrais objets.`,
          points: [
            `<b>Le mur.</b> Une balle lancée contre un mur rebondit. Une balle quantique rebondit presque toujours, mais de temps en temps elle se retrouve de l'autre côté, sans avoir percé le mur. C'est l'effet tunnel, celui de la radioactivité α.`,
            `<b>Le garage.</b> Ta voiture est là où tu l'as garée, que tu regardes ou non. Une voiture quantique n'aurait pas de place définie tant que la porte est fermée : seulement des chances d'être ici ou là. En ouvrant, tu la trouves à un seul endroit, différent à chaque fois.`,
            `<b>L'escalier.</b> Une balle peut s'arrêter à n'importe quelle hauteur sur une pente. Une balle quantique ne pourrait se trouver que sur certaines marches, et sauterait de l'une à l'autre en émettant un éclair de lumière.`,
            `Aucune de ces scènes n'est une exagération : c'est exactement ce que font les électrons et les noyaux, vérifié par des milliers d'expériences.`,
            `Ce n'est pas la nature qui est absurde. C'est notre bon sens qui a été formé par des objets énormes, pour lesquels ces effets sont invisibles.`
          ],
          fact: `Le physicien George Gamow, celui de l'effet tunnel, a publié en 1940 un petit livre, <i>M. Tompkins au pays des merveilles</i>, où un employé de banque rêve d'un monde dans lequel les boules de billard deviennent floues dès qu'on les lance.`
        },
        scale: {
          title: `Pourquoi notre monde paraît-il normal ?`,
          lead: `Si les électrons font tout cela, pourquoi pas les ballons ? Parce que la longueur d'onde d'un objet diminue quand sa masse augmente, et qu'elle devient vite ridiculement petite.`,
          cap: `Longueur d'onde λ = h / (m·v) pour des objets de plus en plus lourds, chacun à une vitesse typique. En haut : l'allure des franges derrière deux fentes. Déplace le curseur.`,
          points: [
            `Tout repose sur un nombre : la constante de Planck, h = 6,6×10⁻³⁴ J·s. Elle est minuscule à notre échelle.`,
            `Un électron a une longueur d'onde comparable à la taille d'un atome : ses effets quantiques dominent. Un ballon de football lancé à 100 km/h a une longueur d'onde de 5×10⁻³⁵ m, des milliards de milliards de fois plus petite qu'un noyau.`,
            `Des franges aussi fines sont impossibles à voir : elles se fondent en une tache uniforme, exactement ce que prévoit la physique classique.`,
            `Deuxième raison : un gros objet est sans cesse heurté par l'air et la lumière. Chaque choc est une petite « mesure » qui efface ses effets quantiques. C'est la <b>décohérence</b>.`,
            `La physique classique n'est donc pas fausse : c'est la mécanique quantique vue de loin, quand h est négligeable.`
          ],
          fact: `Si la constante de Planck valait 1 J·s, un ballon de football aurait une longueur d'onde de 8 cm. Les gardiens verraient arriver des ballons flous, et il y aurait des zones du but où aucun tir ne pourrait jamais entrer.`
        },
        entangle: {
          title: `Des jumeaux plus liés que des gants`,
          lead: `Voici l'expérience qui montre qu'aucune image tirée de notre monde ne peut expliquer le monde quantique. Elle a valu le prix Nobel de physique 2022.`,
          cap: `Simulation : des paires de photons intriqués traversent deux filtres. Courbe pleine : prédiction quantique. Droite en pointillés : la meilleure explication par des consignes cachées. Points : résultats simulés.`,
          points: [
            `Mets un gant dans chacune de deux boîtes et envoie-les très loin. En ouvrant l'une, tu sais aussitôt ce que contient l'autre. Rien d'étrange : c'était décidé au départ.`,
            `Deux photons « intriqués » donnent aussi des résultats liés, même à des kilomètres l'un de l'autre. Einstein pensait que c'était comme les gants : des consignes cachées, fixées à la source.`,
            `En 1964, John Bell a trouvé un test. Quand on tourne un peu l'un des filtres, des consignes cachées ne peuvent pas donner plus d'accord que la droite. La mécanique quantique en prévoit davantage : la courbe.`,
            `Les expériences, de plus en plus soignées depuis 1972, tombent toutes sur la courbe quantique. Les résultats ne sont donc pas écrits à l'avance : ils se décident à la mesure, de façon liée pour les deux photons.`,
            `Cela ne permet pas d'envoyer un message plus vite que la lumière : chaque côté, pris seul, ne voit que du hasard.`
          ],
          fact: `En 2017, un satellite chinois a distribué des photons intriqués à deux stations distantes de 1 200 km : le lien était intact. Cette propriété sert aujourd'hui à fabriquer des clés de chiffrement qu'on ne peut pas espionner sans être détecté.`
        },
        music: {
          title: `L'incertitude s'entend`,
          lead: `Le principe de Heisenberg n'est pas réservé aux atomes. Tu peux l'entendre : une note de musique très brève n'a pas de hauteur précise.`,
          cap: `En haut : le son en fonction du temps. En bas : les fréquences qu'il contient. Change la durée et appuie sur « Écouter ».`,
          points: [
            `Un son long est une onde bien régulière : une seule fréquence, une note pure. Mais il n'a pas d'instant précis.`,
            `Un son très bref a un instant précis. Mais pour le fabriquer il faut mélanger beaucoup de fréquences : ce n'est plus une note, c'est un « clic ».`,
            `Durée × étalement en fréquence ne peut pas descendre sous une certaine valeur : Δt · Δf ≥ 1/(4π). Aucun instrument, aussi parfait soit-il, n'y échappe.`,
            `Pour une particule, c'est la même mathématique : la position joue le rôle de l'instant, la quantité de mouvement celui de la fréquence. D'où Δx · Δp ≥ ħ / 2.`,
            `Ici l'analogie est exacte. L'étrangeté quantique n'est pas dans cette relation : elle est dans le fait qu'une particule soit une onde.`
          ],
          fact: `C'est pour cela qu'un coup de caisse claire n'a pas de note, alors qu'une flûte tenue en a une très nette. Les ingénieurs du son et les physiciens utilisent la même formule.`
        }
      },
      quizLead: `Vingt-deux questions. Prends ton temps.`,
      quiz: [
        { q: `L'électron est-il une onde ou une particule ?`, o: [`Une onde`, `Une particule`, `Ni l'un ni l'autre : un objet quantique dont ce sont deux « ombres »`], a: 2, e: `Selon l'expérience, on voit l'une ou l'autre image, comme les deux ombres d'un cylindre.` },
        { q: `Pourquoi un ballon de football ne montre-t-il pas d'interférences ?`, o: [`Parce qu'il est rond`, `Parce que sa longueur d'onde est beaucoup trop petite`, `Parce que la mécanique quantique ne s'applique pas à lui`], a: 1, e: `λ = h / (m·v) : avec une masse aussi grande, les franges sont infiniment fines et invisibles.` }
      ]
    },
    en: {
      ui: { sub: `Animated course · about 1 h 10`, ana: `In our world`, anaLim: `Where the analogy stops`, listen: `Listen`, dur: `Length of the note`, mass: `Mass of the object`, angle: `Angle between the filters`, wall: `The wall`, garage: `The garage`, stairs: `The stairs` },
      parts: [`The nucleus and its stability`, `Decays`, `A strange world`, `The quantum nucleus`, `Detectors`, `Measuring properly`, `Identifying nuclei`, `Energy and uses`],
      cv: {
        shSide: `lit from the side`, shTop: `lit from above`, shWave: `"it is a wave"`, shPart: `"it is a particle"`, shObj: `the real object`, shRect: `Seen from the side: a rectangle`, shCirc: `Seen from above: a circle`, shBoth: `Both shadows are true`, shNone: `but the object is neither a rectangle nor a circle`,
        bOur: `our world`, bQ: `quantum world`, bBounce: `bounces`, bThrough: `gone through`, bOpen: `door open`, bClosed: `door closed`, bFound: `positions found at each opening`, bAny: `any height at all`, bOnly: `only on the steps`,
        scFr: `fringes behind two slits (sketch)`, scNo: `fringes too fine: the classical world is back`, scNames: [`electron`, `helium atom`, `60-atom molecule`, `virus`, `speck of dust`, `football`], scMass: `mass`, scAtom: `atom`, scNuc: `nucleus`, scWl: `wavelength (log scale)`,
        muT: `time (ms)`, muF: `frequency (Hz)`, muNote: `a pure note`, muClick: `a click with no pitch`, muMid: `a slightly blurred note`,
        enSrc: `source`, enA: `Alice`, enB: `Bob`, enSame: `identical results`, enQ: `quantum mechanics`, enC: `hidden instructions`, enAx: `angle between the two filters`
      },
      ana: {
        law: [`Popcorn in a pan: nobody can say which kernel will pop in the next second, but the overall rhythm is very regular, and it slows down when few kernels are left.`, `Each kernel pops for a reason (its temperature, its moisture), and a kernel that has been heated for a long time is closer to popping. A nucleus has neither a hidden cause nor an age: a nucleus a billion years old has exactly the same chance of decaying as one born a second ago.`],
        waves: [`Picture a football pitch with a wall that has two doors in it. You kick hundreds of balls, one at a time, without aiming. In our world they pile up in two heaps, one behind each door. In the quantum world they would land in regular stripes, with zones where no ball ever falls.`, `A football has a wavelength of 10⁻³⁵ m: its fringes are far too fine to exist in practice. With electrons they are real, and they are photographed.`],
        strange: [`A coin spinning on the table is neither heads nor tails while it spins; it only "chooses" when you put your hand on it. That is the closest picture of superposition: before the measurement the electron is not "here" or "there".`, `The coin really does have a precise orientation at every instant, which could be filmed. For the electron, experiments show there is nothing of the kind to film: the result does not exist before the measurement.`],
        levels: [`On a ramp you can stop at any height; on a staircase, only on the steps. In our world energy is a ramp. In an atom or a nucleus it is a staircase: like a car that could only drive at 30, 50 or 90 km/h, without ever passing through 40.`, `The guitar string is more than a picture: it really can only vibrate on certain notes, for the same mathematical reason as the particle in its box.`],
        uncert: [`Photograph a passing car. With a very short exposure the picture is sharp: you know where it is, but nothing shows its speed. With a long exposure it leaves a streak: you see its speed, but no longer its position. You cannot have both in the same photo.`, `The car does have a precise position and a precise speed; it is the photo that is limited. An electron does not have both at once. The next chapter gives an exact analogy, with sound.`],
        quantum: [`Throw a tennis ball at a wall: it bounces back, always. In the quantum world, once in a while, you would find it on the other side, with no hole in the wall. Or: a cyclist without enough speed to get over a hill ends up in the next valley anyway.`, `For a real ball the probability is so small that you would have to throw it for far longer than the age of the Universe. For an α particle it is rare but it happens: that is α radioactivity.`],
        proof: [`For two centuries nobody knew why masses attract each other. Yet Newton's law predicted eclipses and led to the discovery of Neptune by calculation. A theory can be used with extreme precision long before anyone "understands" what it describes. Quantum mechanics is at that stage.`, `For gravity, Einstein eventually provided a picture: curved space-time. For quantum mechanics, a hundred years on, physicists still argue about the picture, but no longer about the predictions.`]
      },
      ch: {
        shadows: {
          title: `Neither wave nor particle: two shadows of one object`,
          lead: `Why is it so hard to explain? Because our words come from our own world. "Wave" and "particle" are two pictures from everyday life, and the quantum object is neither.`,
          cap: `A cylinder lit from two sides. From the side its shadow is a rectangle; from above, a circle. Both shadows are true, and neither is the object.`,
          points: [
            `Light a cylinder from the side: the shadow is a rectangle. Light it from above: the shadow is a circle. Someone who only saw the shadows would say: "sometimes it is a rectangle, sometimes a circle, that is absurd".`,
            `That is our situation. An experiment that asks "which way did you go?" gets a particle's answer. An experiment that asks "how do you travel?" gets a wave's answer.`,
            `The electron is not sometimes one and sometimes the other. It is a third kind of object, for which our language has no word and our brain no picture, because we have never seen one at our scale.`,
            `Mathematics, on the other hand, describes the "cylinder" directly. That is why the theory can be extremely precise while any explanation in words stays lopsided.`,
            `Niels Bohr called this <b>complementarity</b>: both pictures are needed to describe everything, but they can never be observed at the same time.`
          ],
          fact: `A flat map cannot show the round Earth without distorting it: several maps are needed, each accurate in places. The "wave" picture and the "particle" picture are two flat maps of the quantum world.`
        },
        ball: {
          title: `What if our world were quantum?`,
          lead: `To feel how strange it is, imagine everyday objects behaving like electrons. Three thought experiments.`,
          cap: `Left: our world. Right: the same object if it followed quantum rules at our scale. These are thought experiments: it does not happen with real objects.`,
          points: [
            `<b>The wall.</b> A ball thrown at a wall bounces back. A quantum ball bounces back almost every time, but once in a while it turns up on the other side, without making a hole. This is tunnelling, the effect behind α radioactivity.`,
            `<b>The garage.</b> Your car is where you parked it, whether you look or not. A quantum car would have no definite place while the door is closed: only chances of being here or there. When you open the door you find it in one place, a different one each time.`,
            `<b>The stairs.</b> A ball can come to rest at any height on a slope. A quantum ball could only be on certain steps, and would jump from one to another giving off a flash of light.`,
            `None of these scenes is an exaggeration: it is exactly what electrons and nuclei do, as checked by thousands of experiments.`,
            `Nature is not absurd. It is our common sense that was shaped by enormous objects, for which these effects are invisible.`
          ],
          fact: `The physicist George Gamow, of tunnelling fame, published a little book in 1940, <i>Mr Tompkins in Wonderland</i>, in which a bank clerk dreams of a world where billiard balls turn fuzzy as soon as they are struck.`
        },
        scale: {
          title: `Why does our world look normal?`,
          lead: `If electrons do all this, why not footballs? Because the wavelength of an object shrinks as its mass grows, and it very quickly becomes ridiculously small.`,
          cap: `Wavelength λ = h / (m·v) for heavier and heavier objects, each at a typical speed. Top: what the fringes behind two slits look like. Move the slider.`,
          points: [
            `Everything rests on one number: Planck's constant, h = 6.6×10⁻³⁴ J·s. It is tiny at our scale.`,
            `An electron has a wavelength comparable to the size of an atom: quantum effects dominate. A football kicked at 100 km/h has a wavelength of 5×10⁻³⁵ m, billions of billions of times smaller than a nucleus.`,
            `Fringes that fine cannot be seen: they merge into a uniform patch, exactly what classical physics predicts.`,
            `Second reason: a large object is constantly hit by air and light. Each collision is a small "measurement" that wipes out its quantum effects. This is <b>decoherence</b>.`,
            `So classical physics is not wrong: it is quantum mechanics seen from far away, when h is negligible.`
          ],
          fact: `If Planck's constant were 1 J·s, a football would have a wavelength of 8 cm. Goalkeepers would see fuzzy balls coming, and there would be zones of the goal where no shot could ever go in.`
        },
        entangle: {
          title: `Twins more closely linked than gloves`,
          lead: `This is the experiment showing that no picture drawn from our world can explain the quantum world. It earned the 2022 Nobel Prize in Physics.`,
          cap: `Simulation: pairs of entangled photons pass through two filters. Solid curve: quantum prediction. Dashed line: the best explanation with hidden instructions. Dots: simulated results.`,
          points: [
            `Put one glove in each of two boxes and send them far apart. Open one, and you know at once what is in the other. Nothing strange: it was decided at the start.`,
            `Two "entangled" photons also give linked results, even kilometres apart. Einstein thought it was like the gloves: hidden instructions, fixed at the source.`,
            `In 1964 John Bell found a test. When one filter is turned a little, hidden instructions cannot give more agreement than the straight line. Quantum mechanics predicts more: the curve.`,
            `The experiments, more and more careful since 1972, all land on the quantum curve. So the results are not written in advance: they are decided at the measurement, in a linked way for both photons.`,
            `This does not allow a message to be sent faster than light: each side, taken alone, sees only chance.`
          ],
          fact: `In 2017 a Chinese satellite sent entangled photons to two stations 1,200 km apart: the link was intact. This property is now used to make encryption keys that cannot be spied on without being detected.`
        },
        music: {
          title: `You can hear uncertainty`,
          lead: `Heisenberg's principle is not reserved for atoms. You can hear it: a very short musical note has no precise pitch.`,
          cap: `Top: the sound against time. Bottom: the frequencies it contains. Change the length and press "Listen".`,
          points: [
            `A long sound is a very regular wave: a single frequency, a pure note. But it has no precise instant.`,
            `A very short sound has a precise instant. But to make it, many frequencies have to be mixed: it is no longer a note, it is a "click".`,
            `Length × spread in frequency cannot go below a certain value: Δt · Δf ≥ 1/(4π). No instrument, however perfect, escapes this.`,
            `For a particle it is the same mathematics: position plays the role of the instant, momentum that of the frequency. Hence Δx · Δp ≥ ħ / 2.`,
            `Here the analogy is exact. The quantum strangeness is not in this relation: it is in the fact that a particle is a wave.`
          ],
          fact: `That is why a snare-drum hit has no note, while a held flute has a very clear one. Sound engineers and physicists use the same formula.`
        }
      },
      quizLead: `Twenty-two questions. Take your time.`,
      quiz: [
        { q: `Is the electron a wave or a particle?`, o: [`A wave`, `A particle`, `Neither: a quantum object of which these are two "shadows"`], a: 2, e: `Depending on the experiment we see one picture or the other, like the two shadows of a cylinder.` },
        { q: `Why does a football show no interference?`, o: [`Because it is round`, `Because its wavelength is far too small`, `Because quantum mechanics does not apply to it`], a: 1, e: `λ = h / (m·v): with such a large mass the fringes are infinitely fine and invisible.` }
      ]
    },
    da: {
      ui: { sub: `Animeret kursus · cirka 1 t 10 min`, ana: `I vores verden`, anaLim: `Hvor analogien holder op`, listen: `Lyt`, dur: `Tonens varighed`, mass: `Genstandens masse`, angle: `Vinkel mellem filtrene`, wall: `Muren`, garage: `Garagen`, stairs: `Trappen` },
      parts: [`Kernen og dens stabilitet`, `Henfald`, `En mærkelig verden`, `Den kvantemekaniske kerne`, `Detektorer`, `At måle rigtigt`, `Identifikation af kerner`, `Energi og anvendelser`],
      cv: {
        shSide: `belyst fra siden`, shTop: `belyst ovenfra`, shWave: `»det er en bølge«`, shPart: `»det er en partikel«`, shObj: `den virkelige genstand`, shRect: `Set fra siden: et rektangel`, shCirc: `Set ovenfra: en cirkel`, shBoth: `Begge skygger er sande`, shNone: `men genstanden er hverken et rektangel eller en cirkel`,
        bOur: `vores verden`, bQ: `kvanteverden`, bBounce: `tilbagekast`, bThrough: `gået igennem`, bOpen: `porten åben`, bClosed: `porten lukket`, bFound: `fundne positioner ved hver åbning`, bAny: `en hvilken som helst højde`, bOnly: `kun på trinene`,
        scFr: `striber bag to spalter (skitse)`, scNo: `for fine striber: den klassiske verden er tilbage`, scNames: [`elektron`, `heliumatom`, `molekyle med 60 atomer`, `virus`, `støvkorn`, `fodbold`], scMass: `masse`, scAtom: `atom`, scNuc: `kerne`, scWl: `bølgelængde (log-skala)`,
        muT: `tid (ms)`, muF: `frekvens (Hz)`, muNote: `en ren tone`, muClick: `et klik uden tonehøjde`, muMid: `en lidt uskarp tone`,
        enSrc: `kilde`, enA: `Alice`, enB: `Bob`, enSame: `ens resultater`, enQ: `kvantemekanik`, enC: `skjulte instrukser`, enAx: `vinkel mellem de to filtre`
      },
      ana: {
        law: [`Popcorn i en gryde: ingen kan sige, hvilken majskerne der popper i det næste sekund, men den samlede rytme er meget regelmæssig, og den bliver langsommere, når der kun er få kerner tilbage.`, `Hver majskerne popper af en grund (dens temperatur, dens fugtighed), og en kerne, der har været varmet længe, er tættere på at poppe. En atomkerne har hverken en skjult årsag eller en alder: en kerne, der er en milliard år gammel, har præcis samme chance for at henfalde som en, der opstod for et sekund siden.`],
        waves: [`Forestil dig en fodboldbane med en mur med to døre i. Du sparker hundredvis af bolde, én ad gangen, uden at sigte. I vores verden samler de sig i to bunker, én bag hver dør. I kvanteverdenen ville de lande i regelmæssige striber med zoner, hvor der aldrig falder en bold.`, `En fodbold har en bølgelængde på 10⁻³⁵ m: dens striber er alt for fine til at findes i praksis. Med elektroner er de virkelige, og man fotograferer dem.`],
        strange: [`En mønt, der snurrer på bordet, er hverken plat eller krone, så længe den snurrer; den »vælger« først, når du lægger hånden på den. Det er det nærmeste billede på superposition: før målingen er elektronen ikke »her« eller »der«.`, `Mønten har i virkeligheden en bestemt orientering i hvert øjeblik, som man kunne filme. For elektronen viser forsøgene, at der ikke er noget sådant at filme: resultatet findes ikke før målingen.`],
        levels: [`På en rampe kan man standse i en hvilken som helst højde; på en trappe kun på trinene. I vores verden er energi en rampe. I et atom eller en kerne er den en trappe: som en bil, der kun kunne køre 30, 50 eller 90 km/t uden nogensinde at komme forbi 40.`, `Guitarstrengen er mere end et billede: den kan faktisk kun svinge på bestemte toner, af samme matematiske grund som partiklen i kassen.`],
        uncert: [`Fotografér en bil, der kører forbi. Med en meget kort lukkertid er billedet skarpt: du ved, hvor den er, men intet viser dens fart. Med en lang lukkertid efterlader den en stribe: du ser farten, men ikke længere positionen. Man kan ikke få begge dele på samme foto.`, `Bilen har alligevel en bestemt position og en bestemt fart; det er fotoet, der er begrænset. En elektron har ikke begge dele på én gang. Det næste kapitel giver en eksakt analogi, med lyd.`],
        quantum: [`Kast en tennisbold mod en mur: den springer tilbage, altid. I kvanteverdenen ville du en gang imellem finde den på den anden side, uden hul i muren. Eller: en cyklist uden fart nok til at komme over en bakke ender alligevel i den næste dal.`, `For en rigtig bold er sandsynligheden så lille, at du skulle kaste den i langt længere tid end universets alder. For en α-partikel er det sjældent, men det sker: det er α-radioaktivitet.`],
        proof: [`I to hundrede år vidste ingen, hvorfor masser tiltrækker hinanden. Alligevel kunne man med Newtons lov forudsige formørkelser og finde Neptun ved beregning. Man kan bruge en teori med ekstrem præcision, længe før man »forstår«, hvad den beskriver. Der er kvantemekanikken nu.`, `For tyngdekraften gav Einstein til sidst et billede: den krumme rumtid. For kvantemekanikken diskuterer fysikerne hundrede år senere stadig billedet, men slet ikke længere forudsigelserne.`]
      },
      ch: {
        shadows: {
          title: `Hverken bølge eller partikel: to skygger af samme genstand`,
          lead: `Hvorfor er det så svært at forklare? Fordi vores ord kommer fra vores egen verden. »Bølge« og »partikel« er to billeder fra hverdagen, og kvanteobjektet er ingen af delene.`,
          cap: `En cylinder belyst fra to sider. Fra siden er skyggen et rektangel; ovenfra en cirkel. Begge skygger er sande, og ingen af dem er genstanden.`,
          points: [
            `Belys en cylinder fra siden: skyggen er et rektangel. Belys den ovenfra: skyggen er en cirkel. En, der kun så skyggerne, ville sige: »nogle gange er det et rektangel, nogle gange en cirkel, det er absurd«.`,
            `Sådan er vores situation. Et forsøg, der spørger »hvilken vej gik du?«, får en partikels svar. Et forsøg, der spørger »hvordan breder du dig?«, får en bølges svar.`,
            `Elektronen er ikke skiftevis det ene og det andet. Den er en tredje slags genstand, som vores sprog ikke har noget ord for og vores hjerne intet billede af, fordi vi aldrig har set en i vores egen størrelse.`,
            `Matematikken beskriver derimod »cylinderen« direkte. Derfor kan teorien være ekstremt præcis, mens enhver forklaring i ord halter.`,
            `Niels Bohr kaldte det <b>komplementaritet</b>: begge billeder er nødvendige for at beskrive det hele, men de kan aldrig iagttages samtidig.`
          ],
          fact: `Et fladt kort kan ikke vise den runde Jord uden at forvrænge den: der skal flere kort til, som hver er rigtige nogle steder. »Bølgebilledet« og »partikelbilledet« er to flade kort over kvanteverdenen.`
        },
        ball: {
          title: `Hvad nu hvis vores verden var kvantemekanisk?`,
          lead: `For at mærke, hvor mærkeligt det er, kan vi forestille os, at hverdagens ting opførte sig som elektroner. Tre tankeeksperimenter.`,
          cap: `Til venstre: vores verden. Til højre: den samme genstand, hvis den fulgte kvantereglerne i vores størrelse. Det er tankeeksperimenter: det sker ikke med rigtige genstande.`,
          points: [
            `<b>Muren.</b> En bold, der kastes mod en mur, springer tilbage. En kvantebold springer næsten altid tilbage, men en gang imellem dukker den op på den anden side uden at have lavet hul. Det er tunneleffekten, den, der ligger bag α-radioaktivitet.`,
            `<b>Garagen.</b> Din bil står, hvor du parkerede den, uanset om du kigger eller ej. En kvantebil ville ikke have nogen bestemt plads, mens porten er lukket: kun chancer for at være her eller der. Når du åbner, finder du den ét sted, et nyt hver gang.`,
            `<b>Trappen.</b> En bold kan ligge stille i en hvilken som helst højde på en skråning. En kvantebold kunne kun være på bestemte trin og ville hoppe fra det ene til det andet, mens den udsendte et lysglimt.`,
            `Ingen af disse scener er en overdrivelse: det er præcis, hvad elektroner og kerner gør, efterprøvet i tusindvis af forsøg.`,
            `Det er ikke naturen, der er absurd. Det er vores sunde fornuft, der er formet af kæmpestore genstande, hvor disse effekter er usynlige.`
          ],
          fact: `Fysikeren George Gamow, ham med tunneleffekten, udgav i 1940 en lille bog, <i>Mr Tompkins in Wonderland</i>, hvor en bankassistent drømmer om en verden, hvor billardkugler bliver uskarpe, så snart man støder til dem.`
        },
        scale: {
          title: `Hvorfor ser vores verden normal ud?`,
          lead: `Hvis elektroner gør alt det, hvorfor gør fodbolde så ikke? Fordi en genstands bølgelængde bliver mindre, når massen vokser, og den bliver meget hurtigt latterligt lille.`,
          cap: `Bølgelængden λ = h / (m·v) for tungere og tungere genstande, hver med en typisk fart. Øverst: hvordan striberne bag to spalter ser ud. Flyt skyderen.`,
          points: [
            `Alt hviler på ét tal: Plancks konstant, h = 6,6×10⁻³⁴ J·s. Den er forsvindende lille i vores målestok.`,
            `En elektron har en bølgelængde på størrelse med et atom: kvanteeffekterne dominerer. En fodbold, der sparkes med 100 km/t, har en bølgelængde på 5×10⁻³⁵ m, milliarder af milliarder gange mindre end en kerne.`,
            `Så fine striber kan ikke ses: de flyder sammen til en jævn plet, præcis som den klassiske fysik forudsiger.`,
            `Anden grund: en stor genstand rammes hele tiden af luft og lys. Hvert stød er en lille »måling«, som udvisker kvanteeffekterne. Det kaldes <b>dekohærens</b>.`,
            `Den klassiske fysik er altså ikke forkert: den er kvantemekanikken set på afstand, når h er uden betydning.`
          ],
          fact: `Hvis Plancks konstant var 1 J·s, ville en fodbold have en bølgelængde på 8 cm. Målmænd ville se uskarpe bolde komme imod sig, og der ville være zoner i målet, hvor intet skud nogensinde kunne gå ind.`
        },
        entangle: {
          title: `Tvillinger, der er tættere forbundet end handsker`,
          lead: `Her er forsøget, der viser, at intet billede fra vores verden kan forklare kvanteverdenen. Det gav Nobelprisen i fysik i 2022.`,
          cap: `Simulering: par af sammenfiltrede fotoner går gennem to filtre. Fuld kurve: kvantemekanikkens forudsigelse. Stiplet linje: den bedste forklaring med skjulte instrukser. Punkter: simulerede resultater.`,
          points: [
            `Læg en handske i hver af to kasser, og send dem langt væk. Åbner du den ene, ved du straks, hvad der er i den anden. Intet mærkeligt: det var afgjort fra start.`,
            `To »sammenfiltrede« fotoner giver også forbundne resultater, selv med kilometers afstand. Einstein mente, at det var som med handskerne: skjulte instrukser, fastlagt ved kilden.`,
            `I 1964 fandt John Bell en test. Når man drejer det ene filter lidt, kan skjulte instrukser ikke give mere overensstemmelse end den rette linje. Kvantemekanikken forudsiger mere: kurven.`,
            `Forsøgene, som er blevet stadig mere omhyggelige siden 1972, lander alle på kvantekurven. Resultaterne er altså ikke skrevet på forhånd: de afgøres ved målingen, på en forbundet måde for de to fotoner.`,
            `Det kan ikke bruges til at sende en besked hurtigere end lyset: hver side for sig ser kun tilfældighed.`
          ],
          fact: `I 2017 sendte en kinesisk satellit sammenfiltrede fotoner til to stationer med 1.200 km's afstand: forbindelsen var intakt. Egenskaben bruges i dag til at lave krypteringsnøgler, som ikke kan aflyttes uden at det opdages.`
        },
        music: {
          title: `Usikkerheden kan høres`,
          lead: `Heisenbergs princip gælder ikke kun for atomer. Du kan høre det: en meget kort tone har ingen præcis tonehøjde.`,
          cap: `Øverst: lyden som funktion af tiden. Nederst: de frekvenser, den indeholder. Skift varigheden, og tryk på »Lyt«.`,
          points: [
            `En lang lyd er en meget regelmæssig bølge: én frekvens, en ren tone. Men den har ikke noget præcist tidspunkt.`,
            `En meget kort lyd har et præcist tidspunkt. Men for at lave den skal mange frekvenser blandes: det er ikke længere en tone, det er et »klik«.`,
            `Varighed × spredning i frekvens kan ikke komme under en bestemt værdi: Δt · Δf ≥ 1/(4π). Intet instrument, hvor perfekt det end er, slipper for det.`,
            `For en partikel er det den samme matematik: positionen spiller tidspunktets rolle, impulsen frekvensens. Deraf Δx · Δp ≥ ħ / 2.`,
            `Her er analogien eksakt. Det kvantemekanisk mærkelige ligger ikke i denne relation: det ligger i, at en partikel er en bølge.`
          ],
          fact: `Derfor har et slag på en lilletromme ingen tone, mens en fløjte, der holdes, har en meget tydelig. Lydteknikere og fysikere bruger samme formel.`
        }
      },
      quizLead: `Toogtyve spørgsmål. Tag dig god tid.`,
      quiz: [
        { q: `Er elektronen en bølge eller en partikel?`, o: [`En bølge`, `En partikel`, `Ingen af delene: et kvanteobjekt, som de to er »skygger« af`], a: 2, e: `Alt efter forsøget ser man det ene eller det andet billede, som de to skygger af en cylinder.` },
        { q: `Hvorfor viser en fodbold ingen interferens?`, o: [`Fordi den er rund`, `Fordi dens bølgelængde er alt for lille`, `Fordi kvantemekanikken ikke gælder for den`], a: 1, e: `λ = h / (m·v): med så stor en masse er striberne uendeligt fine og usynlige.` }
      ]
    }
  };

  // Seventh batch: what a particle is, what a wave is, the wave function
  const add6 = {
    fr: {
      ui: { m1: `Une onde`, m2: `Deux ondes se croisent`, m3: `Deux sources`, measure: `Mesurer`, measure100: `100 mesures` },
      cv: {
        pcPos: `position de la bille rouge`, pcSpeed: `vitesse`, pcOne: `à un seul endroit|à chaque instant`, pcTraj: `elle suit une trajectoire`, pcCount: `on peut les compter : 2`, pcColl: `deux particules|se cognent`,
        wvLam: `longueur d'onde λ`, wvAmp: `amplitude`, wvCork: `Le bouchon monte et descend, il n'avance pas`, wvDir: `l'onde avance`, wvAdd: `Bosse + bosse : elles s'additionnent`, wvCancel: `Bosse + creux : elles s'annulent`, wvAfter: `Puis chacune continue son chemin, intacte`, wvSrc: `deux sources`, wvCalm: `Lignes calmes : les deux ondes s'y annulent`,
        wfPsi: `ψ : la fonction d'onde (elle vibre)`, wfProb: `|ψ|² : chances de trouver la particule`, wfFound: `particules trouvées`, wfNever: `jamais ici`
      },
      ana: {
        wave: [`La « ola » dans un stade : la vague fait le tour des tribunes, mais chaque spectateur se contente de se lever et de se rasseoir à sa place. Ce qui voyage, c'est le mouvement, pas les gens.`, `La ola a besoin de spectateurs, le son a besoin d'air. La lumière, elle, se propage même dans le vide : aucune matière n'ondule, seulement des champs électrique et magnétique.`],
        wavefn: [`Une carte météo des chances de pluie : 80 % ici, 10 % là-bas. La carte n'est pas la pluie. Elle évolue d'heure en heure selon des règles précises, et quand tu sors, il pleut ou il ne pleut pas. ψ est la carte ; mesurer, c'est sortir voir.`, `Sur une carte météo, deux chances de pluie s'ajoutent toujours. Deux fonctions d'onde peuvent s'annuler et donner zéro. Et la pluie a des causes cachées dans l'atmosphère ; pour l'électron, on n'en a trouvé aucune.`]
      },
      more: {
        wavefn: [
          `En réalité ψ est un nombre complexe : elle a deux composantes à chaque endroit. L'animation n'en montre qu'une.`,
          `Les états dessinés ici sont des états stationnaires : ψ vibre sur place et |ψ|² ne change pas dans le temps. Ce sont les « notes » de la boîte, d'énergies E₁, 4 E₁ et 9 E₁.`,
          `Pour plusieurs particules, ψ ne vit plus dans notre espace à trois dimensions mais dans un espace abstrait qui compte trois dimensions par particule. C'est une des raisons pour lesquelles on ne peut pas vraiment la dessiner.`
        ]
      },
      ch: {
        particle: {
          title: `D'abord : qu'est-ce qu'une particule ?`,
          lead: `Avant de parler d'étrangeté, il faut deux idées simples. La première : une particule, c'est comme une bille minuscule.`,
          cap: `Deux billes dans une boîte. À chaque instant, chacune a une position et une vitesse bien définies.`,
          points: [
            `Une particule est <b>à un seul endroit</b> à chaque instant. On peut dire « elle est ici ».`,
            `Elle suit une <b>trajectoire</b> : si l'on connaît sa position et sa vitesse maintenant, on peut calculer où elle sera plus tard.`,
            `Elle est <b>entière</b> : on trouve une bille ou zéro, jamais une demi-bille. On peut les compter une par une.`,
            `Deux particules qui se rencontrent <b>se cognent</b> et rebondissent. Elles ne peuvent pas être au même endroit.`,
            `Face à deux trous, une bille passe par l'un <b>ou</b> par l'autre.`
          ],
          fact: `Jusqu'en 1900, toute la matière semblait faite ainsi : des grains (les atomes, puis les électrons) qui obéissent aux lois de Newton. C'est encore cette image que nous avons en tête quand nous disons « particule ».`
        },
        wave: {
          title: `Ensuite : qu'est-ce qu'une onde ?`,
          lead: `Deuxième idée simple. Une onde n'est pas un objet : c'est une déformation qui se propage, comme les rides à la surface de l'eau.`,
          cap: `Trois propriétés des ondes : elles se propagent sans emporter de matière, elles se croisent en s'additionnant, et deux sources créent des zones où elles s'annulent.`,
          points: [
            `Une onde est <b>étalée</b> : elle occupe toute une région à la fois. On ne peut pas dire « elle est ici ».`,
            `Elle transporte de l'énergie, <b>pas de matière</b> : le bouchon monte et descend, il n'avance pas avec la vague.`,
            `Elle se décrit par sa <b>longueur d'onde</b> (distance entre deux crêtes), sa fréquence (nombre de crêtes par seconde) et son amplitude (hauteur).`,
            `Deux ondes qui se rencontrent ne se cognent pas : elles <b>s'additionnent</b>, puis continuent. Crête + crête donne une crête plus haute ; crête + creux donne zéro.`,
            `C'est l'<b>interférence</b> : avec deux sources, on obtient des zones très agitées et des zones calmes. Aucune bille ne sait faire cela.`,
            `Face à deux trous, une onde passe par <b>les deux à la fois</b>.`
          ],
          fact: `Le son, la lumière, les ondes radio, les vagues et les tremblements de terre sont des ondes. Vers 1900, on pensait que le monde se divisait en deux familles bien séparées : la matière, faite de particules, et la lumière, faite d'ondes.`
        },
        wavefn: {
          title: `La fonction d'onde`,
          lead: `Un électron arrive en un point, comme une particule, mais se répartit comme une onde. Pour décrire cela, les physiciens utilisent un seul outil : la fonction d'onde, notée ψ (psi).`,
          cap: `Une particule enfermée dans une boîte. En haut : sa fonction d'onde ψ. Au milieu : |ψ|², les chances de la trouver à chaque endroit. En bas : les positions trouvées, mesure après mesure, chaque fois sur une nouvelle particule préparée de la même façon.`,
          points: [
            `La fonction d'onde est une onde, mais <b>pas une onde de matière</b>. Ce n'est pas l'électron qui est étalé : c'est une onde de possibilités.`,
            `Sa hauteur élevée au carré, |ψ|², donne la <b>probabilité</b> de trouver la particule à chaque endroit si l'on mesure. C'est la règle de Max Born (1926).`,
            `Entre deux mesures, ψ évolue de façon parfaitement régulière et prévisible, selon l'<b>équation de Schrödinger</b>. Elle se propage, interfère et traverse les barrières, comme une onde.`,
            `Au moment de la mesure, on trouve la particule <b>entière, en un seul point</b>. Lequel ? Le hasard décide, en respectant |ψ|².`,
            `ψ peut être positive ou négative, et deux morceaux de ψ peuvent s'annuler. C'est ce qui crée les endroits où l'on ne trouve jamais la particule. Une simple probabilité ne sait pas faire cela.`,
            `« Où était la particule avant la mesure ? » La théorie ne le dit pas, et les expériences indiquent que la question n'a pas de réponse.`
          ],
          fact: `On ne peut pas observer ψ directement. On ne voit que des points d'impact, un par particule. C'est en répétant la mesure des milliers de fois que le dessin de |ψ|² apparaît, exactement comme prévu.`
        }
      },
      quizLead: `Vingt-quatre questions. Prends ton temps.`,
      quiz: [
        { q: `Que donne |ψ|², le carré de la fonction d'onde ?`, o: [`La vitesse de la particule`, `La probabilité de trouver la particule à cet endroit`, `La masse de la particule`], a: 1, e: `C'est la règle de Born : ψ est une onde de possibilités, et son carré donne les chances de chaque résultat.` },
        { q: `Quand une vague passe sous un bouchon, qu'est-ce qui se déplace avec la vague ?`, o: [`Le bouchon`, `L'eau`, `L'énergie, pas la matière`], a: 2, e: `Le bouchon monte et descend sur place : une onde transporte de l'énergie sans transporter de matière.` }
      ]
    },
    en: {
      ui: { m1: `One wave`, m2: `Two waves cross`, m3: `Two sources`, measure: `Measure`, measure100: `100 measurements` },
      cv: {
        pcPos: `position of the red ball`, pcSpeed: `speed`, pcOne: `in one single place|at every instant`, pcTraj: `it follows a path`, pcCount: `they can be counted: 2`, pcColl: `two particles|collide`,
        wvLam: `wavelength λ`, wvAmp: `amplitude`, wvCork: `The cork goes up and down, it does not move along`, wvDir: `the wave moves on`, wvAdd: `Bump + bump: they add up`, wvCancel: `Bump + dip: they cancel`, wvAfter: `Then each one carries on, intact`, wvSrc: `two sources`, wvCalm: `Calm lines: the two waves cancel there`,
        wfPsi: `ψ: the wave function (it vibrates)`, wfProb: `|ψ|²: chances of finding the particle`, wfFound: `particles found`, wfNever: `never here`
      },
      ana: {
        wave: [`The "Mexican wave" in a stadium: the wave runs right round the stands, but each spectator simply stands up and sits down again in the same seat. What travels is the motion, not the people.`, `The stadium wave needs spectators, and sound needs air. Light travels even through empty space: no matter ripples, only electric and magnetic fields.`],
        wavefn: [`A weather map of the chance of rain: 80 % here, 10 % over there. The map is not the rain. It changes hour by hour according to precise rules, and when you step outside, it either rains or it does not. ψ is the map; measuring is stepping outside to look.`, `On a weather map, two chances of rain always add up. Two wave functions can cancel and give zero. And rain has hidden causes in the atmosphere; for the electron, none has been found.`]
      },
      more: {
        wavefn: [
          `In fact ψ is a complex number: it has two components at every place. The animation shows only one.`,
          `The states drawn here are stationary states: ψ vibrates on the spot and |ψ|² does not change in time. They are the "notes" of the box, with energies E₁, 4 E₁ and 9 E₁.`,
          `For several particles ψ no longer lives in our three-dimensional space but in an abstract space with three dimensions per particle. That is one reason why it cannot really be drawn.`
        ]
      },
      ch: {
        particle: {
          title: `First: what is a particle?`,
          lead: `Before talking about strangeness, two simple ideas are needed. The first: a particle is like a tiny marble.`,
          cap: `Two balls in a box. At every instant each one has a definite position and a definite speed.`,
          points: [
            `A particle is <b>in one single place</b> at every instant. You can say "it is here".`,
            `It follows a <b>path</b>: if you know its position and speed now, you can calculate where it will be later.`,
            `It is <b>whole</b>: you find one marble or none, never half a marble. They can be counted one by one.`,
            `Two particles that meet <b>collide</b> and bounce off. They cannot be in the same place.`,
            `Faced with two holes, a marble goes through one <b>or</b> the other.`
          ],
          fact: `Until 1900 all matter seemed to be made this way: grains (atoms, then electrons) obeying Newton's laws. This is still the picture we have in mind when we say "particle".`
        },
        wave: {
          title: `Next: what is a wave?`,
          lead: `Second simple idea. A wave is not an object: it is a disturbance that spreads, like ripples on the surface of water.`,
          cap: `Three properties of waves: they travel without carrying matter along, they cross by adding up, and two sources create zones where they cancel.`,
          points: [
            `A wave is <b>spread out</b>: it occupies a whole region at once. You cannot say "it is here".`,
            `It carries energy, <b>not matter</b>: the cork goes up and down, it does not travel with the wave.`,
            `It is described by its <b>wavelength</b> (distance between two crests), its frequency (number of crests per second) and its amplitude (height).`,
            `Two waves that meet do not collide: they <b>add up</b>, then carry on. Crest + crest gives a higher crest; crest + trough gives zero.`,
            `This is <b>interference</b>: with two sources you get very agitated zones and calm zones. No marble can do that.`,
            `Faced with two holes, a wave goes through <b>both at once</b>.`
          ],
          fact: `Sound, light, radio waves, sea waves and earthquakes are all waves. Around 1900 the world seemed to divide into two quite separate families: matter, made of particles, and light, made of waves.`
        },
        wavefn: {
          title: `The wave function`,
          lead: `An electron arrives at one point, like a particle, but spreads like a wave. To describe this, physicists use a single tool: the wave function, written ψ (psi).`,
          cap: `A particle shut in a box. Top: its wave function ψ. Middle: |ψ|², the chances of finding it at each place. Bottom: the positions found, measurement after measurement, each time on a new particle prepared in the same way.`,
          points: [
            `The wave function is a wave, but <b>not a wave of matter</b>. It is not the electron that is spread out: it is a wave of possibilities.`,
            `Its height squared, |ψ|², gives the <b>probability</b> of finding the particle at each place if you measure. This is Max Born's rule (1926).`,
            `Between two measurements ψ evolves in a perfectly regular and predictable way, following the <b>Schrödinger equation</b>. It spreads, interferes and goes through barriers, like a wave.`,
            `At the moment of measurement the particle is found <b>whole, at a single point</b>. Which one? Chance decides, in line with |ψ|².`,
            `ψ can be positive or negative, and two pieces of ψ can cancel. That is what creates the places where the particle is never found. A plain probability cannot do that.`,
            `"Where was the particle before the measurement?" The theory does not say, and experiments indicate that the question has no answer.`
          ],
          fact: `ψ cannot be observed directly. All we see are points of impact, one per particle. It is by repeating the measurement thousands of times that the pattern of |ψ|² appears, exactly as predicted.`
        }
      },
      quizLead: `Twenty-four questions. Take your time.`,
      quiz: [
        { q: `What does |ψ|², the square of the wave function, give?`, o: [`The speed of the particle`, `The probability of finding the particle at that place`, `The mass of the particle`], a: 1, e: `This is Born's rule: ψ is a wave of possibilities, and its square gives the chances of each result.` },
        { q: `When a wave passes under a cork, what travels with the wave?`, o: [`The cork`, `The water`, `Energy, not matter`], a: 2, e: `The cork goes up and down on the spot: a wave carries energy without carrying matter.` }
      ]
    },
    da: {
      ui: { m1: `Én bølge`, m2: `To bølger mødes`, m3: `To kilder`, measure: `Mål`, measure100: `100 målinger` },
      cv: {
        pcPos: `den røde kugles position`, pcSpeed: `fart`, pcOne: `ét bestemt sted|i hvert øjeblik`, pcTraj: `den følger en bane`, pcCount: `de kan tælles: 2`, pcColl: `to partikler|støder sammen`,
        wvLam: `bølgelængde λ`, wvAmp: `amplitude`, wvCork: `Proppen går op og ned, den følger ikke med`, wvDir: `bølgen bevæger sig`, wvAdd: `Top + top: de lægges sammen`, wvCancel: `Top + dal: de ophæver hinanden`, wvAfter: `Derefter fortsætter hver bølge uændret`, wvSrc: `to kilder`, wvCalm: `Rolige linjer: her ophæver de to bølger hinanden`,
        wfPsi: `ψ: bølgefunktionen (den svinger)`, wfProb: `|ψ|²: chancen for at finde partiklen`, wfFound: `fundne partikler`, wfNever: `aldrig her`
      },
      ana: {
        wave: [`»Bølgen« på et stadion: bølgen løber hele vejen rundt på tribunerne, men hver tilskuer rejser sig bare op og sætter sig igen på sin plads. Det, der bevæger sig, er bevægelsen, ikke menneskene.`, `Stadionbølgen har brug for tilskuere, og lyd har brug for luft. Lys bevæger sig selv gennem det tomme rum: intet stof svinger, kun elektriske og magnetiske felter.`],
        wavefn: [`Et vejrkort over risikoen for regn: 80 % her, 10 % derovre. Kortet er ikke regnen. Det ændrer sig time for time efter præcise regler, og når du går udenfor, regner det, eller også regner det ikke. ψ er kortet; at måle er at gå ud og se efter.`, `På et vejrkort lægges to regnrisici altid sammen. To bølgefunktioner kan ophæve hinanden og give nul. Og regn har skjulte årsager i atmosfæren; for elektronen har man ikke fundet nogen.`]
      },
      more: {
        wavefn: [
          `I virkeligheden er ψ et komplekst tal: den har to komponenter hvert sted. Animationen viser kun den ene.`,
          `De tilstande, der er tegnet her, er stationære tilstande: ψ svinger på stedet, og |ψ|² ændrer sig ikke med tiden. De er kassens »toner« med energierne E₁, 4 E₁ og 9 E₁.`,
          `For flere partikler lever ψ ikke længere i vores tredimensionale rum, men i et abstrakt rum med tre dimensioner pr. partikel. Det er en af grundene til, at man ikke rigtig kan tegne den.`
        ]
      },
      ch: {
        particle: {
          title: `Først: hvad er en partikel?`,
          lead: `Før vi taler om det mærkelige, skal vi bruge to enkle idéer. Den første: en partikel er som en lillebitte kugle.`,
          cap: `To kugler i en kasse. I hvert øjeblik har hver af dem en bestemt position og en bestemt fart.`,
          points: [
            `En partikel er <b>ét bestemt sted</b> i hvert øjeblik. Man kan sige: »den er her«.`,
            `Den følger en <b>bane</b>: kender man dens position og fart nu, kan man beregne, hvor den er senere.`,
            `Den er <b>hel</b>: man finder én kugle eller ingen, aldrig en halv. De kan tælles én for én.`,
            `To partikler, der mødes, <b>støder sammen</b> og preller af. De kan ikke være samme sted.`,
            `Foran to huller går en kugle gennem det ene <b>eller</b> det andet.`
          ],
          fact: `Indtil 1900 så alt stof ud til at være bygget sådan: små korn (atomer og senere elektroner), der følger Newtons love. Det er stadig det billede, vi har i hovedet, når vi siger »partikel«.`
        },
        wave: {
          title: `Dernæst: hvad er en bølge?`,
          lead: `Den anden enkle idé. En bølge er ikke en ting: den er en forstyrrelse, der breder sig, som ringe på vandet.`,
          cap: `Tre egenskaber ved bølger: de breder sig uden at tage stof med, de krydser hinanden ved at lægges sammen, og to kilder skaber zoner, hvor de ophæver hinanden.`,
          points: [
            `En bølge er <b>bredt ud</b>: den fylder et helt område på én gang. Man kan ikke sige: »den er her«.`,
            `Den transporterer energi, <b>ikke stof</b>: proppen går op og ned, den følger ikke med bølgen.`,
            `Den beskrives ved sin <b>bølgelængde</b> (afstanden mellem to toppe), sin frekvens (antal toppe pr. sekund) og sin amplitude (højde).`,
            `To bølger, der mødes, støder ikke sammen: de <b>lægges sammen</b> og fortsætter så. Top + top giver en højere top; top + dal giver nul.`,
            `Det er <b>interferens</b>: med to kilder får man zoner med kraftig bevægelse og rolige zoner. Det kan ingen kugle gøre.`,
            `Foran to huller går en bølge gennem <b>begge på én gang</b>.`
          ],
          fact: `Lyd, lys, radiobølger, havbølger og jordskælv er alle bølger. Omkring 1900 mente man, at verden var delt i to helt adskilte familier: stof, der består af partikler, og lys, der består af bølger.`
        },
        wavefn: {
          title: `Bølgefunktionen`,
          lead: `En elektron ankommer i ét punkt, som en partikel, men fordeler sig som en bølge. For at beskrive det bruger fysikerne ét værktøj: bølgefunktionen, som skrives ψ (psi).`,
          cap: `En partikel spærret inde i en kasse. Øverst: dens bølgefunktion ψ. I midten: |ψ|², chancen for at finde den hvert sted. Nederst: de fundne positioner, måling efter måling, hver gang på en ny partikel, der er forberedt på samme måde.`,
          points: [
            `Bølgefunktionen er en bølge, men <b>ikke en bølge af stof</b>. Det er ikke elektronen, der er bredt ud: det er en bølge af muligheder.`,
            `Dens højde i anden potens, |ψ|², giver <b>sandsynligheden</b> for at finde partiklen hvert sted, hvis man måler. Det er Max Borns regel (1926).`,
            `Mellem to målinger udvikler ψ sig helt regelmæssigt og forudsigeligt efter <b>Schrödingerligningen</b>. Den breder sig, interfererer og går gennem barrierer, som en bølge.`,
            `I måleøjeblikket finder man partiklen <b>hel, i ét enkelt punkt</b>. Hvilket? Det afgør tilfældigheden, i overensstemmelse med |ψ|².`,
            `ψ kan være positiv eller negativ, og to stykker af ψ kan ophæve hinanden. Det er det, der skaber de steder, hvor man aldrig finder partiklen. Det kan en almindelig sandsynlighed ikke.`,
            `»Hvor var partiklen før målingen?« Det siger teorien ikke, og forsøgene tyder på, at spørgsmålet ikke har noget svar.`
          ],
          fact: `Man kan ikke iagttage ψ direkte. Man ser kun nedslagspunkter, ét pr. partikel. Det er ved at gentage målingen tusindvis af gange, at mønstret |ψ|² kommer frem, præcis som forudsagt.`
        }
      },
      quizLead: `Fireogtyve spørgsmål. Tag dig god tid.`,
      quiz: [
        { q: `Hvad giver |ψ|², kvadratet på bølgefunktionen?`, o: [`Partiklens fart`, `Sandsynligheden for at finde partiklen det sted`, `Partiklens masse`], a: 1, e: `Det er Borns regel: ψ er en bølge af muligheder, og dens kvadrat giver chancen for hvert resultat.` },
        { q: `Når en bølge passerer under en prop, hvad bevæger sig så med bølgen?`, o: [`Proppen`, `Vandet`, `Energien, ikke stoffet`], a: 2, e: `Proppen går op og ned på stedet: en bølge transporterer energi uden at transportere stof.` }
      ]
    }
  };

  const fix = (s, fr) => { if (fr) s = s.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); return s.replace(/(\d) %/g, '$1\u00a0%'); };
  const walk = (o, fr) => { for (const k in o) { if (typeof o[k] === 'string') o[k] = fix(o[k], fr); else if (o[k] && typeof o[k] === 'object') walk(o[k], fr); } };
  for (const l of ['fr', 'en', 'da']) {
    const a = add[l];
    for (const b of [add2[l], add3[l], add4[l], add5[l], add6[l]]) { Object.assign(a.ui, b.ui); Object.assign(a.cv, b.cv); Object.assign(a.ch, b.ch); a.quiz = a.quiz.concat(b.quiz); a.quizLead = b.quizLead; if (b.parts) a.parts = b.parts; }
    walk(a, l === 'fr');
    Object.assign(D[l].ui, a.ui); Object.assign(D[l].cv, a.cv); Object.assign(D[l].ch, a.ch);
    D[l].parts = a.parts; const mo = add4[l].more; walk(mo, l === 'fr'); for (const k in mo) D[l].ch[k].more = mo[k]; const an = add5[l].ana; walk(an, l === 'fr'); for (const k in an) D[l].ch[k].ana = an[k]; const a6 = add6[l]; walk(a6.ana, l === 'fr'); walk(a6.more, l === 'fr'); for (const k in a6.ana) D[l].ch[k].ana = a6.ana[k]; for (const k in a6.more) D[l].ch[k].more = a6.more[k]; D[l].ch.quiz.lead = a.quizLead; D[l].ch.quiz.q = D[l].ch.quiz.q.concat(a.quiz);
  }
})();
