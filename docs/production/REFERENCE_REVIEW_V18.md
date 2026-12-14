# Références, choix et limites visuelles V18

**14 décembre 2026**

## Résultat de la passe

**15 nouveaux PNG actifs** : 1 référence de personnage, 1 costume, 1 master de décor et **12 calques indépendants**. **9 versions archivées**, **1 refus de génération**.

**196 PNG actifs uniques**, **34 archives**, **223 entrées de catalogue** et **25 sans référence attribuée**. **0 conformité 1:1 certifiée ; 0 ensemble d’animations complet.**

La passe est tracée dans **32 journaux** : **25 appels réels** au générateur, dont les corrections conservées séparément. **16 entrées** n’ont pas fait l’objet d’un nouvel appel ; leur recherche ou leur refus historique reste documenté sans être compté comme une nouvelle image.

## Mina Jinn : modèle final Gears of War 4

**Mina Jinn — Gears of War 4** utilise la planche avant/dos et le gros plan final publiés par [Daniel Bohrer et l’équipe de personnages de The Coalition](https://www.zbrushcentral.com/t/gears-of-war-4-art-dump/206321). La planche du corps complet était déjà disponible en V16 et a été réinspectée ; le gros plan d’identité est ajouté à la revue V18. Cette passe produit le candidat, sans présenter le corps comme une nouvelle découverte documentaire. Le visage, les lunettes, les cheveux courts, le petit grain de beauté, la robe bleu marine, son insert gris clair et les chaussures fermées sont confrontés au modèle de production. Une correction augmente les marges autour du corps ; les microdétails de couture et l’animation restent à valider.

La planche complète montre aussi l’arrière et les chaussures ; le gros plan appartient au même travail de production. L’apport est une meilleure base d’identité et de détail, sans emprunt d’un autre âge ou d’un autre opus. [Revue des personnages V18](../references/characters_review_v18.json).

## Sam vétéran : source complète et asymétries conservées

**Sam vétéran — Gears of War 4** repose sur la planche « Old Sam Armored » de [Mindwalk](https://mindwalkstudios.artstation.com/projects/oA1Y0w), qui montre avant, dos, mains et deux bottes. Le candidat retenu regarde volontairement vers la **gauche**, comme la vue de référence : le tatouage et le grand disque de poitrine restent du côté **anatomique gauche**. L’essai de rotation vers la droite avait inversé ces détails ; il est archivé et rejeté. La dernière correction repart du premier candidat et ne demande que des marges supplémentaires. Un miroir d’affichage de ce sprite ne constitue pas une référence canonique du côté opposé.

La date de publication du portfolio est distincte du copyright 2016 imprimé sur la planche. Le costume est identifié dans cette galerie de production Gears of War 4 ; Sam G3, les variantes Black Steel et une tenue générique de pilote sont exclues. La QA indépendante vérifie la pose retenue et les marges sans considérer toute image en pied comme une preuve de conformité 1:1.

## Autres costumes : progrès et blocages réels

**DeeBee standard — Gears 5 Operation 1** gagne des vues en pied dans le [trailer officiel conservé chez Gameswelt](https://www.gameswelt.ch/gears-5/video/operation-1-characters-trailer-299458), complétées par une capture de gameplay. Les deux chaussures et les mécanismes de genoux sont maintenant visibles. Les plans de présentation ont des émetteurs rouges tandis que le gameplay montre le haut du robot en bleu : la proposition de lumières bleues sur les pieds était une harmonisation déclarée, pas une couleur directement observée à cet endroit. L’arme masque encore des parties du ventre et des mains ; le dos complet reste non vérifié. L’appel V18 est refusé en sortie et n’a produit aucun PNG ; aucune relance de ce refus n’est comptée.

Les recherches Theron Tactics apportent un plan officiel du haut du corps mais pas les pieds. Les captures Tactics de Gabe ne valident pas son modèle G5. Les nouvelles recherches sont séparées des sources V16/V17 reprises sans réinspection. Les refus Dom G2, Myrrah G5 et Lucas V17 restent documentés dans leur passe ; ils ne sont pas présentés comme de nouveaux appels V18. [Revue des costumes V18](../references/remaining_costumes_review_v18.json).

## Nexus : séparation et choix du plan intermédiaire

**Nexus — Gears 5 Operation 5** utilise la galerie humide publiée par [Adam Bodden](https://abodden.artstation.com/projects/xJekrm). La vue 05 fixe la pièce et la vue 02 précise la même capsule bleue, sa porte et les gradins humides ; une autre galerie n’est pas mélangée à cette composition. Le master V8 reste la référence de placement. Après comparaison des trois plans intermédiaires dans le même Canvas, **le mid initial est retenu** : la première correction réduit les groupes et les fait flotter, la seconde les descend trop bas vers la zone de combat. L’horizon final remonte le fond et atténue sa découpe visible derrière les racines. L’échelle des groupes et quelques contours de profondeur restent des écarts documentés au master ; la sélection ne vaut pas alignement 1:1.

La comparaison garde le même ordre de couches et le même canevas pour les trois candidats. Le fond opaque, le sol et les recouvrements forment un assemblage continu ; les écarts de placement des objets demeurent des réserves de fidélité et non des trous d’alpha cachés.

## Vasgar : nouveau master depuis un seul point de vue

**Vasgar — Gears 5** reçoit un nouveau master fondé sur la **seule vue 03 du hall des billets** publiée par [William Taylor-Parker](https://willtparker.com/projects/d8QvdK). Cette vue impose l’asymétrie du grand pilier gauche, les balcons et motifs dorés, la toiture cassée, le kiosque portant un unique emblème d’oiseau, la dune rouge et les éléments du côté droit. Les portiques de sécurité et le véhicule d’un autre secteur ne sont pas importés dans ce cadrage. Le master antérieur reste conservé. La bande basse est adaptée explicitement en sol de combat continu : elle ne prétend pas reproduire les collisions ni toute la topologie du niveau.

Le sol de Vasgar a été prolongé vers l’arrière à partir de y≈420 pour fermer la bande de ciel visible sous les bases. Le plan intermédiaire initial flottait ; sa correction native descendait au contraire jusqu’à y≈581 dans le canevas logique. Un **ancrage constant au rendu de -55 pixels logiques** place maintenant ses bases à y≈526, devant celles de l’architecture vers y≈516, avec environ 19 pixels de dégagement avant la ligne physique y=545. La comparaison indépendante des positions −75 et −55 retient cette dernière pour la profondeur. Les lignes contrôlées y=450, 480, 500, 510, 530, 545 couvrent toute la largeur sans alpha inférieur à 240, en excluant le fond lointain. Cet ancrage reste fixe : il ne constitue pas une parallaxe verticale et ne modifie aucun pixel PNG ni le sol physique. Le master seul reste une alternative statique avec une faible marge de sol ; il ne reproduit pas l’ancrage séparé de cette couche. Les surfaces cachées, le cadrage et la piste aplatie restent des adaptations 2D déclarées, sans conformité 1:1 certifiée.

Les secteurs de Vasgar ne sont pas fusionnés pour remplir le cadre. Le nouveau master sert à l’alignement de ses propres couches ; la différence avec le master historique est tracée par les fichiers et leurs empreintes.

## Compositions disponibles

| Stage | Jeu | Calques | Fichiers |
| --- | --- | --- | --- |
| Aéroport de Vasgar | Gears 5 | 6 / 6 | [far](../../assets/stage_layers_v18/stage_vasgar_airport/far.png) · [horizon](../../assets/stage_layers_v18/stage_vasgar_airport/horizon.png) · [architecture](../../assets/stage_layers_v18/stage_vasgar_airport/architecture.png) · [mid](../../assets/stage_layers_v18/stage_vasgar_airport/mid.png) · [floor](../../assets/stage_layers_v18/stage_vasgar_airport/floor.png) · [foreground](../../assets/stage_layers_v18/stage_vasgar_airport/foreground.png) |
| Gridlock | Gears of War 4 | 6 / 6 | [far](../../assets/stage_layers_v17/stage_gridlock_gow4/far.png) · [horizon](../../assets/stage_layers_v17/stage_gridlock_gow4/horizon.png) · [architecture](../../assets/stage_layers_v17/stage_gridlock_gow4/architecture.png) · [mid](../../assets/stage_layers_v17/stage_gridlock_gow4/mid.png) · [floor](../../assets/stage_layers_v17/stage_gridlock_gow4/floor.png) · [foreground](../../assets/stage_layers_v17/stage_gridlock_gow4/foreground.png) |
| Nexus | Gears 5 — Operation 5 | 6 / 6 | [far](../../assets/stage_layers_v18/stage_nexus_g5/far.png) · [horizon](../../assets/stage_layers_v18/stage_nexus_g5/horizon.png) · [architecture](../../assets/stage_layers_v18/stage_nexus_g5/architecture.png) · [mid](../../assets/stage_layers_v18/stage_nexus_g5/mid.png) · [floor](../../assets/stage_layers_v18/stage_nexus_g5/floor.png) · [foreground](../../assets/stage_layers_v18/stage_nexus_g5/foreground.png) |
| Regency | Gears 5 — Operation 5 | 6 / 6 | [far](../../assets/stage_layers_v17/stage_regency_g5/far.png) · [horizon](../../assets/stage_layers_v17/stage_regency_g5/horizon.png) · [architecture](../../assets/stage_layers_v17/stage_regency_g5/architecture.png) · [mid](../../assets/stage_layers_v17/stage_regency_g5/mid.png) · [floor](../../assets/stage_layers_v17/stage_regency_g5/floor.png) · [foreground](../../assets/stage_layers_v17/stage_regency_g5/foreground.png) |

**4 / 34 arènes** disposent d’un ensemble complet de 6 rôles candidats ; **30 arènes** restent à décomposer. Les **36 fichiers master inventoriés** et les **24 calques actifs** sont comptés séparément. Ephyra demeure une référence complémentaire hors des fiches de stages du catalogue ; le master historique de Vasgar est conservé à côté de la nouvelle sélection.

Les parties cachées reconstruites, l’aplanissement de la bande de combat, les textures et la perspective restent des adaptations. La séparation en plans et la lisibilité du prototype ne prouvent pas la géométrie complète du jeu.

## Entrées natives et traçabilité

Les **9 images de référence externes réellement fournies aux appels** sont préservées avec leurs octets natifs, URL, dimensions et SHA-256 dans le [manifeste V18](../../production/reference_inputs/v18/manifest.json). Les masters locaux et les candidats utilisés pour les corrections sont identifiés séparément dans les journaux. Ces entrées sont des preuves de travail ; elles ne gonflent pas le nombre de nouveaux PNG de production.

Les **206 anciens PNG actifs et archivés** sont conservés à l’identique de leurs SHA-256 de départ V17. Les changements de sélection n’effacent pas un fichier historique. Les nouveaux fichiers sont copiés depuis les sorties natives du générateur ; aucune retouche raster, extraction de pixels, découpe ou mise à l’échelle par script n’a été appliquée aux assets.

Le journal de chaque appel conserve sa requête réelle, ses images fournies, l’indication de sortie ou l’erreur, et la décision de sélection. Les révisions rejetées ne sont pas utilisées pour augmenter la couverture active.

## Intégration et validation

Le prototype conserve ses combattants et ses rencontres existants : Mina et Sam sont des références de production, sans nouveau combattant jouable ajouté par cette passe. Les décors utilisent le chargement atomique des six plans, le repli sur le master du décor choisi et le mode de mouvement réduit. La sélection du décor reste indépendante de la rencontre ; la ligne physique du combat ne change pas. Les PNG sont statiques : une parallaxe de calques ne constitue pas une animation dessinée ni une validation canonique.

Les contrôles du rendu applicatif sont exécutés avec **11 groupes de vérification Canvas natif** et **13 captures**, incluant les acteurs, les couches de décor, les replis sur master et le mouvement réduit. Le paquet hors ligne vérifie **33 PNG embarqués**, identiques aux SHA-256 des fichiers sources, dans **9 fichiers de données locaux**. La revue visuelle des captures et le contrôle de reconstruction du monofichier sont consignés dans les [résultats du rendu](../qa_v18/render-report-v18.json), le [rapport du paquet](../qa_v18/build-report-v18.json) et la [revue visuelle runtime](../qa_v18/runtime_visual_review.json). **L’enveloppe HTML/CSS responsive et une véritable ouverture file:// dans le navigateur n’ont pas été revalidées dans cette passe.** Ces preuves portent sur le code de rendu Canvas exécuté et le conditionnement local ; elles ne certifient ni tous les comportements du navigateur, ni la fidélité canonique des images. Les cas de conception non exécutés restent distincts des tests réalisés. La [validation technique V18](VALIDATION_V18.json) rassemble les contrôles du projet ; la bible conserve les chapitres sources et les guides historiques.

[Sources stages](../references/stages_review_v18.json) · [Audit](GAPS_AUDIT_V18.json) · [Revue visuelle](VISUAL_QA_V18.json) · [Validation technique](VALIDATION_V18.json) · [Reprise](REPRISE_V18.md).
