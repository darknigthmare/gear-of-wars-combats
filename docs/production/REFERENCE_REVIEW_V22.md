# Revue des références et des candidats — V22

**Passe du 14 décembre 2026 — base V21 : `372fa5934e4c32eed0ed3c8b6701b63834d49297`.**

La V22 ajoute une référence statique de Gary Carmine et deux ensembles de six calques pour Jacinto et Galangi Beach. Elle conserve aussi des preuves plus précises pour plusieurs costumes encore absents. Ces résultats font progresser la couverture du projet, tout en laissant visibles les écarts entre une image reconnaissable, une composition exploitable dans le prototype et une reproduction canonique validée. **Aucune nouvelle certification de fidélité 1:1 ni aucun jeu d’animations complet n’est acquis.**

## 1. Résultats comptés et traçabilité

Les 22 journaux de cette passe décrivent 23 appels confirmés. Ils consignent 21 PNG retournés, dont 13 retenus comme candidats actifs et 8 archivés après correction. Les deux autres appels sont les refus de génération d’Anthony Black Steel et de RAAM’s Shadow. Aucun appel n’est indéterminé. Sept journaux documentent une recherche sans appel : Prescott et six costumes.

| Dossier | Journaux | Appels confirmés | PNG actifs | PNG archivés | Refus |
|---|---:|---:|---:|---:|---:|
| Gary Carmine | 1 | 2 | 1 | 1 | 0 |
| Prescott | 1 | 0 | 0 | 0 | 0 |
| Jacinto | 6 | 10 | 6 | 4 | 0 |
| Galangi Beach | 6 | 9 | 6 | 3 | 0 |
| Costumes | 8 | 2 | 0 | 0 | 2 |
| **Total V22** | **22** | **23** | **13** | **8** | **2** |

Un journal représente un sujet ou un rôle de calque ; il peut contenir plusieurs générations. Une archive de correction reste un PNG effectivement produit. Un refus ne crée ni image candidate ni archive fictive. Cette distinction permet de recompter la passe à partir des fichiers et des étapes de génération, sans confondre travail effectué et couverture acquise.

Les PNG natifs sont conservés sans détourage, recadrage, recoloriage ou nettoyage par script. Les compositions de contrôle mettent ces images à l’échelle dans un canevas de rendu ; elles ne remplacent pas les originaux. Les variantes écartées restent reliées au défaut observé et à la correction suivante.

## 2. Ce que les sources établissent

Le [manifest des références V22](../../production/reference_inputs/v22/manifest.json) recense **23 captures ou rendus externes archivés dans cette version**, dont 9 transmis à des appels confirmés, y compris les appels refusés. Quatre fichiers externes déjà versionnés ont été réutilisés ; un seul de ces quatre a été transmis au générateur. Ces compteurs excluent les masters générés des passes antérieures et les images intermédiaires reprises pour correction.

« Archivé en V22 » ne signifie pas automatiquement « découvert en V22 ». La capture cinématique de Galangi et la capture MVP d’Anthony étaient déjà connues. Le rendu Xbox d’Anthony a été obtenu dans une résolution supérieure. La capture Prima de Jacinto reprend une source historique avec des octets CDN actuels différents. Les journaux distinguent ces cas des nouveaux angles ou instants vidéo.

Les storyboards YouTube sont des planches publiques de vignettes échantillonnées. Ils peuvent confirmer une variante, une silhouette ou un angle ; leurs petites images ne prouvent pas les coutures d’une botte. Leur inspection ne vaut pas visionnage intégral de la vidéo. La frame de Gary à 2,6 secondes a été extraite à sa résolution native d’un extrait public du teaser ; elle conserve ses occultations et sa faible lisibilité locale.

### Table de preuves

| Sujet | Preuve conservée et journal | Portée de la preuve |
|---|---|---|
| Gary | [Journal](../../data/generation_v22/gary_carmine_record.json), [frame du teaser](../../production/reference_inputs/v22/gary_g4_teaser_2p6s.png), [revue alpha](../qa_v22/characters/gary_alpha_review.png) | Identité et haut du costume bien documentés ; pieds seulement partiellement lisibles dans les sources. |
| Prescott | [Journal de recherche](../../data/generation_v22/prescott_record.json), [storyboard](../../production/reference_inputs/v22/prescott_g5_gameplay_storyboard_m0.jpg) | Variante Gears 5 établie, chaussures insuffisamment observées. |
| Jacinto | [Rapport](../references/stage_jacinto_review_v22.json), [capture Prima](../../production/reference_inputs/v22/jacinto_prima_a5c4e01.jpg), [comparaison au master](../qa_v22/jacinto_master_comparison.png) | Identité de la scène de campagne et cohérence des six calques ; caméra frontale adaptée. |
| Galangi | [Rapport](../references/stage_galangi_beach_review_v22.json), [capture cinématique](../../production/reference_inputs/v22/galangi_beach_bruno_cinematic.jpg), [revue indépendante](../qa_v22/galangi_independent_review.json) | Repères côtiers conservés ; topologie et point de vue réinterprétés, réserve aux bords en parallaxe. |
| Anthony Black Steel | [Journal](../../data/generation_v22/anthony_black_steel_g5_record.json), [rendu Xbox](../../production/reference_inputs/v22/costumes_anthony_xbox_1920.jpg) | Haut du costume Gears 5 précis ; détails des chaussures non établis, génération refusée. |
| RAAM’s Shadow | [Journal](../../data/generation_v22/raam_skin_02_record.json), [rendu complet](../../production/reference_inputs/v22/costumes_raam_gow3_epic_render_photobucket.jpg) | Nouvelle couverture en pied GOW3 ; surimpression conservée, génération refusée. |

## 3. Gary Carmine : une candidate complète, des détails encore interprétés

Gary est rattaché à **Gears of War 4**. Le rendu de jeu hébergé par le [wiki Gary Carmine](https://gearsofwar.fandom.com/wiki/Gary_Carmine), déjà archivé en V21, donne le visage couvert, la chapka, les lunettes, le gilet, la sangle et les mains. La [vidéo de gameplay de TheRazoredEdge](https://www.youtube.com/watch?v=gF3DpS9gbOw) apporte des vues arrière échantillonnées. L’[extrait du teaser anniversaire](https://coub.com/view/orrzi) montre les contours de chaussures, mais Gary reste petit et partiellement masqué par un personnage au premier plan.

La première génération contenait le personnage entier avec des marges verticales trop faibles. Le deuxième appel a corrigé le cadrage : la candidate finale mesure 1024 × 1536 pixels et conserve, au seuil alpha 128, 171 pixels au-dessus du sujet et 120 au-dessous. La première sortie est archivée ; la correction reste une nouvelle génération, susceptible de modifier de petits détails de surface.

La revue sur fonds clair, sombre et damier confirme une silhouette entière, des doigts et bottes contenus dans le cadre, sans grand fond opaque ni halo gênant à l’échelle examinée. Elle reconnaît la chapka à oreillettes, le bandana crâne, les lunettes bleues, le gilet sans manches, les trois panneaux cyan sur la sangle diagonale, le brassard et les gants. De faibles résidus alpha natifs subsistent numériquement.

Les réserves portent surtout sur le bas du corps : contours précis des revers, coutures, semelles et zones cachées du pantalon. Le motif du crâne est simplifié, la fourrure légèrement plus brune et la pose très frontale. Le choix de pose limite l’exposition d’un dos et d’un tatouage insuffisamment documentés ; il ne valide pas ces zones. Le [rapport personnages](../references/characters_review_v22.json) conserve ces observations et la revue croisée.

Prescott reste en recherche. Le rendu de [Sebastien Camrrubi](https://secam_station.artstation.com/projects/q9ydPz), la révélation officielle et la capture du catalogue communautaire montrent surtout le haut du modèle. Le nouveau storyboard exact ne ferme pas le manque des chaussures. Aucun bas du corps de Gears 3 ou Tactics n’a été importé pour compléter silencieusement la variante Gears 5.

## 4. Jacinto : dix appels pour séparer les éléments sans les doubler

Le décor représente l’effondrement de Jacinto dans **Gears of War 2, Acte V, Tenuous Footing**. Il ne correspond pas à la carte multijoueur homonyme. La composition s’appuie sur le master généré V10, la [capture du guide Prima](https://primagames.com/eguides/gears-war-2-eguide/act-v-aftermath/chapter-4-tenuous-footing) et deux [captures PortForward du même chapitre](https://portforward.com/games/walkthroughs/Gears-of-War-2/Aftermath-Tenuous-Footing.htm). Les deux dernières ont servi à la comparaison, sans être transmises au générateur. Elles confirment le gouffre, les grues, les façades fracturées et les poutres depuis d’autres caméras.

Le pack comporte les six rôles `far`, `horizon`, `architecture`, `mid`, `floor` et `foreground`. Les dix appels correspondent à six créations initiales et quatre corrections. Ces corrections répondent à des défauts de composition observés :

- L’horizon initial s’effaçait trop haut et laissait une zone claire uniforme sous les structures. Sa correction prolonge et assombrit les fumées.
- Les fondations de la terrasse et de la grue paraissaient suspendues. Une correction les a prolongées, puis une seconde a retiré des souches de muret et poteaux recopiés alors qu’ils appartenaient déjà au calque intermédiaire.
- Le sol portait des grandes dalles également présentes au premier plan. La correction retire ce doublon pour éviter leur séparation visible pendant la parallaxe.

Les décisions et sorties successives sont détaillées dans les journaux [horizon](../../data/generation_v22/stage_jacinto_horizon_record.json), [architecture](../../data/generation_v22/stage_jacinto_architecture_record.json) et [sol](../../data/generation_v22/stage_jacinto_floor_record.json). Quatre PNG sont archivés et six sont actifs.

L’ordre de composition final est fond, horizon, sol, architecture, plan intermédiaire, premier plan. Le sol reste fixe ; la parallaxe est horizontale. Dans le canevas logique de 1200 × 675, la ligne de combat se situe à y = 545. Le sol seul la couvre sur toute la largeur, avec un alpha minimum mesuré à 252. Les composites statiques aux décalages −10, 0 et +10 ne montrent plus les grands doublons ou le vide relevés initialement.

Ces contrôles établissent une continuité de rendu. Ils ne prouvent pas que la grue, les façades ou chaque fissure reproduisent le jeu. Le ciel est plus orangé, les fumées changent et les fondations autrefois cachées ont été reconstruites. La petite capture Prima, masquée en partie par le joueur et le titre, ne permet pas une vérification exhaustive. Le master V10 lui-même reste une adaptation frontale de la campagne.

## 5. Galangi Beach : raccord du sable, palmier corrigé et bord à surveiller

Galangi Beach est rattaché à **Gears 5 — Hivebusters**. Le master V11 fournit le cadre latéral déjà utilisé par le projet. La référence externe est une capture cinématique publiée par [Bruno Afonseca](https://bruno.artstation.com/projects/L3BZev), conservée en 1920 × 1080. Elle montre une caméra oblique, des personnages, des effets de venin et une plage qui s’étend en profondeur. Passer à une aire de combat latérale impose une adaptation du point de vue et des surfaces cachées.

Les neuf appels ont produit six calques actifs et trois archives. Une correction du sol ferme la bande vide initialement visible entre le sable, les rochers et la végétation. Sa texture fine a également varié. Deux corrections concernent l’horizon : le palmier moyen du centre droit était présent aussi dans l’architecture ; le premier essai a supprimé un autre palmier, puis le suivant est reparti du premier horizon pour retirer le doublon ciblé. Le [journal horizon](../../data/generation_v22/stage_galangi_beach_horizon_record.json) conserve cette erreur intermédiaire.

La revue indépendante reconnaît le palmier courbe gauche, les rochers côtiers, les deux souches en feu et les grands palmiers droits. Dans les trois compositions examinées, le sable rejoint le décor sans bande vide et le palmier corrigé n’apparaît plus en double. Les fumées restent localisées, sans frange claire gênante à cette échelle. Le sol couvre y = 545 avec un alpha minimum de 252.

Une **fine limite verticale subsiste au bord droit dans l’échantillon extrême de parallaxe**. À un décalage caméra de +10, l’architecture bouge de 3,6 pixels et découvre légèrement les couches arrière ; seul le fond reçoit une marge supplémentaire dans ce contrôle. La continuité centrale du sol demeure bonne. Cette limite doit rester visible dans le suivi du cadrage et de la marge de rendu avant de déclarer la parallaxe validée en jeu.

Les différences avec le master restent également documentées : moins de ressac, une eau plus étroite, un sous-bois plus clair, un sable plus régulier et des fumées moins étendues. Les effets verts, créatures et nombreux débris de la capture cinématique ne sont pas reproduits. Le pack conserve l’identité générale de Galangi, sans certification de sa topologie, de ses collisions ou de son animation.

## 6. Huit costumes revus, aucun nouveau costume actif

Le [rapport costumes](../references/costumes_review_v22.json) contient huit dossiers. Il distingue les preuves nouvelles, les réarchives et les recherches qui n’ont pas apporté d’image exploitable.

| Costume | Apport V22 et limite persistante |
|---|---|
| Anthony Black Steel G5 | Rendu Xbox plus lisible, capture MVP réarchivée et deux menus en pied. Les personnages des storyboards restent hauts d’environ 80 pixels ; petits reliefs des pieds indéterminés. |
| RAAM’s Shadow | Rendu GOW3 complet avec bottes, jambières et tabard, complété par la capture presse du DLC. Une surimpression masque une partie du bassin. |
| Anya Control G2 | Sept planches inspectées sur la séquence Act5 de 63 secondes : uniforme et hanches, aucune botte exploitable. |
| Hivebuster Fahz G5 | Menu du costume exact, silhouette complète très réduite ; pantalon, équipements et chaussure gauche non vérifiés finement. |
| Gabe G5 | Menu Armored Gabe de novembre 2020 ; détails des jambes insuffisants et révision TU 12.0.1 de février 2021 non établie visuellement. |
| Theron Tactics | Introduction vidéo observée vers 170–180 secondes ; tête et torse, sans chevilles ni pieds. |
| Baird 2006 | Métadonnées du modèle PC 2007 examinées, aperçu inaccessible ; aucune confirmation du modèle final Xbox 360 de 2006. |
| Grenadier 2006 | Pistes Hunter et Grunt PC examinées, sans preuve du Grenadier final Xbox 360 de 2006. |

Pour Anthony, la [fiche Xbox officielle](https://www.xbox.com/en-US/games/store/black-steel-anthony-carmine/9MTRK6Z1RQWN) établit l’édition Gears 5. Le rendu supérieur reste coupé avant les jambes ; la capture MVP montre les jambières sous des effets de jeu et masque les pieds. Les menus améliorent la silhouette, pas la connaissance des détails.

Pour RAAM, le [fil GameFAQs de GOW3](https://gamefaqs.gamespot.com/boards/991468-gears-of-war-3/60942842) conduit à une copie du rendu Epic 2011 avec crédits visibles. La [capture presse RAAM’s Shadow](https://gamefragger.com/multiplatform/other-shooter/gears-of-war/pictures/gears-of-war-3---raams-shadow-dlc---4-i10632) confirme les éléments dégagés du torse et des gantelets. Le fil primaire ZBrushCentral n’a pas été accessible ; aucune consultation directe de cet original n’est revendiquée.

Une tentative distincte a été faite pour chacun de ces deux costumes. Les deux ont reçu `moderation_blocked` à la sortie, catégorie `other`, sans PNG retourné. Les identifiants sont `72c8d1d0-093a-491f-8d15-263f17d1cbfb` pour Anthony et `eb30db99-8fd7-4bc2-8d51-0fc99b421092` pour RAAM. Aucun des deux sujets n’a été relancé après ce refus. Kait Désert n’a pas été retentée ; les refus historiques de Fahz restent conservés. Une recherche infructueuse ou un blocage ne devient pas un costume terminé.

## 7. Couverture, intégration et portée des validations

La [couverture consolidée](../../production/coverage.json) compte **250 PNG actifs et 55 archives**. Elle donne 59/61 entrées personnages, 75/85 costumes, 30/34 boss, 34/34 décors disposant d’un master, 12/34 packs de six calques et 6/9 projectiles. Il reste donc **19 entrées sans référence et 22 packs de calques manquants**. Ces deux nombres décrivent des besoins différents et ne doivent pas être fusionnés en un unique nombre de personnages ou décors absents.

Le prototype V22 référence 13 décors et 89 PNG. Ses trois rencontres et son moteur restent ceux de V21. Une présence dans le catalogue ne signifie pas intégration jouable de chaque sujet ; un pack candidat ne constitue pas un niveau reproduit à l’identique. Les [preuves de rendu](../qa_v22/render-report-v22.json) et de [construction du prototype](../qa_v22/build-report-v22.json) détaillent le périmètre technique vérifié. Elles distinguent les captures Canvas des validations dans un navigateur réel, qui ne sont pas établies par ces seuls contrôles. Le présent chapitre ne vaut pas validation navigateur ni verdict global sur l’ensemble des tests.

La prochaine validation de fidélité demande des comparaisons ciblées sur les surfaces réellement manquantes : bottes et revers de Gary, versions exactes des costumes, façades et grue de Jacinto, cadrage et bord de Galangi. Les fichiers, sources et réserves présentés ici permettent de reprendre ce travail sans perdre l’historique des corrections ni transformer les zones interprétées en faits établis.
