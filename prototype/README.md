# Prototype jouable de Gears of War Combats

Ouvrir **prototype/Gears_Combats_Prototype.html** dans un navigateur moderne en conservant la hiérarchie du projet : le dossier **assets/** se trouve au même niveau que **prototype/**. Le HTML contient le code et les styles ; les 89 PNG sont chargés directement depuis leur emplacement natif. Aucun script de données adjacent n’est requis. Le paquet standard fonctionne sans compte, serveur, installation ni connexion réseau. Un monofichier autonome peut être reconstruit séparément avec la commande ci-dessous. Le dossier source peut aussi être servi localement pour travailler sur `index.html`.

## Contenu réellement jouable

- Duel de profil : Marcus Fenix contre le général RAAM contrôlé par l’ordinateur.
- Boss Berserker : charge vers un mur, écrasement, ouverture vulnérable et trois phases.
- King Raven : simulation non canonique contre un véhicule allié, bombardements annoncés, moteur vulnérable et trois phases.
- Déplacement, coup léger, coup lourd, garde avec jauge, esquive temporairement invulnérable, tir, chargeur de huit tirs, recharge active et tir spécial.
- Recharge parfaite : deux tirs renforcés de 10 %, arrondis à l’entier. Erreur de timing : enrayage temporaire.
- Chronomètre, vie, jauge spéciale, série de coups, score, pause, victoire, défaite et reprise.
- Choix du décor indépendant de la rencontre : Ephyra, Gridlock de Gears of War 4, Regency, Nexus, Vasgar, River, Tomb, Village, Dawn, Ritual et Clocktower de Gears 5, puis Jacinto de Gears of War 2 et Galangi Beach de Gears 5: Hivebusters. Ces treize décors comprennent douze ensembles de six PNG séparés, affichés lorsque leur ensemble est chargé ; Ephyra conserve son fond fixe.
- Parallaxe horizontale modérée, sol fixe et option « Réduire les mouvements », initialisée selon la préférence du navigateur.
- Commandes clavier AZERTY et QWERTY, tactiles et manettes compatibles avec l’API standard du navigateur.

Les chiffres et les phases de combat sont des propositions d’adaptation 2D. Les silhouettes dessinées dans le code sont des volumes temporaires. Les illustrations chargées, lorsqu’elles sont disponibles, sont des poses fixes animées par déplacement et oscillation ; elles ne constituent pas encore des séries d’animation finalisées. Le King Raven reste une simulation explicitement séparée du récit officiel.

Le prototype affiche les poses neutres de Marcus et de RAAM, puis, depuis la passe V16 du 14 décembre 2026, les références fixes existantes de Berserker (V9) et du King Raven (V4). Ces deux boss affichent désormais leurs PNG dans les rencontres correspondantes. Berserker conserve une pose fixe pendant ses déplacements ; le rotor du King Raven est lui aussi figé dans son illustration. Le contrôle canonique détaillé et les dessins des gestes restent à finaliser.

L’option « Afficher les illustrations des combattants » s’applique aux quatre sujets. La désactiver, ou charger une rencontre dont l’image manque, affiche le volume mécanique correspondant. Les annonces de charge, les zones de bombardement et les signaux dorés d’ouverture restent visibles avec les deux rendus. Le texte de faiblesse de Berserker est placé au-dessus de son illustration. Le repère du King Raven suit le moteur visible sur son illustration ; l’ouverture de vulnérabilité s’applique toujours à toute la hitbox du véhicule. Les hitboxes, les dégâts et les phases sont conservés. Les autres PNG, y compris Dom et Theron, restent des références de production sans personnage jouable supplémentaire.

## Choisir un décor

Le sélecteur au-dessus de l’arène permet de changer de décor avant ou pendant le combat. Ce choix conserve la rencontre, la vie, les jauges, les positions et le chronomètre. Ephyra reste le choix initial et utilise son fond peint existant.

Gridlock, Regency, Nexus, Vasgar, River, Tomb, Village, Dawn, Ritual, Clocktower, Jacinto et Galangi Beach affichent « Décor en profondeur » lorsque leurs six images ont toutes été décodées. Si l’une manque ou échoue au chargement, l’ensemble revient au master fixe du décor sélectionné, signalé par « Décor fixe ». Si ce master manque également, le décor géométrique de secours reste disponible. Aucune partie d’un ensemble incomplet n’est superposée au master. Le contrôle des illustrations des combattants est indépendant de ce choix.

L’option « Réduire les mouvements » arrête la parallaxe, les oscillations décoratives et le tremblement de caméra. Les déplacements, les attaques et leurs signaux continuent de suivre le moteur de combat. Les flèches restent utilisables pour parcourir le sélecteur ; cliquer ou tabuler dans l’arène rend les commandes de combat au clavier.

### Composition des six plans

Les soixante-douze PNG de calques V17 à V22 conservent leur cadre complet et leur transparence d’origine. Le rendu les normalise dans le canevas logique de **1 200 × 675** sans modifier les fichiers. Le sol physique reste à **y = 545** pour les treize décors et les trois rencontres. Son tablier peint remonte derrière l’architecture et les props pour couvrir les raccords ; cette extension visuelle ne déplace aucune hitbox.

| Ordre de dessin | Plan | Déplacement horizontal relatif |
|---|---|---|
| 1 | `far` : ciel ou atmosphère de caverne | 0,04 |
| 2 | `horizon` : lointains | 0,15 |
| 3 | `floor` : sol et tablier arrière | 0, fixe |
| 4 | `architecture` : bâtiments, monuments, voûtes et piliers | 0,36 |
| 5 | `mid` : véhicules, jardinières, capsule et petits obstacles visuels | 0,65 |
| 6 | Combattants et véhicules de la rencontre | Coordonnées du moteur |
| 7 | `foreground` : éléments proches | 1,12 ; opacité de 12 % ou 100 % selon le décor |
| 8 | Effets, zones de danger et indications du combat | Coordonnées du moteur |

Ritual et Clocktower utilisent un ordre propre à leurs compositions : `far`, `floor`, `horizon`, `architecture`, `mid`, combattants, puis `foreground`. Placer le sol avant l’horizon préserve les flammes basses et le brasier droit de Ritual, ainsi que la transition vers la ville de Clocktower. Leurs premiers plans utilisent une opacité de 100 % : fougères et fleurs restent aux coins, hors de la piste. Les autres compositions antérieures conservent leur ordre et l’opacité de 12 % du premier plan.

Les deux ensembles ajoutés en V22 utilisent les ordres suivants. Dans chaque cas, les cinq plans du fond précèdent les acteurs ; `foreground` est dessiné ensuite, puis les effets et les indications du combat.

| Décor V22 | Ordre des cinq plans du fond | Opacité du premier plan | Ancrages statiques verticaux |
|---|---|---|---|
| Jacinto — Gears of War 2 | `far`, `horizon`, `floor`, `architecture`, `mid` | 100 % | Tous nuls |
| Galangi Beach — Gears 5: Hivebusters | `far`, `floor`, `horizon`, `architecture`, `mid` | 100 % | Tous nuls |

Le sol passe avant l’horizon de Galangi afin de conserver les éléments bas du rivage et les foyers. Jacinto garde l’horizon derrière son tablier de sol. Aucun de ces deux décors n’ajoute de décalage vertical de raccord.

La course de référence de la parallaxe est limitée à ±10 pixels logiques. Aucune parallaxe verticale n’est appliquée. Le plan atmosphérique déborde de deux pixels pour couvrir le bord pendant son déplacement. L’ordre du tablier de sol, derrière l’architecture et les props, évite qu’il masque leurs bases. Les indications du combat restent au-dessus du premier plan.

Le plan `mid` de Vasgar possède un ancrage statique de **−55 pixels logiques en y**, appliqué après normalisation dans le cadre 1 200 × 675. Ses bases visibles se trouvent ainsi vers y526, environ 19 pixels au-dessus de la ligne physique y545. Cet ancrage compense le placement dans le PNG natif ; il reste identique avec ou sans réduction des mouvements. Tous les autres ancrages valent zéro. Le sol, les acteurs et les hitboxes conservent leurs coordonnées, et aucun pixel du fichier source n’est déplacé ou modifié.

Les scènes reprennent des vues de production identifiées pour chaque opus. Leur cadrage latéral et la bande de déplacement sont une adaptation au prototype : les images ne certifient pas une reproduction géométrique intégrale des niveaux 3D. Ces douze ensembles ne valident pas encore tous les décors du catalogue ni les animations de leurs éléments. Nexus reprend la galerie humide à capsule documentée dans Gears 5 Operation 5 ; Vasgar reprend le hall de billetterie de la carte multijoueur. Ils ne représentent pas l’intégralité de ces lieux. Les proportions, certains intervalles et les contours de profondeur restent des adaptations 2D ; aucune fidélité 1:1 n’est certifiée. La ligne des pieds à y545 reste indépendante des murs, jardinières et piédestaux peints en arrière-plan : ces formes décoratives ne décrivent pas la topologie de collision des niveaux originaux.

River utilise l’intérieur de taverne documenté par Julius Peters pour Gears 5 Operation 5 : enduit bordeaux, quatre ouvertures et charpente rompue. Tomb reprend le cimetière de Gears 5 Operation 6, documenté par Adam Bodden. Les deux ensembles V19 conservent leurs masters V9 et V10 comme référence de cadrage et comme secours fixe. Dans River, le PNG du sol devient pleinement opaque vers y455 ; l’architecture et les extérieurs couvrent la bande arrière aux lignes contrôlées dès y420. Les barricades restent derrière le sol physique y545. Les très faibles résidus d’alpha et les écarts de reconstruction sont suivis dans les journaux visuels.

Village et Dawn utilisent chacun six nouveaux plans V20 et conservent leur master V7 comme secours fixe. Leurs ancrages statiques sont nuls ; le sol reste à y545 et les plans ne reçoivent aucune parallaxe verticale. Leur cadrage et leur étagement restent des adaptations 2D à examiner dans la revue des sources et des compositions.

Jacinto ajoute les six plans V22 du gouffre et de la grue de Gears of War 2, en conservant son master V10. Galangi Beach ajoute la plage de Hivebusters, ses palmiers, ses rochers et ses deux foyers, en conservant son master V11. Leurs sources, leurs corrections et les différences de reconstruction sont détaillées dans les revues de [Jacinto](../docs/references/stage_jacinto_review_v22.json) et de [Galangi Beach](../docs/references/stage_galangi_beach_review_v22.json). Le sol de chaque ensemble couvre la largeur à y545.

Une réserve demeure sur **le bord droit de Galangi** : une étroite limite verticale devient visible à l’extrême de parallaxe droite dans la [revue indépendante de la composition](../docs/qa_v22/galangi_independent_review.json). Elle reste périphérique et le sol reste continu ; une marge ou un ajustement de cadrage devra la masquer avant une validation de la parallaxe en jeu. Les captures Canvas réduites ne lèvent pas cette réserve. Les masters de secours de Jacinto et Galangi utilisent le traitement historique plus sombre, avec une ligne horizontale de sol et des aplats sombres en bas. Ils conservent le décor choisi et la lisibilité du combat, mais diffèrent visuellement des six plans.

## Commandes

| Action | Clavier | Manette standard |
|---|---|---|
| Déplacement | Q ou A, D, flèches | Stick gauche ou croix |
| Coup léger | J | X |
| Coup lourd | K | Y |
| Tir | L maintenu | RT |
| Spécial à 100 points | I | RB |
| Garde de face | F ou flèche bas | LT |
| Esquive | Espace avec direction | A avec direction |
| Recharge active | R puis R dans la zone claire | B puis B |
| Pause | Échap | Start |

Les étiquettes manette suivent la disposition Xbox. Le navigateur peut demander un premier appui pour détecter une manette. La prise en charge matérielle n’a pas été vérifiée sur chaque modèle. Sur téléphone, les boutons tactiles restent visibles sous l’arène ; l’affichage paysage rend les distances plus faciles à lire.

## Gagner les rencontres

**Duel.** Les tirs contrôlent la distance mais le chargeur est limité. Garder réduit les dégâts ; rester continuellement en garde épuise sa jauge. Les coups lourds de RAAM sont annoncés par son armement et un signal au-dessus de sa tête.

**Berserker.** Les attaques géantes ignorent la garde. Le cercle annonce la portée de l’écrasement ; la ligne annonce la charge. Esquiver la traversée ou sortir de la zone. Quand le boss est étourdi, le signal doré ouvre une fenêtre de dégâts complets. Tirer sur le blindage fermé inflige seulement 18 % des dégâts normaux, ou 30 % pour le spécial.

**King Raven.** Quitter les cercles avant l’impact. Après la salve, viser le moteur pendant son ouverture. Les tirs s’orientent automatiquement en hauteur ; conserver de la distance horizontale avec l’appareil. Chaque phase ajoute une zone de bombardement.

## Structure et intégration

`engine.js` expose le moteur déterministe à 60 mises à jour par seconde. `app.js` gère le Canvas, les commandes et l’interface ; `index.html` contient les styles et le balisage. `asset-map.json` contient **89 clés** : quatre figures, treize masters et soixante-douze calques. Les images natives ne sont ni recadrées ni recompressées par le constructeur.

Depuis la racine du dépôt :

```bash
node prototype/build.mjs
node prototype/build.mjs --standalone
node prototype/tests.cjs
node prototype/qa-v22-render.cjs . docs/qa_v22
node prototype/qa-v22-bundle.cjs . docs/qa_v22
```

La première commande produit **prototype/Gears_Combats_Prototype.html** avec le moteur, l’application et les styles inline. Les images gardent leurs chemins relatifs `../assets/...`. Pour partager ce paquet, conserver le HTML dans `prototype/` et les PNG correspondants dans leur arborescence `assets/`. Ce format réutilise les PNG du projet et évite les anciennes copies base64 réparties dans 17 scripts JavaScript. Le retrait de ces seuls scripts V20 est tracé avec leurs tailles et SHA dans [legacy_bundle_cleanup_v21.json](../docs/qa_v21/legacy_bundle_cleanup_v21.json).

La deuxième commande produit **prototype/Gears_Combats_Prototype_Standalone.html**, un seul HTML contenant les mêmes 89 PNG en base64, ainsi que tout le code et les styles. Ce fichier est ignoré par Git et peut être reconstruit à la demande. Dans la livraison V22, le monofichier temporaire de vérification n’est pas conservé localement après comparaison exacte réussie : sa taille et son SHA figurent dans [build-report-v22.json](../docs/qa_v22/build-report-v22.json), et son retrait est tracé dans [standalone_cleanup_v22.json](../docs/qa_v22/standalone_cleanup_v22.json). L’option `--standalone` reconstitue le fichier complet à son emplacement normal.

Le mode standard ne crée aucune copie base64. Le mode autonome lit les PNG et écrit son HTML par blocs de 192 Kio, avec au plus deux octets de raccord pour l’encodage base64. La vérification compare les octets du monofichier à la reconstruction depuis les sources avec des lectures bornées. Elle ne conserve pas en mémoire un second grand HTML ni la totalité des images encodées. Pour le contrôle temporaire uniquement, la variable `GEARS_STANDALONE_OUTPUT` permet au constructeur et au vérificateur de partager un autre chemin de sortie. Une dépendance absente bloque la construction avant l’ouverture du fichier de sortie.

Les quatre sujets restent Marcus, RAAM, Berserker et King Raven. Les chemins de décors suivent le tableau ci-dessous ; `<role>` signifie `far`, `horizon`, `architecture`, `mid`, `floor` ou `foreground`. Le fichier `asset-map.json` donne chaque chemin exact.

| Décor | Master sous `assets/` | Calques sous `assets/` |
|---|---|---|
| Ephyra | `stage_ephyra.png` | Fond fixe |
| Gridlock Gears 4 | `stages_v6/gridlock_gow4_master.png` | `stage_layers_v17/stage_gridlock_gow4/<role>.png` |
| Regency Gears 5 | `stages_v8/regency_gears5_master.png` | `stage_layers_v17/stage_regency_g5/<role>.png` |
| Nexus Gears 5 | `stages_v8/nexus_gears5_master.png` | `stage_layers_v18/stage_nexus_g5/<role>.png` |
| Vasgar Gears 5 | `stages_v18/vasgar_gears5_ticket_hall_master.png` | `stage_layers_v18/stage_vasgar_airport/<role>.png` |
| River Gears 5 | `stages_v9/river_gears5_tavern_master.png` | `stage_layers_v19/stage_river_g5/<role>.png` |
| Tomb Gears 5 | `stages_v10/tomb_gears5_cemetery_master.png` | `stage_layers_v19/stage_tomb_g5/<role>.png` |
| Village Gears 5 | `stages_v7/village_gears5_master.png` | `stage_layers_v20/stage_village_g5/<role>.png` |
| Dawn Gears 5 | `stages_v7/dawn_gears5_master.png` | `stage_layers_v20/stage_dawn_g5/<role>.png` |
| Ritual Gears 5 | `stages_v10/ritual_gears5_courtyard_master.png` | `stage_layers_v21/stage_ritual_g5/<role>.png` |
| Clocktower Gears 5 | `stages_v9/clocktower_gears5_master.png` | `stage_layers_v21/stage_clocktower_g5/<role>.png` |
| Jacinto Gears 2 | `stages_v10/jacinto_gears2_collapse_master.png` | `stage_layers_v22/stage_jacinto/<role>.png` |
| Galangi Beach Hivebusters | `stages_v11/stage_galangi_beach.png` | `stage_layers_v22/stage_galangi_beach/<role>.png` |

## Vérification

`tests.cjs` couvre les 17 interactions critiques du moteur. [qa-v22-render.cjs](qa-v22-render.cjs) décode les 89 PNG, charge les quatre figures puis un décor à la fois et vérifie les treize scènes en Canvas natif. Pour Jacinto et Galangi, il contrôle les trois rencontres, l’ordre des plans, les signaux de combat, les six cas de calque manquant, le repli atomique sur le master, le secours en l’absence du master, les extrêmes de parallaxe et le mouvement réduit. Il vérifie aussi la conservation de l’état du combat au changement de décor et l’indépendance du contrôle des illustrations des combattants. Le sol physique reste à y = 545. Les captures de revue sont exportées à 800 × 450, ou 800 × 800 pour le contrôle carré ; le canevas logique reste à 1 200 × 675 et aucun PNG de production n’est redimensionné sur disque.

Le [rapport de rendu V22](../docs/qa_v22/render-report-v22.json) consigne **19 groupes de contrôles et 24 captures**. Les types de contrôles reprennent ceux de V21 : huit groupes pour les deux nouveaux décors et onze vérifications des décors conservés. La [revue visuelle runtime](../docs/qa_v22/runtime_visual_review.json) porte sur **13 captures réellement examinées** : les trois rencontres de chaque nouveau décor, leurs quatre extrêmes de parallaxe, leurs deux masters de secours et le cadrage carré de Galangi. Les onze captures des décors antérieurs ont été générées et contrôlées automatiquement ; elles ne sont pas déclarées revues visuellement dans ce rapport.

[qa-v22-bundle.cjs](qa-v22-bundle.cjs) contrôle chacun des 89 chemins natifs et de leurs SHA, l’identité du code inline, l’absence de dépendance réseau, l’absence des anciens scripts de données et la comparaison exacte du monofichier. Les **75 PNG de V21** et **`engine.js`** restent identiques au rapport précédent. Les résultats figurent dans le [rapport de bundle V22](../docs/qa_v22/build-report-v22.json). Les rapports et scripts V16 à V21 sont conservés sans modification ; pour reproduire une ancienne distribution, exécuter son constructeur à sa révision historique. Le nettoyage des 17 anciens scripts de données reste un événement historique de V21, sans nouveau retrait de ces fichiers en V22.

Ces contrôles utilisent Canvas natif et une VM JavaScript. Ils ne constituent pas une ouverture réelle du paquet `file://` dans un navigateur, ni une validation responsive du HTML/CSS, tactile réel ou manette physique. Le chargement successif des décors ne mesure pas la mémoire réelle d’un navigateur chargeant toutes les images. La fidélité des références et des compositions reste une revue visuelle distincte ; aucune conformité 1:1 n’est certifiée par ces tests.

Les fonctions `window.GearsPrototype.choose(mode)`, `start()`, `pause()` et `getState()` servent à l’inspection du combat. `chooseStage(id)`, `getStageState()` et `setReducedMotion(enabled)` exposent le décor et l’option de mouvement réduit. Elles ne communiquent avec aucun service externe.

## Étapes encore prévues dans la bible

Campagne complète, tournoi, sélection de tout le roster, coups propres à chaque personnage, cinématiques, exécutions, sprites d’animation individuels, audio final, matchs locaux à deux joueurs, jeu en ligne et rollback ne sont pas implémentés dans ce prototype. Les contenus de la bible et le contenu réellement jouable sont suivis séparément.

## Profil de règles livré

| Élément | Règle du prototype | Différence avec la cible complète |
|---|---|---|
| Duel | Une manche de 99 secondes | La cible prévoit deux manches gagnantes |
| Vie | Marcus 1 000, RAAM 1 250, Berserker 2 800, King Raven 2 400 | Valeurs de test propres à ces rencontres |
| Attaques | Léger 6/3/15 frames et 62 dégâts ; lourd 17/4/25 et 112 dégâts | Moyen, hauteurs, projections, annulations et vrais combos à intégrer |
| Spécial | Jauge unique de 100, tir de 270 dégâts | La cible prévoit trois barres, plusieurs supers et un briseur |
| Tir | 8 munitions, 58 dégâts ; 64 après recharge parfaite | Le bonus de 10 % est arrondi à l’entier le plus proche |
| Recharge normale | 72 frames | Conforme au profil de base |
| Recharge parfaite | Confirmation de 34 à 43 inclus, fin à 44, deux tirs renforcés | Conforme au profil de base |
| Recharge sûre | Confirmation de 27 à 33 ou de 44 à 50 inclus, fin à 60 | Conforme au profil de base |
| Enrayage | Fin à 102 frames, soit 72 + 30 | Conforme au profil de base |
| Interruption de recharge | Tout impact non gardé annule le chargement en cours | Verrouillage intermédiaire du chargeur à implémenter |
| Garde | Bouton, sans hauteurs ; 0 chip au corps à corps ; 10 % sur tirs, non létal en duel | Garde directionnelle, haute/basse et parfaite à intégrer |
| Posture | 100 points ; perte égale à 50 % des dégâts gardés | Valeur de consommation de test à ajuster par coup |
| Régénération de posture | Après 45 frames sans garde ni coup reçu, 15 points par seconde | Conforme au profil de base |
| Rupture | 45 frames, puis 60 points restaurés | Conforme au profil de base |
| Esquive | 30 frames ; fenêtre d’évitement de 16 frames ; retour disponible après 66 frames | Endurance et coût de 25 points non implémentés |
| Série | Impacts rapprochés dans une fenêtre de 80 frames | Le compteur ne certifie pas un combo sans échappatoire |
| Boss | Phases à 66 % puis 33 %, ouverture de faiblesse, temps limite de 180 s | Parties destructibles, caméra avancée et coopération à intégrer |
| Décor | Ephyra fixe ; Gridlock Gears 4, Regency, Nexus, Vasgar, River, Tomb, Village, Dawn, Ritual et Clocktower Gears 5, Jacinto Gears 2 et Galangi Beach Hivebusters en six PNG séparés, repli sur leur master | Autres ensembles de six plans et animations de décor à produire |

La roulade réussie accorde également huit frames de protection contre les impacts multiples d’une même attaque géante. Les rencontres du prototype n’incluent pas d’attaques instantanément létales.
