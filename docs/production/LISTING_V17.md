# Listing V17 — personnages, costumes et calques de décor

**14 décembre 2026**

**13 nouveaux PNG actifs** : 1 référence(s) de personnage, 0 costume(s) et **12 calques indépendants** pour Gridlock et Regency. **5 premières versions archivées après correction**, **3 refus de génération**.

## Fichiers réellement produits

| Sujet / couche | Fichier | Dimensions natives | Journal |
| --- | --- | --- | --- |
| Mags Carter | [PNG](../../assets/characters_v17/mags_carter.png) | 1199 × 1312 | [Production](../../data/generation_v17/mags_carter_record.json) |
| Gridlock — far | [PNG](../../assets/stage_layers_v17/stage_gridlock_gow4/far.png) | 1672 × 941 | [Production](../../data/generation_v17/stage_gridlock_gow4_far_record.json) |
| Gridlock — horizon | [PNG](../../assets/stage_layers_v17/stage_gridlock_gow4/horizon.png) | 1672 × 941 | [Production](../../data/generation_v17/stage_gridlock_gow4_horizon_record.json) |
| Gridlock — architecture | [PNG](../../assets/stage_layers_v17/stage_gridlock_gow4/architecture.png) | 1672 × 941 | [Production](../../data/generation_v17/stage_gridlock_gow4_architecture_record.json) |
| Gridlock — mid | [PNG](../../assets/stage_layers_v17/stage_gridlock_gow4/mid.png) | 1672 × 941 | [Production](../../data/generation_v17/stage_gridlock_gow4_mid_record.json) |
| Gridlock — floor | [PNG](../../assets/stage_layers_v17/stage_gridlock_gow4/floor.png) | 1671 × 941 | [Production](../../data/generation_v17/stage_gridlock_gow4_floor_record.json) |
| Gridlock — foreground | [PNG](../../assets/stage_layers_v17/stage_gridlock_gow4/foreground.png) | 1672 × 941 | [Production](../../data/generation_v17/stage_gridlock_gow4_foreground_record.json) |
| Regency — far | [PNG](../../assets/stage_layers_v17/stage_regency_g5/far.png) | 1672 × 941 | [Production](../../data/generation_v17/stage_regency_g5_far_record.json) |
| Regency — horizon | [PNG](../../assets/stage_layers_v17/stage_regency_g5/horizon.png) | 1672 × 941 | [Production](../../data/generation_v17/stage_regency_g5_horizon_record.json) |
| Regency — architecture | [PNG](../../assets/stage_layers_v17/stage_regency_g5/architecture.png) | 1672 × 941 | [Production](../../data/generation_v17/stage_regency_g5_architecture_record.json) |
| Regency — mid | [PNG](../../assets/stage_layers_v17/stage_regency_g5/mid.png) | 1672 × 941 | [Production](../../data/generation_v17/stage_regency_g5_mid_record.json) |
| Regency — floor | [PNG](../../assets/stage_layers_v17/stage_regency_g5/floor.png) | 1671 × 941 | [Production](../../data/generation_v17/stage_regency_g5_floor_record.json) |
| Regency — foreground | [PNG](../../assets/stage_layers_v17/stage_regency_g5/foreground.png) | 1672 × 941 | [Production](../../data/generation_v17/stage_regency_g5_foreground_record.json) |

Chaque PNG est copié depuis la sortie native du générateur. Aucune retouche, extraction de pixels, découpe ou mise à l’échelle par script n’a été appliquée. Les rendus Canvas servent à vérifier la composition et le prototype ; ils ne sont pas comptés comme de nouveaux assets.

## Deux compositions en six couches

| Stage | Jeu | Calques | Fichiers |
| --- | --- | --- | --- |
| Gridlock | Gears of War 4 | 6 / 6 | [far](../../assets/stage_layers_v17/stage_gridlock_gow4/far.png) · [horizon](../../assets/stage_layers_v17/stage_gridlock_gow4/horizon.png) · [architecture](../../assets/stage_layers_v17/stage_gridlock_gow4/architecture.png) · [mid](../../assets/stage_layers_v17/stage_gridlock_gow4/mid.png) · [floor](../../assets/stage_layers_v17/stage_gridlock_gow4/floor.png) · [foreground](../../assets/stage_layers_v17/stage_gridlock_gow4/foreground.png) |
| Regency | Gears 5 — Operation 5 | 6 / 6 | [far](../../assets/stage_layers_v17/stage_regency_g5/far.png) · [horizon](../../assets/stage_layers_v17/stage_regency_g5/horizon.png) · [architecture](../../assets/stage_layers_v17/stage_regency_g5/architecture.png) · [mid](../../assets/stage_layers_v17/stage_regency_g5/mid.png) · [floor](../../assets/stage_layers_v17/stage_regency_g5/floor.png) · [foreground](../../assets/stage_layers_v17/stage_regency_g5/foreground.png) |

Dix couches conservent un canevas natif 1672 × 941 ; les deux sols corrigés font 1671 × 941. Leur affichage normalise le cadre complet vers le canevas logique 1200 × 675 du prototype, sans modifier les fichiers. Le rendu suit ciel, horizon, sol, architecture, plan intermédiaire, acteurs puis premier plan. Le sol étendu sous les objets ferme les jours de ciel repérés lors de la première inspection ; la ligne physique des pieds reste à y=545.

## Contrôle des détails

Mags Carter utilise les rendus de production E-Day de Vinicius Favero. Une correction augmente les marges ; une seconde remplace la bande jaune erronée par le chevron et le rouage sur le disque droit anatomique et réduit les cheveux. Les asymétries, les marques opposées, la tenue et les bottes sont confrontées aux sources. Les petits motifs, les textures et le dos animé ne sont pas certifiés.

Gridlock conserve la tour horloge, le Coastal Hotel, le pavillon à cloche et la gare. Une correction retire la duplication des tours de gare dans le plan lointain. Regency utilise la terrasse de l’aigle, la statue, la fontaine, les jardinières et les bannières ; la façade opposée du palais ne fait pas partie de cette composition.

## Métadonnées natives

| ID | Mode | Alpha transparent | SHA-256 |
| --- | --- | --- | --- |
| mags_carter | RGBA | True | 77ec0f8f0119eb824e50959c00e860db3e37200a15db465fbed8d8eeea607efc |
| stage_gridlock_gow4_far | RGB | False | 7f4a51b8560922411384bf27143dc08e84ba48142d203ee6b381e30640522788 |
| stage_gridlock_gow4_horizon | RGBA | True | 65ac0da7d55c54dc58b7a3519043a9e0a31eb6482632b97621ede256d6b8deaa |
| stage_gridlock_gow4_architecture | RGBA | True | 478bdaab13d12cd660ae2e8576a96a3d96425c4a3b34ba9675e2276cc7bfa216 |
| stage_gridlock_gow4_mid | RGBA | True | 6dd348149f6fbcd042eacb255b2c73cf7736430dfd353102d6bcf33fbab6e7f0 |
| stage_gridlock_gow4_floor | RGBA | True | b8eb845babfb36370399f1816b21d00af8401fd2ab77ad1e20f6abd24d0e1ada |
| stage_gridlock_gow4_foreground | RGBA | True | afd5bb3d426add8dc105afdc8a937118e1f938422f9d58be3ea16c022887d4db |
| stage_regency_g5_far | RGB | False | 70964b14163e36c3b4701cdf114c6190ad0d91301b40782a181c28781f575e70 |
| stage_regency_g5_horizon | RGBA | True | ceff4d0ed51c38b2b3cf94d5f1d4fa4d7bb8cdff340adff04497d1b4798fc24b |
| stage_regency_g5_architecture | RGBA | True | cce797a8a379d48fc3295ef1845244f80d46baf9b5d4387de5742da327d80206 |
| stage_regency_g5_mid | RGBA | True | 3cabea2ce309729fe797ea414fe420b5f3ae1654d0fbe986d6cb2a40e21f3444 |
| stage_regency_g5_floor | RGBA | True | 843518aa0cc089a8e6f0ab523a0c7603394a205d7d0476f5194fc7bd5749ea5a |
| stage_regency_g5_foreground | RGBA | True | e2ffac0c42427455fa147d6ae4ff64ba429c8f9870e42661f06067f6cb823b5a |

## Révisions remplacées

| Révision conservée | Appel | Raison |
| --- | --- | --- |
| [PNG](../../rejected_candidates/characters_v17/mags_carter_revision_1.png) | mags_carter_eday | Candidat remplacé après correction ciblée ; réserves dans la revue V17. |
| [PNG](../../rejected_candidates/characters_v17/mags_carter_revision_2.png) | mags_carter_eday_padding | Candidat remplacé après correction ciblée ; réserves dans la revue V17. |
| [PNG](../../rejected_candidates/stage_layers_v17/stage_gridlock_gow4/horizon_revision_1.png) | gridlock_horizon | Candidat remplacé après correction ciblée ; réserves dans la revue V17. |
| [PNG](../../rejected_candidates/stage_layers_v17/stage_gridlock_gow4/floor_revision_1.png) | gridlock_floor | Candidat remplacé après correction ciblée ; réserves dans la revue V17. |
| [PNG](../../rejected_candidates/stage_layers_v17/stage_regency_g5/floor_revision_1.png) | regency_floor | Candidat remplacé après correction ciblée ; réserves dans la revue V17. |

## Appels sans image

| Sujet | Édition | Journal |
| --- | --- | --- |
| Lucas Reyes | Gears of War: E-Day | [Résultat](../../data/generation_v17/lucas_reyes_record.json) |
| Dominic Santiago — Campagne Gears of War 2 | Gears of War 2 (2008) — Xbox 360 | [Résultat](../../data/generation_v17/dom_skin_03_record.json) |
| Reine Myrrah — Apparence multijoueur Gears 5 | Gears 5 | [Résultat](../../data/generation_v17/myrrah_skin_02_record.json) |

Les refus restent des absences de fichier. Aucun résultat n’est remplacé par un lien d’aperçu ou une variante d’un autre jeu. Les requêtes réelles, les erreurs et les identifiants retournés figurent dans les journaux.

[Audit des fichiers](GAPS_AUDIT_V17.json) · [Revue visuelle](VISUAL_QA_V17.json) · [Manquants](REPRISE_V17.md).
