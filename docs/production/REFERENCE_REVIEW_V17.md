# Personnages, costumes et décors en calques V17

**14 décembre 2026**

## Résultat de la passe

**13 nouveaux PNG actifs** : 1 référence(s) de personnage, 0 costume(s) et **12 calques indépendants** pour Gridlock et Regency. **5 premières versions archivées après correction**, **3 refus de génération**.

**181 PNG actifs uniques**, **25 archives**, **223 entrées de catalogue** et **27 sans référence attribuée**. **0 conformité 1:1 certifiée ; 0 ensemble d’animations complet.**

## Sources des nouvelles identités

L’[annonce officielle Xbox E-Day](https://news.xbox.com/en-us/2026/06/07/gears-of-war-eday-direct-xbox-games-showcase-2026/) identifie Lucas Reyes et Mags Carter. Leurs apparences sont documentées par les modèles de production de [Vince Rizzi](https://vincerizzi.artstation.com/projects/o00XxB) et [Vinicius Favero](https://viniciusfavero.artstation.com/projects/q00KNN). Les images en pied ont été téléchargées et inspectées. Les concepts inutilisés ne servent pas à remplir des détails du modèle final ; la vue miroir de Mags est exclue du contrôle de latéralité.

Mags est produite puis corrigée pour le cadrage, l’insigne de poitrine et les cheveux. Lucas a fait l’objet d’un unique essai V17 refusé : aucun PNG n’a été attribué à cette identité. Les vues de Gary Carmine et de Jermad complètent la recherche, mais leur faible résolution ou leurs occultations ne permettent pas de conclure les silhouettes. Toutes les réserves sont conservées dans la [revue des personnages](../references/characters_review_v17.json).

## Costumes : progression réelle des références

Les portraits de Myrrah avaient laissé les jambes et bottes sans preuve. Le [trailer officiel Operation 3: Gridiron, conservé chez Gameswelt](https://www.gameswelt.ch/gears-5/video/operation-3-gridiron-trailer-301889), montre maintenant le corps entier aux secondes 82 et 83. Les extraits documentent aussi les deux longues bandes latérales. L’arme cache toujours une partie des mains et du ventre ; le dos complet reste non vérifié. L’essai V17 n’a retourné aucune image. Les nouvelles vues restent documentées pour la reprise.

Pour **Dom — tenue COG de Gears of War 2**, l’[aperçu du modèle original Xbox 360 partagé sur The Models Resource](https://models.spriters-resource.com/xbox_360/gearsofwar2/asset/296746/) est retrouvé et inspecté dans ses vues avant et arrière. Il documente enfin les panneaux de hanche, les jambes, les genouillères et les deux bottes ; chaque silhouette reste de faible résolution, autour de 275 pixels de haut. Deux captures du jeu original complètent le visage et le torse. L’essai V17 fondé sur ces trois références est refusé en sortie : le costume reste sans PNG. La source communautaire du modèle est identifiée séparément des captures du jeu.

Les nouvelles images d’Anya Gears 2 montrent la veste, les manches, les mains et une partie du dos, mais pas les chaussures finales. Une image explicitement marquée « concept art » est exclue des entrées recommandées. Le nouveau visuel Anthony Black Steel Gears 5 laisse encore les pieds cachés et une partie du torse sous un effet visuel. Ces recherches améliorent les preuves disponibles sans transformer les occultations en détails vérifiés.

Le rapport des costumes distingue les recherches nouvelles de la reprise documentaire des résultats V16. Une autre édition, un concept ou un rendu partiel ne comble pas automatiquement la tenue demandée. Voir la [revue détaillée des costumes](../references/remaining_costumes_review_v17.json) et les journaux V17 pour les éventuels autres résultats de la passe.

## Gridlock et Regency : premières couches séparées

Gridlock utilise les captures de production de [Matthew Macer pour Gears of War 4](https://macer.artstation.com/projects/3n1Rv). Regency utilise les captures de [Derek Patterson pour Gears 5 Operation 5](https://partypat.artstation.com/projects/bKm1xa). Quatorze images primaires sont inspectées dans l’audit des sources ; la génération s’appuie sur les vues principales et les masters locaux déjà présents.

| Stage | Jeu | Calques | Fichiers |
| --- | --- | --- | --- |
| Gridlock | Gears of War 4 | 6 / 6 | [far](../../assets/stage_layers_v17/stage_gridlock_gow4/far.png) · [horizon](../../assets/stage_layers_v17/stage_gridlock_gow4/horizon.png) · [architecture](../../assets/stage_layers_v17/stage_gridlock_gow4/architecture.png) · [mid](../../assets/stage_layers_v17/stage_gridlock_gow4/mid.png) · [floor](../../assets/stage_layers_v17/stage_gridlock_gow4/floor.png) · [foreground](../../assets/stage_layers_v17/stage_gridlock_gow4/foreground.png) |
| Regency | Gears 5 — Operation 5 | 6 / 6 | [far](../../assets/stage_layers_v17/stage_regency_g5/far.png) · [horizon](../../assets/stage_layers_v17/stage_regency_g5/horizon.png) · [architecture](../../assets/stage_layers_v17/stage_regency_g5/architecture.png) · [mid](../../assets/stage_layers_v17/stage_regency_g5/mid.png) · [floor](../../assets/stage_layers_v17/stage_regency_g5/floor.png) · [foreground](../../assets/stage_layers_v17/stage_regency_g5/foreground.png) |

Chaque composition dispose d’un ciel opaque et de cinq plans avec alpha : horizon, architecture, plan intermédiaire, sol et premier plan. Les couches sont générées individuellement sur le cadrage du master. Le plan lointain Gridlock est corrigé pour retirer des tours dupliquées. Les sols sont étendus derrière les objets après détection de bandes de ciel sous les bases. L’ordre de rendu place donc le sol avant l’architecture et les objets intermédiaires ; la position physique du combat ne change pas.

Le cadrage latéral et la reconstruction des zones auparavant cachées demeurent des adaptations de production. Les références ne fournissent ni la géométrie complète, ni des vues orthographiques de chaque plan. Les couches et les masters sont explicitement distingués dans le manifeste et la galerie ; six PNG ne suffisent pas à certifier une conformité géométrique 1:1.

## Intégration et validation

Les douze images externes réellement fournies au générateur sont conservées dans leurs octets natifs avec leurs sources, dimensions et empreintes : [manifest des références visuelles](../../production/reference_inputs/v17/manifest.json). Ce sont des preuves de travail distinctes des nouveaux PNG de production ; elles n’augmentent pas les compteurs d’assets générés.

La sélection Ephyra / Gridlock / Regency, le chargement atomique des six plans, le repli sur le bon master et le mouvement réduit sont raccordés au prototype. Le moteur de combat conserve ses trois rencontres et sa ligne de sol. Les détails d’exécution, les captures et les tests sont indiqués dans le [README du prototype](../../prototype/README.md).

Le prototype publié est un paquet hors ligne : son HTML charge des scripts de données placés dans le même dossier. Ce conditionnement respecte la limite de taille du connecteur tout en conservant les dix-neuf PNG embarqués à l’identique. Le monofichier complet de 37,3 Mo reste reconstructible avec l’option dédiée du script de build ; la documentation distingue les deux formats.

Les **188 anciens PNG actifs et archivés** sont vérifiés identiques à leur SHA-256 V16. Le catalogue et la galerie sont recalculés à partir des fichiers présents. Les contrôles dédiés empêchent un calque isolé de remplacer un master ou des rôles de compositions différentes de former artificiellement un ensemble complet.

[Sources stages](../references/stages_review_v17.json) · [Audit](GAPS_AUDIT_V17.json) · [Revue visuelle](VISUAL_QA_V17.json) · [Validation technique](VALIDATION_V17.json) · [Reprise](REPRISE_V17.md).
