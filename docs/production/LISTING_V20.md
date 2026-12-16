# Listing de production V20 — Myrrah, DeeBee, Dawn et Village

**14 décembre 2026 · base publiée `4191d5b783ebf91b770af1d4689e3ffcf60385b2`**

**14 nouveaux PNG actifs** : **2 costumes** et **12 calques indépendants** pour Dawn et Village. **6 révisions archivées**, **1 refus de génération**, **aucune sortie perdue**.

| Catégorie | Avec référence | Catalogue | Sans référence |
| --- | ---: | ---: | ---: |
| Personnages | 57 | 61 | 4 |
| Costumes | 75 | 85 | 10 |
| Boss, créatures et machines | 30 | 34 | 4 |
| Stages — image principale | 34 | 34 | 0 |
| Projectiles | 6 | 9 | 3 |

**224 PNG actifs uniques**, **42 archives**, **223 entrées de catalogue** et **21 sans référence attribuée**. **0 conformité 1:1 certifiée ; 0 ensemble d’animations complet.**

Ces chiffres viennent de [l’inventaire consolidé](../../production/asset_manifest.json) et de [la couverture du catalogue](../../production/coverage.json). Les références de costumes et les décors restent des candidats statiques. Aucun nouveau combattant jouable ni ensemble d’animations complet n’est livré.

## Nouveaux fichiers actifs

| Sujet | Rôle | Fichier | Dimensions | Octets |
| --- | --- | --- | --- | ---: |
| DeeBee — DeeBee multijoueur Gears 5 | costume | [deebee_skin_02.png](../../assets/costumes_v20/deebee_skin_02.png) | 1024 × 1536 | 1 698 869 |
| Reine Myrrah — Apparence multijoueur Gears 5 | costume | [myrrah_skin_02.png](../../assets/costumes_v20/myrrah_skin_02.png) | 1024 × 1536 | 2 001 344 |
| Dawn — architecture | architecture | [architecture.png](../../assets/stage_layers_v20/stage_dawn_g5/architecture.png) | 1670 × 941 | 1 674 693 |
| Dawn — far | far | [far.png](../../assets/stage_layers_v20/stage_dawn_g5/far.png) | 1672 × 941 | 2 185 809 |
| Dawn — floor | floor | [floor.png](../../assets/stage_layers_v20/stage_dawn_g5/floor.png) | 1671 × 941 | 1 459 732 |
| Dawn — foreground | foreground | [foreground.png](../../assets/stage_layers_v20/stage_dawn_g5/foreground.png) | 1671 × 941 | 135 770 |
| Dawn — horizon | horizon | [horizon.png](../../assets/stage_layers_v20/stage_dawn_g5/horizon.png) | 1670 × 941 | 515 212 |
| Dawn — mid | mid | [mid.png](../../assets/stage_layers_v20/stage_dawn_g5/mid.png) | 1670 × 941 | 399 652 |
| Village — architecture | architecture | [architecture.png](../../assets/stage_layers_v20/stage_village_g5/architecture.png) | 1670 × 941 | 2 736 682 |
| Village — far | far | [far.png](../../assets/stage_layers_v20/stage_village_g5/far.png) | 1671 × 941 | 2 006 858 |
| Village — floor | floor | [floor.png](../../assets/stage_layers_v20/stage_village_g5/floor.png) | 1671 × 941 | 992 734 |
| Village — foreground | foreground | [foreground.png](../../assets/stage_layers_v20/stage_village_g5/foreground.png) | 1672 × 941 | 131 837 |
| Village — horizon | horizon | [horizon.png](../../assets/stage_layers_v20/stage_village_g5/horizon.png) | 1672 × 941 | 250 101 |
| Village — mid | mid | [mid.png](../../assets/stage_layers_v20/stage_village_g5/mid.png) | 1672 × 941 | 279 951 |

Myrrah et DeeBee complètent deux attributions de costume existantes. Dawn et Village utilisent leurs masters V7 inchangés et chacun six PNG distincts : `far`, `horizon`, `floor`, `architecture`, `mid` et `foreground`. Les six rôles sont définis dans [les compositions V20](../../data/stage_compositions_v20.json).

## Révisions conservées

Les six premières versions remplacées restent dans `rejected_candidates/`, hors du total actif. Les fichiers natifs ont été conservés intégralement ; les corrections proviennent de nouveaux appels imagegen, sans retouche des pixels par script.

| Révision | Motif | Empreinte SHA256 |
| --- | --- | --- |
| [deebee_skin_02_initial.png](../../rejected_candidates/costumes_v20/deebee_skin_02_initial.png) | Grands peignes lumineux sur les épaules et doigts métalliques non conformes à la matière observée ; remplacés par un edit natif ciblé. | `ce8917e99821d917d859facf583b2344304220ec90a4b5d7a980f9f61fc30f3e` |
| [architecture_initial.png](../../rejected_candidates/stage_layers_v20/stage_dawn_g5/architecture_initial.png) | Bannière jaune haute et support maçonné de gauche omis ; restaurés par correction native. | `2a548220d3d6376e92bf814282a0b96b5339c6275781136c6caece2b9b28cee9` |
| [horizon_initial.png](../../rejected_candidates/stage_layers_v20/stage_dawn_g5/horizon_initial.png) | Échafaudages contre la falaise droite omis ; restaurés par correction native. | `d10311086e781ad8817881305403632031ca283015c98c70fc29f7cbbeab0e9c` |
| [mid_initial.png](../../rejected_candidates/stage_layers_v20/stage_dawn_g5/mid_initial.png) | Rails courbes en bas à droite omis ; restaurés par correction native. | `4d1dd9859fa5d75527a6c5c3fb2ad8a2b61d5fca37d8da7573cf31928190a94e` |
| [architecture_initial_missing_details.png](../../rejected_candidates/stage_layers_v20/stage_village_g5/architecture_initial_missing_details.png) | Panneaux de toit, traverses arrière et lianes centrales manquants ; restaurés par correction native. | `cafaaa79a2e36631719b836c7bd2831de7f1e49375e90e184441014bd8caa43e` |
| [horizon_initial_oversized.png](../../rejected_candidates/stage_layers_v20/stage_village_g5/horizon_initial_oversized.png) | Totem et plateforme trop grands ; échelle réduite par correction native. | `664ee4c94f15332b40a9d026732da845f4d4de51a50419d85369c655c7dd1c5b` |

## Appels réels et sorties conservées

**21 appels réels** ont produit **20 PNG natifs conservés** et **1 refus**. Les 20 fichiers se répartissent en **14 actifs** et **6 archives**. Aucun retour d’image de cette passe n’est perdu ou exclu pour défaut de sauvegarde.

| Ensemble | Appels V20 | PNG actifs | PNG archivés | Refus |
| --- | ---: | ---: | ---: | ---: |
| Dawn | 9 | 6 | 3 | 0 |
| Village | 8 | 6 | 2 | 0 |
| Myrrah | 1 | 1 | 0 | 0 |
| DeeBee | 2 | 1 | 1 | 0 |
| Lucas Reyes | 1 | 0 | 0 | 1 |
| **Total** | **21** | **14** | **6** | **1** |

| Sujet | Appels V20 | PNG conservés | Statut | Preuve |
| --- | ---: | ---: | --- | --- |
| DeeBee — DeeBee multijoueur Gears 5 | 2 | 2 | Candidat statique conservé | [Journal](../../data/generation_v20/deebee_skin_02_record.json) |
| Lucas Reyes | 1 | 0 | Refus V20, sans image | [Journal](../../data/generation_v20/lucas_reyes_record.json) |
| Reine Myrrah — Apparence multijoueur Gears 5 | 1 | 1 | Candidat statique conservé | [Journal](../../data/generation_v20/myrrah_skin_02_record.json) |
| Dawn — architecture | 2 | 2 | Candidat statique conservé | [Journal](../../data/generation_v20/stage_dawn_g5_architecture_record.json) |
| Dawn — far | 1 | 1 | Candidat statique conservé | [Journal](../../data/generation_v20/stage_dawn_g5_far_record.json) |
| Dawn — floor | 1 | 1 | Candidat statique conservé | [Journal](../../data/generation_v20/stage_dawn_g5_floor_record.json) |
| Dawn — foreground | 1 | 1 | Candidat statique conservé | [Journal](../../data/generation_v20/stage_dawn_g5_foreground_record.json) |
| Dawn — horizon | 2 | 2 | Candidat statique conservé | [Journal](../../data/generation_v20/stage_dawn_g5_horizon_record.json) |
| Dawn — mid | 2 | 2 | Candidat statique conservé | [Journal](../../data/generation_v20/stage_dawn_g5_mid_record.json) |
| Village — architecture | 2 | 2 | Candidat statique conservé | [Journal](../../data/generation_v20/stage_village_g5_architecture_record.json) |
| Village — far | 1 | 1 | Candidat statique conservé | [Journal](../../data/generation_v20/stage_village_g5_far_record.json) |
| Village — floor | 1 | 1 | Candidat statique conservé | [Journal](../../data/generation_v20/stage_village_g5_floor_record.json) |
| Village — foreground | 1 | 1 | Candidat statique conservé | [Journal](../../data/generation_v20/stage_village_g5_foreground_record.json) |
| Village — horizon | 2 | 2 | Candidat statique conservé | [Journal](../../data/generation_v20/stage_village_g5_horizon_record.json) |
| Village — mid | 1 | 1 | Candidat statique conservé | [Journal](../../data/generation_v20/stage_village_g5_mid_record.json) |

Lucas Reyes reste sans PNG après son unique appel V20 : `moderation_blocked`, étape `output`, catégorie `other`, requête `ed232367-0fb0-43a9-8bc1-8e053e12787b`. Le prompt et les octets de référence avaient été repris à l’identique de V17 après réinspection. Aucun nouvel appel ni reformulation n’a suivi ce refus. Kait Désert V19, Scion et grenade incendiaire V16 restent des refus historiques, sans appel V20.

## Recherches sans génération

Les **21 journaux V20** comprennent **15 sujets avec appel** et **6 recherches sans appel**. Ces six recherches n’ont pas apporté de nouvelle image complète qualifiée et n’ont créé aucun PNG de production.

| Sujet | Preuve |
| --- | --- |
| Anthony Carmine — Black Steel Anthony Carmine | [Journal](../../data/generation_v20/anthony_black_steel_g5_record.json) |
| Anya Stroud — Contrôle Gears of War 2 | [Journal](../../data/generation_v20/anya_skin_01_record.json) |
| Fahz Chutani — Hivebuster Fahz | [Journal](../../data/generation_v20/fahz_hivebuster_g5_record.json) |
| Gary Carmine | [Journal](../../data/generation_v20/gary_carmine_record.json) |
| Krav Jermad | [Journal](../../data/generation_v20/jermad_record.json) |
| Armored Prescott | [Journal](../../data/generation_v20/prescott_record.json) |

## Sources et intégration

Le [manifeste des références V20](../../production/reference_inputs/v20/manifest.json) conserve **2 nouveaux JPG officiels**, Dawn et Village de Gears 5 Operation 8 Drop 2, et cite **7 références externes réutilisées** : 3 pour Myrrah, 3 pour DeeBee et 1 pour Lucas. Les deux masters V7 et les PNG utilisés comme cibles d’edit sont tracés séparément dans les journaux.

Le prototype passe à **9 stages** et **61 PNG embarqués**, avec les **47 PNG de V19 identiques** et le moteur conservé. Ses 14 nouvelles images embarquées sont les **12 calques V20 et les 2 masters V7 de Dawn et Village**. Les costumes complètent la galerie ; ils ne deviennent pas des combattants jouables.

Les **17 tests** passent. Les contrôles Canvas couvrent **15 groupes** et **13 captures inspectées**. Le paquet hors ligne contient **17 scripts locaux** ; le monofichier reconstruit mesure **110 480 365 octets**. Ces contrôles ne valident pas une ouverture réelle du HTML, le CSS responsive, les entrées tactiles réelles ou une manette physique. [Rapport runtime](../qa_v20/runtime_visual_review.json) et [rapport de construction](../qa_v20/build-report-v20.json).

## Livrables et contrôles

- [État précis de reprise et manquants](REPRISE_V20.md).
- [Sources, corrections et limites visuelles](REFERENCE_REVIEW_V20.md).
- [Audit du catalogue](GAPS_AUDIT_V20.json) et [synthèse de QA visuelle](VISUAL_QA_V20.json).
- [Validation technique](VALIDATION_V20.json) et [construction de la bible](BIBLE_BUILD_V20.json).
- [Prototype](../../prototype/Gears_Combats_Prototype.html) et [instructions hors ligne](../../prototype/README.md).
- [Bible V20](../../livrables/Gears_of_War_Combats_Bible_v20.md).
