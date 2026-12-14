# Prototype jouable de Gears of War Combats

Ouvrir **Gears_Combats_Prototype.html** dans un navigateur moderne en conservant à côté les six fichiers **Gears_Combats_Assets_01.js** à **Gears_Combats_Assets_06.js**. Ces sept fichiers forment le paquet hors ligne : les images natives, le code et les styles sont inclus. Il fonctionne en ouvrant directement le fichier HTML, sans compte, serveur, installation ni connexion réseau. Un véritable monofichier peut également être reconstruit avec la commande indiquée plus bas. Le dossier source peut être servi localement pour travailler sur `index.html`.

## Contenu réellement jouable

- Duel de profil : Marcus Fenix contre le général RAAM contrôlé par l’ordinateur.
- Boss Berserker : charge vers un mur, écrasement, ouverture vulnérable et trois phases.
- King Raven : simulation non canonique contre un véhicule allié, bombardements annoncés, moteur vulnérable et trois phases.
- Déplacement, coup léger, coup lourd, garde avec jauge, esquive temporairement invulnérable, tir, chargeur de huit tirs, recharge active et tir spécial.
- Recharge parfaite : deux tirs renforcés de 10 %, arrondis à l’entier. Erreur de timing : enrayage temporaire.
- Chronomètre, vie, jauge spéciale, série de coups, score, pause, victoire, défaite et reprise.
- Choix du décor indépendant de la rencontre : Ephyra, Gridlock de Gears of War 4 et Regency de Gears 5. Gridlock et Regency utilisent chacun six PNG séparés lorsque leur ensemble est chargé.
- Parallaxe horizontale modérée, sol fixe et option « Réduire les mouvements », initialisée selon la préférence du navigateur.
- Commandes clavier AZERTY et QWERTY, tactiles et manettes compatibles avec l’API standard du navigateur.

Les chiffres et les phases de combat sont des propositions d’adaptation 2D. Les silhouettes dessinées dans le code sont des volumes temporaires. Les illustrations embarquées, lorsqu’elles sont disponibles, sont des poses fixes animées par déplacement et oscillation ; elles ne constituent pas encore des séries d’animation finalisées. Le King Raven reste une simulation explicitement séparée du récit officiel.

Le prototype embarque les poses neutres de Marcus et de RAAM, puis, depuis la passe V16 du 14 décembre 2026, les références fixes existantes de Berserker (V9) et du King Raven (V4). Ces deux boss affichent désormais leurs PNG dans les rencontres correspondantes. Berserker conserve une pose fixe pendant ses déplacements ; le rotor du King Raven est lui aussi figé dans son illustration. Le contrôle canonique détaillé et les dessins des gestes restent à finaliser.

L’option « Afficher les illustrations des combattants » s’applique aux quatre sujets. La désactiver, ou charger une rencontre dont l’image manque, affiche le volume mécanique correspondant. Les annonces de charge, les zones de bombardement et les signaux dorés d’ouverture restent visibles avec les deux rendus. Le texte de faiblesse de Berserker est placé au-dessus de son illustration. Le repère du King Raven suit le moteur visible sur son illustration ; l’ouverture de vulnérabilité s’applique toujours à toute la hitbox du véhicule. Les hitboxes, les dégâts et les phases sont conservés. Les autres PNG, y compris Dom et Theron, restent des références de production sans personnage jouable supplémentaire.

## Choisir un décor

Le sélecteur au-dessus de l’arène permet de changer de décor avant ou pendant le combat. Ce choix conserve la rencontre, la vie, les jauges, les positions et le chronomètre. Ephyra reste le choix initial et utilise son fond peint existant.

Gridlock et Regency affichent « Décor en profondeur » lorsque leurs six images ont toutes été décodées. Si l’une manque ou échoue au chargement, l’ensemble revient au master fixe du décor sélectionné, signalé par « Décor fixe ». Si ce master manque également, le décor géométrique de secours reste disponible. Aucune partie d’un ensemble incomplet n’est superposée au master. Le contrôle des illustrations des combattants est indépendant de ce choix.

L’option « Réduire les mouvements » arrête la parallaxe, les oscillations décoratives et le tremblement de caméra. Les déplacements, les attaques et leurs signaux continuent de suivre le moteur de combat. Les flèches restent utilisables pour parcourir le sélecteur ; cliquer ou tabuler dans l’arène rend les commandes de combat au clavier.

### Composition des six plans

Les douze PNG V17 conservent leur cadre complet et leur transparence d’origine. Le rendu les normalise dans le canevas logique de **1 200 × 675** sans modifier les fichiers. Le sol physique reste à **y = 545** pour les trois décors et les trois rencontres. Son tablier peint remonte derrière l’architecture et les props pour couvrir les raccords ; cette extension visuelle ne déplace aucune hitbox.

| Ordre de dessin | Plan | Déplacement horizontal relatif |
|---|---|---|
| 1 | `far` : ciel | 0,04 |
| 2 | `horizon` : lointains | 0,15 |
| 3 | `floor` : sol et tablier arrière | 0, fixe |
| 4 | `architecture` : bâtiments, monuments | 0,36 |
| 5 | `mid` : véhicules, jardinières et petits obstacles visuels | 0,65 |
| 6 | Combattants et véhicules de la rencontre | Coordonnées du moteur |
| 7 | `foreground` : éléments proches | 1,12 ; opacité limitée à 12 % |
| 8 | Effets, zones de danger et indications du combat | Coordonnées du moteur |

La course de référence de la parallaxe est limitée à ±10 pixels logiques. Aucune parallaxe verticale n’est appliquée. Le ciel déborde de deux pixels pour couvrir le bord pendant son déplacement. L’ordre du tablier de sol, derrière l’architecture et les props, évite qu’il masque leurs bases. Les indications du combat restent au-dessus du premier plan.

Les scènes reprennent des vues de production identifiées pour chaque opus. Leur cadrage latéral et la bande de déplacement sont une adaptation au prototype : les images ne certifient pas une reproduction géométrique intégrale des niveaux 3D. Ces deux ensembles ne valident pas encore tous les décors du catalogue ni les animations de leurs éléments.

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

`engine.js` expose un moteur déterministe à 60 mises à jour par seconde, indépendant du rendu. `app.js` gère le canvas, les commandes et l’interface. `index.html` contient les styles et le balisage. `build.mjs` produit le paquet hors ligne ou, avec `--standalone`, le monofichier. `tests.cjs` vérifie les interactions critiques et `qa-v17-bundle.cjs` vérifie les octets et l’ordre de chargement du paquet.

Les actifs peuvent être indiqués avant le chargement par `window.GEARS_ASSETS`. `asset-map.json` contient les 19 clés : quatre sujets, trois masters et douze plans séparés. Les sources utilisent les fichiers sous `../assets/`. Pour les deux distributions, la carte contient les mêmes clés et les noms relatifs au dossier `assets`. Le constructeur signale les fichiers absents et le nombre de plans intégrés par scène, puis retire les chemins relatifs des images. Il arrête la construction si la déclaration des chemins du rendu n’est plus reconnue.

Depuis la racine du dépôt :

```bash
node prototype/build.mjs
node prototype/build.mjs --standalone
node prototype/qa-v17-bundle.cjs
```

La première commande produit `Gears_Combats_Prototype.html` et ses six scripts de données adjacents. Chaque script reste sous 8 Mio. Le HTML initialise `window.GEARS_EMBEDDED_ASSETS` et son alias `window.GEARS_ASSETS`, puis charge les scripts locaux classiques dans l’ordre avant le moteur et l’application. Les images sont des URI de données ; aucune requête `fetch`, aucun module ni accès à une API n’intervient. Le dossier `assets/` n’est pas requis pour ouvrir ce paquet déjà construit.

La deuxième commande produit séparément **Gears_Combats_Prototype_Standalone.html** : les mêmes 19 images, le code et les styles tiennent alors dans un seul HTML de 37 316 098 octets. Ce fichier généré est ignoré par git. Pour cette passe V17, il reproduit exactement le monofichier initial, SHA-256 `947318b8acb901e989e74d89b5122ad4bcd55622d8648474e00f54d3174dd42b`. La troisième commande vérifie l’identité des 19 PNG natifs dans le paquet, les tailles et l’ordre des scripts, l’absence de dépendance externe et la reconstruction exacte du monofichier. Aucune image n’est recompressée ou redimensionnée par ces commandes.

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

Les clés V17 et leurs chemins relatifs sont les suivants. `<role>` représente `far`, `horizon`, `architecture`, `mid`, `floor` ou `foreground`.

| Clé | Fichier sous `assets/` |
|---|---|
| `stage_gridlock_gow4_master` | `stages_v6/gridlock_gow4_master.png` |
| `stage_regency_g5_master` | `stages_v8/regency_gears5_master.png` |
| `stage_gridlock_gow4_<role>` | `stage_layers_v17/stage_gridlock_gow4/<role>.png` |
| `stage_regency_g5_<role>` | `stage_layers_v17/stage_regency_g5/<role>.png` |

## Validation

Lancer `node tests.cjs` pour vérifier la garde, l’esquive, les bornes inclusives de recharge, son bonus limité, l’enrayage, les dégâts de faiblesse, la progression de phase, la portée du corps à corps, les zones du véhicule, la pause et les résultats, ainsi que les bornes de simulation. Le contrôle V16 des boss illustrés reste présent. La passe V17 ajoute un test de rendu couvrant le chargement incomplet puis complet des six plans, le bon master de secours, l’absence du master, l’ordre de dessin, le sol fixe, la préférence de mouvement réduit, la conservation de l’état du combat et la navigation native du sélecteur au clavier. Les **17 tests** ont été exécutés avec succès le 14 décembre 2026. Le hasard des effets est séparé du hasard de l’IA.

Les deux rencontres de boss ont également été rendues et inspectées en 1200 × 675 avec le canvas natif lors de la passe V16, en chargeant les cinq vrais PNG. Leurs illustrations, le repli sans image, les signaux d’ouverture et la charge de Berserker passent ce contrôle ; le duel conserve les images de Marcus et RAAM. Les rapports et captures de la reprise du 20 novembre restent historiques. Le contrôle V16 ne valide pas le rendu HTML/CSS responsive dans un navigateur ni une manette physique.

Le [rapport V16 et ses captures](../docs/qa_v16/render-report-v16.json) sont conservés séparément. Depuis la racine du dépôt, `node prototype/qa-v16-render.cjs . docs/qa_v16` reproduit le contrôle avec `@napi-rs/canvas` installé localement, ou avec les dépendances du runtime désigné par `CODEX_PRIMARY_RUNTIME_NODE_MODULES`.

Le contrôle V17 charge les 19 vrais PNG, rend les deux nouveaux décors dans les trois rencontres et vérifie leur repli sur le master. Il vérifie également la parallaxe horizontale avec sol fixe, la conservation d’Ephyra, les signaux des boss et le centrage du canevas pour une arène carrée. Depuis la racine, lancer `node prototype/qa-v17-render.cjs . docs/qa_v17` avec les mêmes dépendances. Le [rapport V17](../docs/qa_v17/render-report-v17.json) liste les SHA-256 des fichiers chargés et les captures. Ce contrôle du canvas ne constitue pas un contrôle du HTML/CSS dans un navigateur ni de la fidélité canonique des images.

Le [rapport du paquet et du monofichier](../docs/qa_v17/build-report-v17.json) conserve les hashes du HTML, des six scripts et de la sortie monofichier, ainsi que l’identité des 19 sources. Le test du paquet passe séparément des 17 tests de gameplay et de rendu. Le changement de distribution n’a modifié ni `app.js`, ni `engine.js`, ni `index.html`, ni les PNG validés par les captures V17.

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
| Décor | Ephyra fixe ; Gridlock Gears 4 et Regency Gears 5 en six PNG séparés, repli sur leur master | Autres ensembles de six plans et animations de décor à produire |

La roulade réussie accorde également huit frames de protection contre les impacts multiples d’une même attaque géante. Les rencontres du prototype n’incluent pas d’attaques instantanément létales.
