# Prototype jouable de Gears of War Combats

Ouvrir **Gears_Combats_Prototype.html** dans un navigateur moderne. Ce fichier est autonome : code, styles et illustrations disponibles sont embarqués. Il ne requiert aucun compte, serveur, installation ni connexion réseau. Le dossier source peut également être servi localement pour travailler sur `index.html`.

## Contenu réellement jouable

- Duel de profil : Marcus Fenix contre le général RAAM contrôlé par l’ordinateur.
- Boss Berserker : charge vers un mur, écrasement, ouverture vulnérable et trois phases.
- King Raven : simulation non canonique contre un véhicule allié, bombardements annoncés, moteur vulnérable et trois phases.
- Déplacement, coup léger, coup lourd, garde avec jauge, esquive temporairement invulnérable, tir, chargeur de huit tirs, recharge active et tir spécial.
- Recharge parfaite : deux tirs renforcés de 10 %, arrondis à l’entier. Erreur de timing : enrayage temporaire.
- Chronomètre, vie, jauge spéciale, série de coups, score, pause, victoire, défaite et reprise.
- Six plans visuels avec des facteurs de parallaxe distincts. Le décor peint, lorsqu’il est chargé, constitue un fond supplémentaire ; il n’est pas livré comme un jeu de six couches peintes séparées.
- Commandes clavier AZERTY et QWERTY, tactiles et manettes compatibles avec l’API standard du navigateur.

Les chiffres et les phases de combat sont des propositions d’adaptation 2D. Les silhouettes dessinées dans le code sont des volumes temporaires. Les illustrations embarquées, lorsqu’elles sont disponibles, sont des poses fixes animées par déplacement et oscillation ; elles ne constituent pas encore des séries d’animation finalisées. Le King Raven reste une simulation explicitement séparée du récit officiel.

Le prototype embarque les poses neutres de Marcus et de RAAM, puis, depuis la passe V16 du 14 décembre 2026, les références fixes existantes de Berserker (V9) et du King Raven (V4). Ces deux boss affichent désormais leurs PNG dans les rencontres correspondantes. Berserker conserve une pose fixe pendant ses déplacements ; le rotor du King Raven est lui aussi figé dans son illustration. Le contrôle canonique détaillé et les dessins des gestes restent à finaliser.

L’option « Afficher les illustrations des combattants » s’applique aux quatre sujets. La désactiver, ou charger une rencontre dont l’image manque, affiche le volume mécanique correspondant. Les annonces de charge, les zones de bombardement et les signaux dorés d’ouverture restent visibles avec les deux rendus. Le texte de faiblesse de Berserker est placé au-dessus de son illustration. Le repère du King Raven suit le moteur visible sur son illustration ; l’ouverture de vulnérabilité s’applique toujours à toute la hitbox du véhicule. Les hitboxes, les dégâts et les phases sont conservés. Les autres PNG, y compris Dom et Theron, restent des références de production sans personnage jouable supplémentaire.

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

`engine.js` expose un moteur déterministe à 60 mises à jour par seconde, indépendant du rendu. `app.js` gère le canvas, les commandes et l’interface. `index.html` contient les styles et le balisage. `build.mjs` produit l’HTML autonome. `tests.cjs` vérifie les interactions critiques.

Les actifs peuvent être indiqués avant le chargement par `window.GEARS_ASSETS`, avec les clés `marcus`, `raam`, `berserker`, `king_raven` et `stage`. Les sources utilisent par défaut les fichiers ci-dessous, sous `../assets/`. Les fichiers absents déclenchent les volumes temporaires. Pour le fichier autonome, `asset-map.json` porte les mêmes clés et les noms relatifs au dossier `assets` ; lancer `node build.mjs` depuis ce dossier. Le script embarque les actifs trouvés et retire les dépendances relatives. Il arrête la construction si la déclaration des chemins du rendu n’est plus reconnue, afin de ne pas produire un fichier autonome dépendant silencieusement des images locales.

Carte d’assets courante :

```json
{
  "marcus": "marcus_neutral_cutout.png",
  "raam": "characters_v5/raam_gow1_fullbody.png",
  "berserker": "bosses_v9/berserker_gears2006_fullbody.png",
  "king_raven": "bosses_v4/boss_king_raven_reference_v4.png",
  "stage": "stage_ephyra.png"
}
```

## Validation

Lancer `node tests.cjs` pour vérifier la garde, l’esquive, les bornes inclusives de recharge, son bonus limité, l’enrayage, les dégâts de faiblesse, la progression de phase, la portée du corps à corps, les zones du véhicule, la pause et les résultats, ainsi que les bornes de simulation. La passe V16 ajoute un contrôle des deux boss illustrés : chargement sans image de Marcus, activation et désactivation de l’option, image absente, dessin du volume de secours et conservation des signaux de faiblesse. Les **16 tests** ont été exécutés avec succès le 14 décembre 2026. Le hasard des effets est séparé du hasard de l’IA.

Les deux rencontres de boss ont également été rendues et inspectées en 1200 × 675 avec le canvas natif lors de la passe V16, en chargeant les cinq vrais PNG. Leurs illustrations, le repli sans image, les signaux d’ouverture et la charge de Berserker passent ce contrôle ; le duel conserve les images de Marcus et RAAM. Les rapports et captures de la reprise du 20 novembre restent historiques. Le contrôle V16 ne valide pas le rendu HTML/CSS responsive dans un navigateur ni une manette physique.

Le [rapport V16 et ses captures](../docs/qa_v16/render-report-v16.json) sont conservés séparément. Depuis la racine du dépôt, `node prototype/qa-v16-render.cjs . docs/qa_v16` reproduit le contrôle avec `@napi-rs/canvas` installé localement, ou avec les dépendances du runtime désigné par `CODEX_PRIMARY_RUNTIME_NODE_MODULES`.

Les fonctions `window.GearsPrototype.choose(mode)`, `start()`, `pause()` et `getState()` servent à l’inspection du prototype. Elles ne communiquent avec aucun service externe.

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
| Décor | Un fond peint intégré et plans de rendu additionnels | Couches peintes séparées à produire |

La roulade réussie accorde également huit frames de protection contre les impacts multiples d’une même attaque géante. Les rencontres du prototype n’incluent pas d’attaques instantanément létales.
