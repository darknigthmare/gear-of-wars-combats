# Listing V16 — images fixes et vérification

**14 décembre 2026**

**4 nouveaux PNG actifs**, **2 premières versions archivées après correction**, **8 refus de génération** et **16 entrées documentées sans génération faute de référence complète suffisante**. Les 28 manquants de départ ont tous un journal V16.

## Nouveaux fichiers retenus

| Sujet | Édition/source | Image | Dimensions natives | Réserve déterminante | Traçabilité |
| --- | --- | --- | --- | --- | --- |
| Benjamin Carmine | Gears of War 2 | [PNG](../../assets/characters_v16/benjamin_carmine.png) | 1024 × 1536 | Casque et torse comparés au guide officiel Gears 2. Avant-bras, mains, taille, jambes et bottes restent extrapolés. | [Journal](../../data/generation_v16/benjamin_carmine_record.json) |
| Kantus — Kantus Gears Tactics | Kantus — modèle final Gears Tactics publié par Ji Ruan | [PNG](../../assets/costumes_v16/kantus_skin_02.png) | 1024 × 1536 | Source de production Ji Ruan / Gears Tactics. Cadrage corrigé ; petits reliefs et textures légèrement réinterprétés, détails fins encore à valider. | [Journal](../../data/generation_v16/kantus_skin_02_record.json) |
| Tai Kaliso — E-Day sur références officielles | Gears of War: E-Day — concept officiel Regin Wellander / Laurine Tournois; modèle final non établi | [PNG](../../assets/costumes_v16/tai_skin_02.png) | 1024 × 1536 | Candidat d’après le concept officiel E-Day, pas le modèle final. Épaulière droite et holster conservés ; tatouages encore différents du tracé de référence, correction requise. | [Journal](../../data/generation_v16/tai_skin_02_record.json) |
| Grenade Shock | Gears of War 4 — modèle extérieur Shock Grenade vérifié dans le guide officiel | [PNG](../../assets/projectiles_v16/projectile_shock_grenade_g4.png) | 2051 × 767 | Forme extérieure comparée au guide officiel Prima Gears 4 : tête circulaire aplatie et liaison métallique rigide. Une vue seulement, aucune animation ni logique d’impact. | [Journal](../../data/generation_v16/projectile_shock_grenade_g4_record.json) |

Chaque fichier contient un seul sujet fixe. Les PNG natifs sont copiés sans rééchantillonnage, recomposition par script ou retouche des pixels. Les deux corrections ont été produites par le générateur et leurs premières versions sont conservées séparément.

## Mesures techniques des PNG actifs

Les marges sont mesurées sur la silhouette à alpha ≥ 128, dans l’ordre gauche, haut, droite, bas. La transparence n’établit pas à elle seule une conformité visuelle.

| ID | Mode | Marges L/H/D/B en px | Pixels entièrement transparents | SHA-256 |
| --- | --- | --- | --- | --- |
| benjamin_carmine | RGBA | 160, 40, 193, 23 | 61.65 % | 50631dfa41a49c76e49a6176296f5fe3c2de4a7ac90484f6dd473c4f95aefbfa |
| kantus_skin_02 | RGBA | 199, 128, 165, 105 | 65.17 % | ec0f442aaa9b7dc2194ed61efd01301a3db95f71b8d505a61b10863b0c8ed263 |
| tai_skin_02 | RGBA | 212, 180, 199, 145 | 68.81 % | 7348457595f53f9c5f3b784d0fb8ebee9c981d23c08826e3ea2dcb7c008a54a9 |
| projectile_shock_grenade_g4 | RGBA | 443, 91, 417, 93 | 86.73 % | 550a40e40ea952177d66ea8908d12a562be4e56225f6486b7f207921f21fb6ba |

## Révisions conservées hors sélection active

| Sujet | Première version | Raison |
| --- | --- | --- |
| kantus_skin_02 | [Archive](../../rejected_candidates/costumes_v16/kantus_skin_02_initial.png) | Première sortie V16 conservée hors sélection active après correction de cadrage. |
| tai_skin_02 | [Archive](../../rejected_candidates/costumes_v16/tai_skin_02_initial.png) | Première sortie V16 conservée hors sélection active après correction de cadrage et des tatouages. |

## Résultats refusés

| Sujet | Édition demandée | Journal |
| --- | --- | --- |
| Chairman Prescott | Gears 5 — Armored Prescott Operation 6 | [Refus](../../data/generation_v16/prescott_record.json) |
| Mina Jinn — Gears of War 4 | Mina Jinn — tenue officielle, modèle final Gears of War 4 | [Refus](../../data/generation_v16/mina_jinn_g4_record.json) |
| Damon Baird — Campagne Gears of War 2006 | Gears of War 2006 — capture de prépublication juin 2006 | [Refus](../../data/generation_v16/baird_skin_02_record.json) |
| Augustus Cole — Kilo Squad Judgment | Jeune Cole — modèle original Judgment | [Refus](../../data/generation_v16/cole_skin_01_record.json) |
| Kait Diaz — Désert Gears 5 | Desert Armor Kait — Gears 5 | [Refus](../../data/generation_v16/kait_skin_03_record.json) |
| Fahz Chutani — Hivebuster Fahz | Hivebuster Fahz — skin multijoueur Operation 6 | [Refus](../../data/generation_v16/fahz_hivebuster_g5_record.json) |
| Scion | Gears of War 4 — Scion avec Dropshot, pose fixe | [Refus](../../data/generation_v16/boss_scion_g4_record.json) |
| Grenade incendiaire | Gears of War 4 — grenade incendiaire, modèle extérieur isolé | [Refus](../../data/generation_v16/projectile_incendiary_grenade_g4_record.json) |

Aucun PNG n’a été retourné pour ces huit sujets. Aucun renommage d’identité, changement de moteur ou nouvelle reformulation après leur refus V16 n’a été utilisé. Les messages et identifiants de requête réels figurent dans chaque journal.

[Revue visuelle indépendante](VISUAL_QA_V16.json) · [Audit complet des 28 entrées](GAPS_AUDIT_V16.json) · [État des manquants](REPRISE_V16.md).
