# Contrôle du prototype V17 — 14 décembre 2026

## Résultat

Les deux nouveaux décors composent chacun six PNG indépendants dans les trois rencontres existantes. Les **17 tests** du prototype passent. Le contrôle Canvas charge les **19 vrais PNG**, produit **13 captures** et valide l’ordre de dessin, le sol physique fixe à y = 545, le repli atomique sur le bon master, les images des combattants et les signaux des boss.

Le [rapport de rendu](render-report-v17.json) conserve les dimensions et SHA-256 des 19 images chargées, les empreintes des sources de rendu et celles des captures. Le [rapport du paquet et du monofichier](build-report-v17.json) vérifie que les 19 images intégrées reproduisent exactement les octets de leurs fichiers sources.

## Distribution hors ligne

La version publiée se compose de `prototype/Gears_Combats_Prototype.html` (**57 254 octets**) et de six scripts de données locaux adjacents, `Gears_Combats_Assets_01.js` à `Gears_Combats_Assets_06.js`. Le plus grand script fait **8 165 046 octets**, sous la limite fixée à 8 Mio. Ils sont chargés dans l’ordre, avant le moteur et l’application, et reconstruisent les 19 URI de données natives. Le paquet n’utilise aucun service externe, `fetch`, module ou serveur HTTP.

Le test ciblé `qa-v17-bundle.cjs` vérifie les 19 sources octet par octet, l’ordre des scripts classiques, leurs tailles et leur compatibilité avec le transport du dépôt, l’absence de dépendance réseau, ainsi que l’identité du HTML/CSS/moteur/application avec le monofichier d’origine. Il vérifie aussi que les hashes d’`app.js`, `engine.js` et `index.html` restent ceux du contrôle Canvas : les 13 captures n’ont pas été régénérées pour ce changement de distribution.

`node prototype/build.mjs --standalone` reconstruit séparément `prototype/Gears_Combats_Prototype_Standalone.html`, ignoré par git. Ce véritable monofichier fait **37 316 098 octets** et garde exactement son SHA-256 initial : `947318b8acb901e989e74d89b5122ad4bcd55622d8648474e00f54d3174dd42b`. Il ne conserve aucune dépendance relative d’image ou de script. Les six scripts du paquet permettent de publier les mêmes octets natifs sans dépasser la limite de taille du connecteur ; aucune image n’a été réduite, recompressée ou modifiée.

## Contrôle visuel effectué

Les vues centrales de Gridlock et Regency, les positions de parallaxe à x = 100 et x = 1 100 dans les deux scènes, Berserker dans Regency, King Raven dans Regency et le cadrage carré de Regency ont été affichés et inspectés.

- Les anciens jours de ciel sous les props ne sont plus visibles dans les composites du prototype.
- Le tablier du sol passe derrière l’architecture et les props. Les monuments, véhicules et jardinières gardent leurs bases visibles.
- Les six plans restent enregistrés dans le même cadre logique de 1 200 × 675. Les deux floors natifs de 1 671 × 941 sont normalisés au rendu ; les dix autres calques font 1 672 × 941. Aucun PNG source n’est modifié par ce contrôle.
- Les quatre vues aux extrémités de parallaxe ne présentent pas de nouveau jour visible sous les props. Le premier plan reste discret à 12 % d’opacité.
- « FAIBLESSE » reste au-dessus de Berserker ; « MOTEUR EXPOSÉ » et le cercle de bombardement du King Raven restent lisibles. Ces repères conservent leurs coordonnées de gameplay.
- Le canevas carré garde la scène entière au centre, avec des marges verticales. La ligne physique reste y = 545 dans les coordonnées logiques.

## Reproduire

Depuis la racine du dépôt :

```bash
node prototype/tests.cjs
node prototype/qa-v17-render.cjs . docs/qa_v17
node prototype/build.mjs
node prototype/build.mjs --standalone
node prototype/qa-v17-bundle.cjs
git diff --check
```

Le contrôle Canvas requiert `@napi-rs/canvas`, fourni par le runtime indiqué dans `CODEX_PRIMARY_RUNTIME_NODE_MODULES` ou par une installation locale. Il n’effectue aucune requête réseau. Les tests de rendu conservent l’horloge de combat fixe pour comparer des états identiques.

## Portée

Ces résultats valident le raccordement des couches au prototype. Ils ne certifient pas une fidélité géométrique 1:1 au niveau 3D d’origine. Les cadres latéraux, les prolongements de fond et le tablier du sol sont des adaptations documentées. Les rapports et captures historiques V16 restent inchangés.

Le contrôle Canvas n’exécute pas le HTML/CSS dans un navigateur. Les nouveaux contrôles sont couverts par le test du sélecteur et les styles responsive sont présents, mais leur affichage réel dans un navigateur mobile et la manette physique n’ont pas été revérifiés dans cette passe.
