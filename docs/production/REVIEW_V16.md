# Revue V16 — sélection, traçabilité et limites

**14 décembre 2026.** Revue visuelle par les agents de références costumes et créatures, vérification technique et consolidation par le responsable de la passe.

## Sélection des images

Les quatre PNG actifs correspondent exactement aux fichiers natifs retenus : Benjamin Carmine, Kantus corrigé, Shock Grenade et Tai corrigé. Les premières sorties Kantus et Tai sont conservées dans les archives. Aucun script n’a retouché les pixels.

- **Kantus :** le cadrage initial, avec seulement 11/5 px en haut/bas, est remplacé par le candidat offrant 128/105 px à alpha ≥ 128. Les éléments majeurs sont préservés ; les microdétails restent à valider.
- **Shock Grenade :** tête circulaire, liaison métallique rigide et proportions générales cohérentes avec la vue Prima. Une seule vue extérieure, sans certification de toutes les surfaces.
- **Benjamin :** casque et haut du torse cohérents avec le portrait officiel ; les régions masquées ou hors champ restent extrapolées.
- **Tai :** concept E-Day uniquement. Le cadrage corrigé est retenu, avec 180/145 px en haut/bas et 78,841 % de hauteur occupée. Grande épaulière droite et holster préservés. Les tatouages restent différents du tracé de référence : correction nécessaire.

Les mesures et observations détaillées sont conservées dans [VISUAL_QA_V16.json](VISUAL_QA_V16.json). La présence d’une image n’est pas une certification de fidélité 1:1.

## Corrections documentaires issues de la relecture

1. Le résumé global de la QA inclut maintenant Tai parmi les corrections restantes, en cohérence avec sa fiche et la galerie.
2. La QA de correction Tai cite le prompt réellement envoyé : environ 76 % de hauteur, contre 78 % maximum dans le premier appel. La recommandation préparatoire de 75 % reste identifiable dans la première revue et n’est plus attribuée au prompt réellement exécuté.
3. Le paragraphe courant du README décrit les illustrations Berserker et King Raven effectivement intégrées. Les paragraphes historiques conservent leurs dates et leur contexte.

## Contrôle du prototype

Les deux boss affichent leurs PNG existants avec l’option Illustrations. La désactivation de l’option et l’absence d’image rétablissent le dessin simplifié. Les annonces de faiblesse et de charge restent présentes ; le libellé Berserker est ancré au-dessus de son illustration. La vulnérabilité du King Raven continue de s’appliquer à sa hitbox globale : le marqueur moteur n’introduit pas une partie destructible.

Le [rapport canvas natif](../qa_v16/render-report-v16.json) porte sur les vrais PNG en 1200 × 675. Les captures n’incluent pas le HUD HTML/CSS autour du canvas. Aucun nouveau contrôle de navigateur responsive ni de manette physique n’est revendiqué. Les poses restent fixes et le rotor n’est pas animé.

## Résultats vérifiés

- 28 journaux, 12 sujets tentés, 14 appels de génération avec les corrections.
- 6 PNG retournés : 4 actifs et 2 premières versions archivées.
- 8 refus, 16 recherches sans génération et 24 entrées toujours sans image.
- 168 PNG actifs et 20 archives après consolidation ; 182 images antérieures conservées à l’identique.
- 27 tests du catalogue et de la bible, 16 tests du prototype, validation des données et contrôle canvas réussis.
- Les cinq images embarquées dans l’HTML autonome sont identiques à leurs PNG sources.

[Rapport de validation](VALIDATION_V16.json) · [Audit des manquants](GAPS_AUDIT_V16.json) · [Listing](LISTING_V16.md).
