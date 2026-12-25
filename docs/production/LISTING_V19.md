# Listing de production V19 — Cole, Dom, River et Tomb

**14 décembre 2026 · base `cdddcd72d6ce2bc0b84dea68a85e112cfbf8cfc5`**

**14 nouveaux PNG actifs** : **2 costumes** et **12 calques indépendants** pour River et Tomb. **2 révisions archivées**, **1 refus de génération**.

| Catégorie | Avec référence | Catalogue | Sans référence |
| --- | --- | --- | --- |
| Personnages | 57 | 61 | 4 |
| Costumes | 73 | 85 | 12 |
| Boss, créatures et machines | 30 | 34 | 4 |
| Stages — image principale | 34 | 34 | 0 |
| Projectiles | 6 | 9 | 3 |

**210 PNG actifs uniques**, **36 archives**, **223 entrées de catalogue** et **23 sans référence attribuée**. **0 conformité 1:1 certifiée ; 0 ensemble d’animations complet.**

## Nouveaux fichiers actifs

| Sujet | Rôle | Fichier | Dimensions | Octets |
| --- | --- | --- | --- | --- |
| Augustus Cole — Kilo Squad Judgment | costume | [cole_skin_01.png](../../assets/costumes_v19/cole_skin_01.png) | 1024 × 1536 | 1765691 |
| Dominic Santiago — Campagne Gears of War 2 | costume | [dom_skin_03.png](../../assets/costumes_v19/dom_skin_03.png) | 1024 × 1536 | 1801618 |
| River — architecture | architecture | [architecture.png](../../assets/stage_layers_v19/stage_river_g5/architecture.png) | 1671 × 941 | 2003885 |
| River — far | far | [far.png](../../assets/stage_layers_v19/stage_river_g5/far.png) | 1671 × 941 | 1520328 |
| River — floor | floor | [floor.png](../../assets/stage_layers_v19/stage_river_g5/floor.png) | 1672 × 941 | 1001775 |
| River — foreground | foreground | [foreground.png](../../assets/stage_layers_v19/stage_river_g5/foreground.png) | 1672 × 941 | 73491 |
| River — horizon | horizon | [horizon.png](../../assets/stage_layers_v19/stage_river_g5/horizon.png) | 1671 × 941 | 997416 |
| River — mid | mid | [mid.png](../../assets/stage_layers_v19/stage_river_g5/mid.png) | 1671 × 941 | 332974 |
| Tomb — architecture | architecture | [architecture.png](../../assets/stage_layers_v19/stage_tomb_g5/architecture.png) | 1672 × 941 | 2213496 |
| Tomb — far | far | [far.png](../../assets/stage_layers_v19/stage_tomb_g5/far.png) | 1672 × 941 | 1542703 |
| Tomb — floor | floor | [floor.png](../../assets/stage_layers_v19/stage_tomb_g5/floor.png) | 1672 × 941 | 1174242 |
| Tomb — foreground | foreground | [foreground.png](../../assets/stage_layers_v19/stage_tomb_g5/foreground.png) | 1672 × 941 | 115016 |
| Tomb — horizon | horizon | [horizon.png](../../assets/stage_layers_v19/stage_tomb_g5/horizon.png) | 1672 × 941 | 207075 |
| Tomb — mid | mid | [mid.png](../../assets/stage_layers_v19/stage_tomb_g5/mid.png) | 1672 × 941 | 1063146 |

Les deux costumes sont des références statiques. Les calques forment deux compositions candidates ; ils ne changent pas les images principales déjà sélectionnées. Aucune animation complète ni nouveau combattant jouable n’est attribué à ces PNG.

## Révisions conservées

| Révision | Motif | Empreinte SHA256 |
| --- | --- | --- |
| [cole_skin_01_initial_padding.png](../../rejected_candidates/costumes_v19/cole_skin_01_initial_padding.png) | Cadrage initial trop serré : avec un seuil alpha ≥ 128, les marges atteignent 4,8 % en haut et 2,9 % en bas. Le PNG natif intégral est conservé ; une correction générée des marges le remplace, sans retouche par script. | 9fe4435b795300136622246833a50f8a07c4679c32051f43eaf0f85fdd127e20 |
| [tomb_floor_before_extension.png](../../rejected_candidates/v19/tomb_floor_before_extension.png) | Sol initial limité à la bande basse ; remplacé par le sol prolongé derrière les bases pour réduire les lacunes de raccord. | 776079250319cfb5c1a1b505cac6286ba98a4f00c4a43030c6f4e8ff523ab8b1 |

## Appels réels et incident de sauvegarde

**19 appels réels** : 9 pour Tomb, 6 pour River, 2 pour Cole, 1 pour Dom et 1 pour Kait. **18 appels ont retourné une image** ; 16 PNG ont été conservés, soit 14 actifs et 2 archives. Deux sorties initiales de Tomb ont été affichées, mais leur fichier natif était vide après saturation du disque. Elles ne sont comptées ni dans les archives ni dans les livrables. Les mêmes demandes ont ensuite produit des fichiers complets vérifiés après libération d’espace. Le calque MID de River a été récupéré à partir des octets retournés par son unique appel, sans nouvelle génération.

| Sujet | Appels V19 | PNG conservés | Statut | Preuve |
| --- | --- | --- | --- | --- |
| Augustus Cole — Kilo Squad Judgment | 2 | 2 | generated_reference_pending_validation | [Journal](../../data/generation_v19/cole_skin_01_record.json) |
| Dominic Santiago — Campagne Gears of War 2 | 1 | 1 | generated_reference_pending_validation | [Journal](../../data/generation_v19/dom_skin_03_record.json) |
| Kait Diaz — Désert Gears 5 | 1 | 0 | blocked_generator_refusal | [Journal](../../data/generation_v19/kait_skin_03_record.json) |
| River — architecture | 1 | 1 | generated_reference_pending_validation | [Journal](../../data/generation_v19/stage_river_g5_architecture_record.json) |
| River — far | 1 | 1 | generated_reference_pending_validation | [Journal](../../data/generation_v19/stage_river_g5_far_record.json) |
| River — floor | 1 | 1 | generated_reference_pending_validation | [Journal](../../data/generation_v19/stage_river_g5_floor_record.json) |
| River — foreground | 1 | 1 | generated_reference_pending_validation | [Journal](../../data/generation_v19/stage_river_g5_foreground_record.json) |
| River — horizon | 1 | 1 | generated_reference_pending_validation | [Journal](../../data/generation_v19/stage_river_g5_horizon_record.json) |
| River — mid | 1 | 1 | generated_reference_pending_validation | [Journal](../../data/generation_v19/stage_river_g5_mid_record.json) |
| Tomb — architecture | 2 | 1 | generated_reference_pending_validation | [Journal](../../data/generation_v19/stage_tomb_g5_architecture_record.json) |
| Tomb — far | 1 | 1 | generated_reference_pending_validation | [Journal](../../data/generation_v19/stage_tomb_g5_far_record.json) |
| Tomb — floor | 2 | 2 | generated_reference_pending_validation | [Journal](../../data/generation_v19/stage_tomb_g5_floor_record.json) |
| Tomb — foreground | 1 | 1 | generated_reference_pending_validation | [Journal](../../data/generation_v19/stage_tomb_g5_foreground_record.json) |
| Tomb — horizon | 1 | 1 | generated_reference_pending_validation | [Journal](../../data/generation_v19/stage_tomb_g5_horizon_record.json) |
| Tomb — mid | 2 | 1 | generated_reference_pending_validation | [Journal](../../data/generation_v19/stage_tomb_g5_mid_record.json) |

Kait Désert reste sans PNG après le refus V19 : code `moderation_blocked`, à l’étape de sortie, catégorie `other`, requête `1732a049-5f40-4a7a-af31-49a967a38d36`. Aucune relance n’a suivi ce refus. Les prompts initiaux de Cole, Kait et Dom ont été repris à l’identique des journaux V16 et V17 après réinspection des mêmes références ; aucune reformulation d’évitement n’est comptée.

Les **23 journaux V19** contiennent 15 entrées avec appel et 8 entrées de recherche sans appel. Les [sources conservées](../../production/reference_inputs/v19/manifest.json) comprennent 14 nouvelles images et 3 références de Dom déjà conservées en V17.

## Livrables et contrôles

- [État des manquants](REPRISE_V19.md).
- [Sources et décisions visuelles](REFERENCE_REVIEW_V19.md).
- [Rapport visuel](VISUAL_QA_V19.json).
- [Validation technique](VALIDATION_V19.json).
- [Prototype](../../prototype/Gears_Combats_Prototype.html) et [instructions hors ligne](../../prototype/README.md).
- [Bible V19](../../livrables/Gears_of_War_Combats_Bible_v19.md).
