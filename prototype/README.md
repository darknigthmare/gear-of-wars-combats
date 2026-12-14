# Prototype jouable de Gears of War Combats

Ouvrir **Gears_Combats_Prototype.html** dans un navigateur moderne en conservant à côté tous les fichiers adjacents **Gears_Combats_Assets_XX.js** issus du même build. Le HTML et ces scripts forment le paquet hors ligne : les images natives, le code et les styles sont inclus. Il fonctionne en ouvrant directement le fichier HTML, sans compte, serveur, installation ni connexion réseau. Un véritable monofichier peut également être reconstruit avec la commande indiquée plus bas. Le dossier source peut être servi localement pour travailler sur `index.html`.

## Contenu réellement jouable

- Duel de profil : Marcus Fenix contre le général RAAM contrôlé par l’ordinateur.
- Boss Berserker : charge vers un mur, écrasement, ouverture vulnérable et trois phases.
- King Raven : simulation non canonique contre un véhicule allié, bombardements annoncés, moteur vulnérable et trois phases.
- Déplacement, coup léger, coup lourd, garde avec jauge, esquive temporairement invulnérable, tir, chargeur de huit tirs, recharge active et tir spécial.
- Recharge parfaite : deux tirs renforcés de 10 %, arrondis à l’entier. Erreur de timing : enrayage temporaire.
- Chronomètre, vie, jauge spéciale, série de coups, score, pause, victoire, défaite et reprise.
- Choix du décor indépendant de la rencontre : Ephyra, Gridlock de Gears of War 4, puis Regency, Nexus, Vasgar, River, Tomb, Village et Dawn de Gears 5. Les huit derniers utilisent chacun six PNG séparés lorsque leur ensemble est chargé.
- Parallaxe horizontale modérée, sol fixe et option « Réduire les mouvements », initialisée selon la préférence du navigateur.
- Commandes clavier AZERTY et QWERTY, tactiles et manettes compatibles avec l’API standard du navigateur.

Les chiffres et les phases de combat sont des propositions d’adaptation 2D. Les silhouettes dessinées dans le code sont des volumes temporaires. Les illustrations embarquées, lorsqu’elles sont disponibles, sont des poses fixes animées par déplacement et oscillation ; elles ne constituent pas encore des séries d’animation finalisées. Le King Raven reste une simulation explicitement séparée du récit officiel.

Le prototype embarque les poses neutres de Marcus et de RAAM, puis, depuis la passe V16 du 14 décembre 2026, les références fixes existantes de Berserker (V9) et du King Raven (V4). Ces deux boss affichent désormais leurs PNG dans les rencontres correspondantes. Berserker conserve une pose fixe pendant ses déplacements ; le rotor du King Raven est lui aussi figé dans son illustration. Le contrôle canonique détaillé et les dessins des gestes restent à finaliser.

L’option « Afficher les illustrations des combattants » s’applique aux quatre sujets. La désactiver, ou charger une rencontre dont l’image manque, affiche le volume mécanique correspondant. Les annonces de charge, les zones de bombardement et les signaux dorés d’ouverture restent visibles avec les deux rendus. Le texte de faiblesse de Berserker est placé au-dessus de son illustration. Le repère du King Raven suit le moteur visible sur son illustration ; l’ouverture de vulnérabilité s’applique toujours à toute la hitbox du véhicule. Les hitboxes, les dégâts et les phases sont conservés. Les autres PNG, y compris Dom et Theron, restent des références de production sans personnage jouable supplémentaire.

## Choisir un décor

Le sélecteur au-dessus de l’arène permet de changer de décor avant ou pendant le combat. Ce choix conserve la rencontre, la vie, les jauges, les positions et le chronomètre. Ephyra reste le choix initial et utilise son fond peint existant.

Gridlock, Regency, Nexus, Vasgar, River, Tomb, Village et Dawn affichent « Décor en profondeur » lorsque leurs six images ont toutes été décodées. Si l’une manque ou échoue au chargement, l’ensemble revient au master fixe du décor sélectionné, signalé par « Décor fixe ». Si ce master manque également, le décor géométrique de secours reste disponible. Aucune partie d’un ensemble incomplet n’est superposée au master. Le contrôle des illustrations des combattants est indépendant de ce choix.

L’option « Réduire les mouvements » arrête la parallaxe, les oscillations décoratives et le tremblement de caméra. Les déplacements, les attaques et leurs signaux continuent de suivre le moteur de combat. Les flèches restent utilisables pour parcourir le sélecteur ; cliquer ou tabuler dans l’arène rend les commandes de combat au clavier.

### Composition des six plans

Les quarante-huit PNG V17 à V20 conservent leur cadre complet et leur transparence d’origine. Le rendu les normalise dans le canevas logique de **1 200 × 675** sans modifier les fichiers. Le sol physique reste à **y = 545** pour les neuf décors et les trois rencontres. Son tablier peint remonte derrière l’architecture et les props pour couvrir les raccords ; cette extension visuelle ne déplace aucune hitbox.

| Ordre de dessin | Plan | Déplacement horizontal relatif |
|---|---|---|
| 1 | `far` : ciel ou atmosphère de caverne | 0,04 |
| 2 | `horizon` : lointains | 0,15 |
| 3 | `floor` : sol et tablier arrière | 0, fixe |
| 4 | `architecture` : bâtiments, monuments, voûtes et piliers | 0,36 |
| 5 | `mid` : véhicules, jardinières, capsule et petits obstacles visuels | 0,65 |
| 6 | Combattants et véhicules de la rencontre | Coordonnées du moteur |
| 7 | `foreground` : éléments proches | 1,12 ; opacité limitée à 12 % |
| 8 | Effets, zones de danger et indications du combat | Coordonnées du moteur |

La course de référence de la parallaxe est limitée à ±10 pixels logiques. Aucune parallaxe verticale n’est appliquée. Le plan atmosphérique déborde de deux pixels pour couvrir le bord pendant son déplacement. L’ordre du tablier de sol, derrière l’architecture et les props, évite qu’il masque leurs bases. Les indications du combat restent au-dessus du premier plan.

Le plan `mid` de Vasgar possède un ancrage statique de **−55 pixels logiques en y**, appliqué après normalisation dans le cadre 1 200 × 675. Ses bases visibles se trouvent ainsi vers y526, environ 19 pixels au-dessus de la ligne physique y545. Cet ancrage compense le placement dans le PNG natif ; il reste identique avec ou sans réduction des mouvements. Tous les autres ancrages valent zéro. Le sol, les acteurs et les hitboxes conservent leurs coordonnées, et aucun pixel du fichier source n’est déplacé ou modifié.

Les scènes reprennent des vues de production identifiées pour chaque opus. Leur cadrage latéral et la bande de déplacement sont une adaptation au prototype : les images ne certifient pas une reproduction géométrique intégrale des niveaux 3D. Ces huit ensembles ne valident pas encore tous les décors du catalogue ni les animations de leurs éléments. Nexus reprend la galerie humide à capsule documentée dans Gears 5 Operation 5 ; Vasgar reprend le hall de billetterie de la carte multijoueur. Ils ne représentent pas l’intégralité de ces lieux. Les proportions, certains intervalles et les contours de profondeur restent des adaptations 2D ; aucune fidélité 1:1 n’est certifiée.

River utilise l’intérieur de taverne documenté par Julius Peters pour Gears 5 Operation 5 : enduit bordeaux, quatre ouvertures et charpente rompue. Tomb reprend le cimetière de Gears 5 Operation 6, documenté par Adam Bodden. Les deux ensembles V19 conservent leurs masters V9 et V10 comme référence de cadrage et comme secours fixe. Dans River, le PNG du sol devient pleinement opaque vers y455 ; l’architecture et les extérieurs couvrent la bande arrière aux lignes contrôlées dès y420. Les barricades restent derrière le sol physique y545. Les très faibles résidus d’alpha et les écarts de reconstruction sont suivis dans les journaux visuels.

Village et Dawn utilisent chacun six nouveaux plans V20 et conservent leur master V7 comme secours fixe. Leurs ancrages statiques sont nuls ; le sol reste à y545 et les plans ne reçoivent aucune parallaxe verticale. Leur cadrage et leur étagement restent des adaptations 2D à examiner dans la revue des sources et des compositions.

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

`engine.js` expose un moteur déterministe à 60 mises à jour par seconde, indépendant du rendu. `app.js` gère le canvas, les commandes et l’interface. `index.html` contient les styles et le balisage. `build.mjs` produit le paquet hors ligne ou, avec `--standalone`, le monofichier. `tests.cjs` vérifie les interactions critiques et `qa-v20-bundle.cjs` vérifie les octets et l’ordre de chargement du paquet courant. Les contrôles V16, V17, V18 et V19 sont conservés comme historiques.

Les actifs peuvent être indiqués avant le chargement par `window.GEARS_ASSETS`. `asset-map.json` contient les 61 clés : quatre sujets, neuf masters et quarante-huit plans séparés. Les sources utilisent les fichiers sous `../assets/`. Pour les deux distributions, la carte contient les mêmes clés et les noms relatifs au dossier `assets`. Le constructeur signale les fichiers absents et le nombre de plans intégrés par scène, puis retire les chemins relatifs des images. Il arrête la construction si la déclaration des chemins du rendu n’est plus reconnue.

Depuis la racine du dépôt :

```bash
node prototype/build.mjs
node prototype/build.mjs --standalone
node prototype/qa-v20-render.cjs . docs/qa_v20
node prototype/qa-v20-bundle.cjs . docs/qa_v20
```

La première commande produit `Gears_Combats_Prototype.html` et ses scripts de données adjacents. Leur nombre dépend du volume des PNG ; conserver tous ceux du même build. Chaque script reste sous 8 Mio. Le HTML initialise `window.GEARS_EMBEDDED_ASSETS` et son alias `window.GEARS_ASSETS`, puis charge les scripts locaux classiques dans l’ordre avant le moteur et l’application. Les images sont des URI de données ; aucune requête `fetch`, aucun module ni accès à une API n’intervient. Le dossier `assets/` n’est pas requis pour ouvrir ce paquet déjà construit.

La deuxième commande produit séparément **Gears_Combats_Prototype_Standalone.html** : les mêmes 61 images, le code et les styles tiennent dans un seul HTML, ignoré par git. La troisième contrôle le rendu Canvas et enregistre ses sources ; la quatrième vérifie les 61 PNG octet par octet, les tailles et l’ordre des scripts, l’absence de dépendance externe et la reconstruction exacte du monofichier V20 à partir du paquet. Elle compare aussi le HTML, les styles et le code aux sources courantes, puis vérifie que les 47 anciens PNG et `engine.js` restent ceux de V19. Aucune image n’est recompressée ou redimensionnée par ces commandes. Le monofichier est écrit par parties et comparé par lecture bornée, afin de conserver exactement les mêmes octets sans plusieurs copies complètes du grand HTML en mémoire.

La reconstruction historique V17 reste documentée dans son rapport : 37 316 098 octets, SHA-256 `947318b8acb901e989e74d89b5122ad4bcd55622d8648474e00f54d3174dd42b`, à partir de la révision `1e59a898b5ad535390ae0dde09e9441f820c3e22`. Les commandes et scripts V17 se relancent sur cette révision. Le constructeur courant produit V20 et ne réécrit aucun rapport historique.

Les cinq clés existantes restent compatibles :

```json
{
  "marcus": "marcus_neutral_cutout.png",
  "raam": "characters_v5/raam_gow1_fullbody.png",
  "berserker": "bosses_v9/berserker_gears2006_fullbody.png",
  "king_raven": "bosses_v4/boss_king_raven_reference_v4.png",
  "stage": "stage_ephyra.png"
}
```

Les clés de décors V17 à V20 et leurs chemins relatifs sont les suivants. `<role>` représente `far`, `horizon`, `architecture`, `mid`, `floor` ou `foreground`.

| Clé | Fichier sous `assets/` |
|---|---|
| `stage_gridlock_gow4_master` | `stages_v6/gridlock_gow4_master.png` |
| `stage_regency_g5_master` | `stages_v8/regency_gears5_master.png` |
| `stage_gridlock_gow4_<role>` | `stage_layers_v17/stage_gridlock_gow4/<role>.png` |
| `stage_regency_g5_<role>` | `stage_layers_v17/stage_regency_g5/<role>.png` |
| `stage_nexus_g5_master` | `stages_v8/nexus_gears5_master.png` |
| `stage_vasgar_airport_master` | `stages_v18/vasgar_gears5_ticket_hall_master.png` |
| `stage_nexus_g5_<role>` | `stage_layers_v18/stage_nexus_g5/<role>.png` |
| `stage_vasgar_airport_<role>` | `stage_layers_v18/stage_vasgar_airport/<role>.png` |
| `stage_river_g5_master` | `stages_v9/river_gears5_tavern_master.png` |
| `stage_tomb_g5_master` | `stages_v10/tomb_gears5_cemetery_master.png` |
| `stage_river_g5_<role>` | `stage_layers_v19/stage_river_g5/<role>.png` |
| `stage_tomb_g5_<role>` | `stage_layers_v19/stage_tomb_g5/<role>.png` |
| `stage_village_g5_master` | `stages_v7/village_gears5_master.png` |
| `stage_dawn_g5_master` | `stages_v7/dawn_gears5_master.png` |
| `stage_village_g5_<role>` | `stage_layers_v20/stage_village_g5/<role>.png` |
| `stage_dawn_g5_<role>` | `stage_layers_v20/stage_dawn_g5/<role>.png` |

## Validation

Lancer `node tests.cjs` pour vérifier la garde, l’esquive, les bornes inclusives de recharge, son bonus limité, l’enrayage, les dégâts de faiblesse, la progression de phase, la portée du corps à corps, les zones du véhicule, la pause et les résultats, ainsi que les bornes de simulation. Le contrôle V16 des boss illustrés reste présent. La passe V17 ajoute un test de rendu couvrant le chargement incomplet puis complet des six plans, le bon master de secours, l’absence du master, l’ordre de dessin, le sol fixe, la préférence de mouvement réduit, la conservation de l’état du combat et la navigation native du sélecteur au clavier. Les **17 tests** ont été exécutés avec succès le 14 décembre 2026. Le hasard des effets est séparé du hasard de l’IA.

Les deux rencontres de boss ont également été rendues et inspectées en 1200 × 675 avec le canvas natif lors de la passe V16, en chargeant les cinq vrais PNG. Leurs illustrations, le repli sans image, les signaux d’ouverture et la charge de Berserker passent ce contrôle ; le duel conserve les images de Marcus et RAAM. Les rapports et captures de la reprise du 20 novembre restent historiques. Le contrôle V16 ne valide pas le rendu HTML/CSS responsive dans un navigateur ni une manette physique.

Le [rapport V16 et ses captures](../docs/qa_v16/render-report-v16.json) sont conservés séparément. Depuis la racine du dépôt, `node prototype/qa-v16-render.cjs . docs/qa_v16` reproduit le contrôle avec `@napi-rs/canvas` installé localement, ou avec les dépendances du runtime désigné par `CODEX_PRIMARY_RUNTIME_NODE_MODULES`.

Le contrôle V17 charge les 19 vrais PNG, rend les deux nouveaux décors dans les trois rencontres et vérifie leur repli sur le master. Il vérifie également la parallaxe horizontale avec sol fixe, la conservation d’Ephyra, les signaux des boss et le centrage du canevas pour une arène carrée. Ce contrôle se reproduit sur la révision V17 avec `node prototype/qa-v17-render.cjs . docs/qa_v17` et les mêmes dépendances. Le [rapport V17](../docs/qa_v17/render-report-v17.json) liste les SHA-256 des fichiers chargés et les captures. Ce contrôle du canvas ne constitue pas un contrôle du HTML/CSS dans un navigateur ni de la fidélité canonique des images.

Le [rapport du paquet et du monofichier](../docs/qa_v17/build-report-v17.json) conserve les hashes du HTML, des six scripts et de la sortie monofichier, ainsi que l’identité des 19 sources. Le test du paquet passe séparément des 17 tests de gameplay et de rendu. Le changement de distribution n’a modifié ni `app.js`, ni `engine.js`, ni `index.html`, ni les PNG validés par les captures V17.

La passe V18 conserve ces fichiers historiques et ajoute deux contrôles distincts. Le [rapport de rendu V18](../docs/qa_v18/render-report-v18.json) charge les 33 vrais PNG, vérifie les deux nouveaux décors dans les trois rencontres, le repli atomique pour chacun des six rôles manquants, le secours sans master, le sol fixe, la parallaxe horizontale et son arrêt. Les trois décors précédents restent disponibles. Les captures V18 portent sur Nexus et Vasgar ; les captures V17 ne sont pas régénérées. Le [rapport du paquet V18](../docs/qa_v18/build-report-v18.json) lie les sources du rendu au HTML, aux scripts adjacents et au monofichier par leurs SHA-256. Les données natives des 19 actifs V17 et le moteur sont comparés aux rapports antérieurs.

La passe V19 ajoute River et Tomb sans réécrire les preuves V16 à V18. Le [rapport de rendu V19](../docs/qa_v19/render-report-v19.json) charge les 47 PNG, contrôle les deux nouveaux décors dans les trois rencontres, puis les six cas de calque manquant, le secours sans master, la parallaxe et son arrêt. Les cinq stages précédents sont également vérifiés, y compris l’ancrage fixe de Vasgar. Les captures V19 concernent River et Tomb. Le [rapport du paquet V19](../docs/qa_v19/build-report-v19.json) vérifie la même carte de 47 actifs dans le paquet et le monofichier, leurs octets natifs et leur lien avec les sources du rendu. Les 33 PNG V18 et le moteur sont comparés aux preuves précédentes.

La passe V20 ajoute Village et Dawn et conserve les preuves V16 à V19. Le [rapport de rendu V20](../docs/qa_v20/render-report-v20.json) décode les 61 PNG, rend les deux nouveaux décors dans les trois rencontres et vérifie les six cas de plan manquant, le secours sans master, la parallaxe et son arrêt. Les sept décors précédents sont également vérifiés. Les 13 captures ont été inspectées dans la [revue visuelle du prototype V20](../docs/qa_v20/runtime_visual_review.json), y compris le centrage dans une sortie Canvas carrée. Le contrôle charge les quatre figures puis un décor à la fois pour limiter sa mémoire native ; il ne mesure pas celle d’un navigateur réel. Le [rapport du paquet V20](../docs/qa_v20/build-report-v20.json) vérifie les 61 PNG natifs dans le HTML et ses 17 scripts adjacents, tous sous 8 Mio, ainsi que la reconstruction exacte du monofichier. Les 47 sources V19 et `engine.js` restent identiques. Village et Dawn ont des ancrages statiques nuls ; les limites de détail et d’espacement des compositions restent documentées.

Ces contrôles s’exécutent en Canvas natif et en VM JavaScript. Ils ne constituent pas une ouverture réelle du paquet `file://` dans un navigateur, ni une validation responsive du HTML/CSS ou d’une manette physique. La revue visuelle des sources et des compositions reste distincte des contrôles de code.

Les fonctions `window.GearsPrototype.choose(mode)`, `start()`, `pause()` et `getState()` servent à l’inspection du combat. `chooseStage(id)`, `getStageState()` et `setReducedMotion(enabled)` exposent le choix du décor, son état de chargement et l’option de mouvement réduit. Elles ne communiquent avec aucun service externe.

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
| Décor | Ephyra fixe ; Gridlock Gears 4, Regency, Nexus, Vasgar, River, Tomb, Village et Dawn Gears 5 en six PNG séparés, repli sur leur master | Autres ensembles de six plans et animations de décor à produire |

La roulade réussie accorde également huit frames de protection contre les impacts multiples d’une même attaque géante. Les rencontres du prototype n’incluent pas d’attaques instantanément létales.
