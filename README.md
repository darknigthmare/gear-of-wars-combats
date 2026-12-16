# Gears of War Combats

Corpus de conception, prototype et références visuelles consolidés le **14 décembre 2026** pour Darknigthmare.

## Bible de conception V23 — audit du catalogue

[Bible V23 consolidée](livrables/Gears_of_War_Combats_Bible_v23.md) : contenu V22 préservé et annexe V23 intégrée.

[Inventaire exhaustif des 223 fiches V22 et pistes d’extension](livrables/Gears_of_War_Combats_Annexe_Audit_V23.md). 188 candidats d’édition cible, 16 références alternatives, 19 absences ; 132 calques de stage restent à produire. Cette annexe documentaire ne change ni le moteur V22, ni les assets, ni la certification artistique. L’exhaustivité canonique de la franchise reste à établir.

## État courant — passe V22 — Gary, Jacinto et Galangi

**13 nouveaux PNG actifs** : **Gary Carmine en pied** et **12 calques indépendants** pour Jacinto et Galangi Beach. **8 révisions archivées**, **2 refus confirmés** et **aucun appel indéterminé** dans cette passe.

| Catégorie | Avec référence | Catalogue | Sans référence |
| --- | ---: | ---: | ---: |
| Personnages | 59 | 61 | 2 |
| Costumes | 75 | 85 | 10 |
| Boss, créatures et machines | 30 | 34 | 4 |
| Stages — image principale | 34 | 34 | 0 |
| Projectiles | 6 | 9 | 3 |

**250 PNG actifs uniques**, **55 archives**, **223 entrées de catalogue** et **19 sans référence attribuée**. **0 conformité 1:1 certifiée ; 0 ensemble d’animations complet.**

Gary complète la galerie avec une candidate statique Gears of War 4 ; les détails des bottes, des revers et du bas du pantalon restent partiellement interprétés. Jacinto — campagne Gears of War 2, Tenuous Footing — et Galangi Beach — Gears 5, Hivebusters — disposent chacun de six calques séparés. Les quatre corrections de Jacinto et les trois corrections de Galangi sont conservées dans les journaux et les archives. Une fine limite périphérique de Galangi reste à surveiller aux extrêmes de parallaxe.

**12 arènes sur 34** possèdent les six calques candidats ; **22 ensembles** restent à produire. Les masters antérieurs sont conservés.

Le prototype propose **13 stages**, utilise **89 PNG natifs** et conserve ses **3 rencontres**. Ses 75 images précédentes et son moteur sont identiques à V21. Les 14 images nouvellement référencées sont les 12 calques et les 2 masters antérieurs ; Gary reste une référence de galerie. Les contrôles exécutés comprennent **35 tests Python**, **17 tests du moteur** et **19 groupes de QA Canvas**. Les **24 captures** comprennent **13 vues inspectées**. Les périmètres et résultats sont détaillés dans la [validation V22](docs/production/VALIDATION_V22.json) et le [rapport de rendu](docs/qa_v22/render-report-v22.json).

Le paquet standard comprend `prototype/Gears_Combats_Prototype.html` (**66 732 octets**) et la hiérarchie native `assets/` utilisée par ses 89 images. Le [contrôle de construction](docs/qa_v22/build-report-v22.json) vérifie les sources et leur identité. `node prototype/build.mjs --standalone` permet de reconstruire un HTML autonome de **160 488 345 octets** ; sa comparaison exacte a été vérifiée dans un fichier temporaire. Ce monofichier de contrôle ne fait pas partie du paquet standard. Le retrait du temporaire est suivi dans le [journal de nettoyage](docs/qa_v22/standalone_cleanup_v22.json).

**23 appels confirmés = 10 Jacinto + 9 Galangi + 2 Gary + 2 costumes**. Les **21 PNG retournés** sont tous conservés, soit **13 actifs et 8 archives**. Les refus V22 concernent Anthony Black Steel Gears 5 et RAAM’s Shadow, avec un seul appel par sujet et aucune relance après refus. Les **22 journaux** comprennent aussi **7 recherches sans appel**. Les sources et les surfaces non vérifiées restent détaillées dans la revue V22.

La **[Bible V22](livrables/Gears_of_War_Combats_Bible_v22.md)** ajoute le chapitre Gary, Jacinto et Galangi et conserve les trois guides originaux, les **68 rubriques** et les **40 cas d’acceptation de conception**. Ces 40 cas restent **non exécutés** et ne sont pas inclus dans les tests techniques annoncés ci-dessus.

- [Prototype hors ligne](prototype/Gears_Combats_Prototype.html) et [instructions](prototype/README.md).
- [Galerie complète](Galerie_Personnages.html) et [Bible V22](livrables/Gears_of_War_Combats_Bible_v22.md).
- [Listing](docs/production/LISTING_V22.md), [manquants](docs/production/REPRISE_V22.md) et [revue des références](docs/production/REFERENCE_REVIEW_V22.md).
- [Audit](docs/production/GAPS_AUDIT_V22.json), [QA visuelle](docs/production/VISUAL_QA_V22.json), [validation](docs/production/VALIDATION_V22.json) et [construction de la bible](docs/production/BIBLE_BUILD_V22.json).

Les résultats Canvas ne remplacent pas une validation du navigateur, du tactile ou d’une manette physique. Les compteurs mesurent la présence de références et de fichiers ; ils ne certifient ni la fidélité canonique ni un nouveau combattant jouable. L’historique V21 et les passes précédentes sont conservés ci-dessous.

## Historique — passe V21 — Jermad, Ritual et Clocktower

**13 nouveaux PNG actifs** : **Jermad en pied** et **12 calques indépendants** pour Ritual et Clocktower. **5 révisions archivées**, **1 refus confirmé**, **3 intentions d’appel au statut indéterminé** séparées des appels confirmés.

| Catégorie | Avec référence | Catalogue | Sans référence |
| --- | --- | --- | --- |
| Personnages | 58 | 61 | 3 |
| Costumes | 75 | 85 | 10 |
| Boss, créatures et machines | 30 | 34 | 4 |
| Stages — image principale | 34 | 34 | 0 |
| Projectiles | 6 | 9 | 3 |

**237 PNG actifs uniques**, **47 archives**, **223 entrées de catalogue** et **20 sans référence attribuée**. **0 conformité 1:1 certifiée ; 0 ensemble d’animations complet.**

Jermad complète la galerie avec une pose en pied. Ritual et Clocktower disposent chacun de six calques séparés intégrés au sélecteur. Les corrections de Ritual restaurent le cadrage, le sol, l’arbre droit et les proportions du groupe central ; les PNG remplacés restent archivés.

**10 arènes sur 34** possèdent les six calques candidats ; **24 ensembles** restent à produire.

Le prototype propose **11 stages**, utilise **75 PNG natifs** et conserve ses **3 rencontres**. Les 61 images précédentes et le moteur sont identiques à V20. Les 14 images nouvellement référencées sont les 12 calques et les 2 masters antérieurs ; Jermad reste une référence statique de la galerie. Les **17 tests** passent ; la QA Canvas couvre **17 groupes et 22 captures**.

Le paquet standard comprend `prototype/Gears_Combats_Prototype.html` (**65,033 octets**) et la hiérarchie native `assets/` utilisée par ses 75 images. Les **17 anciens scripts de données dérivés** ont été vérifiés puis retirés (**110,422,832 octets**), sans supprimer de PNG. `node prototype/build.mjs --standalone` reconstruit un HTML autonome de **136,298,941 octets**. Sa comparaison exacte a été effectuée dans un fichier temporaire, retiré après succès ; le monofichier n’est pas livré localement dans cette passe. SHA256 vérifié : `a6b3b6f333d67ce2fdd49abf62a6839183eee571e0f8a7d18cfbf1a6482867c7`.

Les écarts de sources, proportions, matériaux, alpha et petits détails restent explicités. La fidélité 1:1 demeure l’objectif ; aucune certification canonique, animation complète ou nouveau combattant jouable n’est ajoutée.

**19 appels confirmés = 10 Ritual + 6 Clocktower + 2 Jermad + 1 Kait Désert**. Les **18 PNG retournés** sont tous conservés, soit **13 actifs et 5 archives**. L’unique refus V21 concerne Kait Désert ; aucune image ni reformulation après ce refus. Les trois intentions Ritual d’une cellule rompue restent séparées : aucune réponse outil ni aucun identifiant de requête ne permet de confirmer leur exécution.

- [Prototype hors ligne](prototype/Gears_Combats_Prototype.html) et [instructions](prototype/README.md).
- [Galerie complète](Galerie_Personnages.html) et [Bible V21](livrables/Gears_of_War_Combats_Bible_v21.md).
- [Listing](docs/production/LISTING_V21.md), [manquants](docs/production/REPRISE_V21.md) et [revue des références](docs/production/REFERENCE_REVIEW_V21.md).
- [Audit](docs/production/GAPS_AUDIT_V21.json), [QA visuelle](docs/production/VISUAL_QA_V21.json) et [validation](docs/production/VALIDATION_V21.json).

Les résultats Canvas ne remplacent pas une validation du navigateur, du tactile ou d’une manette physique. Les compteurs mesurent la présence de références et de fichiers, pas le nombre de combattants jouables.

## Historique — passe V20 — Myrrah, DeeBee, Dawn et Village

**14 nouveaux PNG actifs** : **2 costumes** et **12 calques indépendants** pour Dawn et Village. **6 révisions archivées**, **1 refus de génération**, **aucune sortie perdue**.

| Catégorie | Avec référence | Catalogue | Sans référence |
| --- | ---: | ---: | ---: |
| Personnages | 57 | 61 | 4 |
| Costumes | 75 | 85 | 10 |
| Boss, créatures et machines | 30 | 34 | 4 |
| Stages — image principale | 34 | 34 | 0 |
| Projectiles | 6 | 9 | 3 |

**224 PNG actifs uniques**, **42 archives**, **223 entrées de catalogue** et **21 sans référence attribuée**. **0 conformité 1:1 certifiée ; 0 ensemble d’animations complet.**

Myrrah et DeeBee dans leurs apparences multijoueurs de Gears 5 complètent la galerie de costumes. Dawn et Village de Gears 5 Operation 8 Drop 2 disposent chacun de six calques indépendants intégrés au sélecteur du prototype. Leurs masters V7 sont conservés. Les corrections ont rétabli les matières des épaules et des mains de DeeBee, les détails omis de Dawn et Village et les rails de Dawn.

**8 arènes sur 34** possèdent les six calques candidats ; **26 arènes** restent à séparer. Le prototype propose **9 stages**, **61 PNG embarqués** et ses **3 rencontres conservées**. Les 47 PNG de V19 et le moteur sont identiques. Les 14 images nouvellement embarquées sont les 12 calques V20 et les 2 masters V7 ; les costumes restent des références de galerie, sans nouveau combattant jouable.

Les **17 tests** passent. La QA Canvas couvre **15 groupes de vérification** et **13 captures inspectées** ; le paquet hors ligne de **17 scripts locaux** et son monofichier reconstruit ont été vérifiés. La QA ne valide pas une ouverture réelle du HTML dans un navigateur, le CSS responsive, le tactile réel, la manette physique ni la mémoire réelle du navigateur. [Rapport runtime](docs/qa_v20/runtime_visual_review.json) et [construction](docs/qa_v20/build-report-v20.json).

Les deux costumes et les deux compositions sont acceptés comme candidats statiques avec réserves. Les visages, microdétails, marges et couleurs non directement attestées restent à revoir ; les stages adaptent la perspective des sources à une bande de combat. Aucune fidélité 1:1 n’est certifiée.

Les **21 appels réels** ont donné **20 PNG natifs conservés** et **1 refus Lucas Reyes V20**, sans relance après ce refus. Les six recherches sans appel restent tracées dans les 21 journaux de la passe. Les refus Kait V19, Scion V16 et grenade incendiaire V16 restent historiques, sans nouvel appel V20.

- [Prototype hors ligne](prototype/Gears_Combats_Prototype.html) et [instructions de reconstruction](prototype/README.md).
- [Galerie complète](Galerie_Personnages.html) et [Bible V20](livrables/Gears_of_War_Combats_Bible_v20.md).
- [Listing V20](docs/production/LISTING_V20.md) et [manquants à reprendre](docs/production/REPRISE_V20.md).
- [Sources et décisions visuelles](docs/production/REFERENCE_REVIEW_V20.md).
- [Audit](docs/production/GAPS_AUDIT_V20.json), [QA visuelle](docs/production/VISUAL_QA_V20.json), [validation](docs/production/VALIDATION_V20.json) et [construction de la bible](docs/production/BIBLE_BUILD_V20.json).

Les compteurs mesurent les fichiers et les références attribuées, sans certification canonique ni décompte de combattants jouables. L’historique des passes précédentes reste conservé ci-dessous.

## Historique — passe V19 — Cole, Dom, River et Tomb

**14 nouveaux PNG actifs** : **2 costumes** et **12 calques indépendants** pour River et Tomb. **2 révisions archivées**, **1 refus de génération**.

| Catégorie | Avec référence | Catalogue | Sans référence |
| --- | --- | --- | --- |
| Personnages | 57 | 61 | 4 |
| Costumes | 73 | 85 | 12 |
| Boss, créatures et machines | 30 | 34 | 4 |
| Stages — image principale | 34 | 34 | 0 |
| Projectiles | 6 | 9 | 3 |

**210 PNG actifs uniques**, **36 archives**, **223 entrées de catalogue** et **23 sans référence attribuée**. **0 conformité 1:1 certifiée ; 0 ensemble d’animations complet.**

Cole en tenue de la Kilo Squad dans Judgment et Dom en tenue de campagne dans Gears of War 2 complètent la galerie de costumes. River de Gears 5 Operation 5 et Tomb de Gears 5 Operation 6 disposent chacun de six calques indépendants, intégrés au sélecteur du prototype. Les images principales précédentes sont conservées.

**6 arènes sur 34** disposent des six calques candidats ; **28 arènes** restent à séparer. Le prototype propose **7 stages** et **47 images embarquées**, tout en conservant ses trois rencontres. Les costumes sont des références fixes ; aucun nouveau combattant jouable n’est ajouté.

Les contrôles Canvas portent sur 13 captures et 13 groupes de vérification ; les 17 tests du moteur et du prototype passent. Les 33 images embarquées en V18 et le moteur sont identiques. Cette QA ne valide pas l’ouverture réelle du HTML dans un navigateur ni le rendu CSS responsive. [Rapports applicatifs](docs/qa_v19/runtime_visual_review.json).

La fidélité 1:1 reste à valider. Les sources de Dom limitent le contrôle des détails du visage ; Cole a reçu une correction de cadrage ; les décors adaptent la perspective à une bande de combat. Kait Désert n’a pas de PNG après le refus de son unique appel V19. Deux sorties de Tomb non sauvegardées sont exclues des livrables et remplacées par de nouvelles sorties complètes vérifiées.

- [Prototype hors ligne](prototype/Gears_Combats_Prototype.html) et [reconstruction du monofichier](prototype/README.md).
- [Galerie complète](Galerie_Personnages.html).
- [Bible V19](livrables/Gears_of_War_Combats_Bible_v19.md).
- [Listing V19](docs/production/LISTING_V19.md) et [manquants](docs/production/REPRISE_V19.md).
- [Sources et décisions](docs/production/REFERENCE_REVIEW_V19.md).
- [Audit](docs/production/GAPS_AUDIT_V19.json), [revue visuelle](docs/production/VISUAL_QA_V19.json) et [validation](docs/production/VALIDATION_V19.json).

Les compteurs mesurent les fichiers et références attribuées, sans certification canonique ni décompte de combattants jouables.

## Historique — passe V18 — Mina, Sam, Nexus et Vasgar

**15 nouveaux PNG actifs** : 1 référence de personnage, 1 costume, 1 master de décor et **12 calques indépendants**. **9 versions archivées**, **1 refus de génération**.

| Catégorie | Avec référence | Catalogue | Sans référence |
| --- | --- | --- | --- |
| Personnages | 57 | 61 | 4 |
| Costumes | 71 | 85 | 14 |
| Boss, créatures et machines | 30 | 34 | 4 |
| Stages — master | 34 | 34 | 0 |
| Projectiles | 6 | 9 | 3 |

**196 PNG actifs uniques**, **34 archives**, **223 entrées de catalogue** et **25 sans référence attribuée**. **0 conformité 1:1 certifiée ; 0 ensemble d’animations complet.**

**Mina Jinn et Sam vétéran Gears of War 4** disposent de références en pied fondées sur leurs modèles de production. **Nexus et Vasgar Gears 5** gagnent chacun une composition de décor en couches ; Vasgar dispose aussi d’un nouveau master fondé sur une seule vue précise du hall.

**4 / 34 arènes** disposent d’un ensemble complet de 6 rôles candidats ; **30 arènes** restent à décomposer. Les **36 fichiers master inventoriés** et les **24 calques actifs** sont comptés séparément. Ephyra demeure une référence complémentaire hors des fiches de stages du catalogue ; le master historique de Vasgar est conservé à côté de la nouvelle sélection.

**Les détails 1:1 restent à valider.** Sam conserve volontairement sa pose vers la gauche pour préserver les asymétries anatomiques. Nexus retient son plan intermédiaire initial après rejet de deux corrections moins fidèles. Les corrections et les raccords de Vasgar restent tracés. DeeBee G5 n’a pas de PNG après son refus de sortie V18.

Ces fichiers complètent les références du catalogue et les décors du prototype ; aucun nouveau combattant jouable n’est ajouté.

Le rendu applicatif a été contrôlé dans Canvas natif : **11 groupes de vérification** et **13 captures**. Le paquet hors ligne vérifie **33 PNG embarqués identiques aux sources**. L’enveloppe HTML/CSS responsive et une véritable ouverture file:// dans le navigateur ne sont pas revalidées dans cette passe ; voir les [rapports d’exécution](docs/qa_v18/runtime_visual_review.json).

- [Prototype en paquet hors ligne](prototype/Gears_Combats_Prototype.html) et [fonctions disponibles / reconstruction du monofichier](prototype/README.md).
- [Galerie complète et couches des stages](Galerie_Personnages.html).
- [Bible V18](livrables/Gears_of_War_Combats_Bible_v18.md).
- [Listing des PNG V18](docs/production/LISTING_V18.md).
- [État des manquants](docs/production/REPRISE_V18.md).
- [Sources et décisions visuelles](docs/production/REFERENCE_REVIEW_V18.md).
- [Audit des fichiers](docs/production/GAPS_AUDIT_V18.json).
- [Revue visuelle](docs/production/VISUAL_QA_V18.json).
- [Validation technique](docs/production/VALIDATION_V18.json).
- [Manifeste de construction de la bible](docs/production/BIBLE_BUILD_V18.json).

Les compteurs mesurent les références attribuées et les fichiers présents. Ils ne mesurent pas le nombre de combattants jouables ni une conformité finale.

## Historique — passe V17 — personnages et décors en couches

**13 nouveaux PNG actifs** : 1 référence(s) de personnage, 0 costume(s) et **12 calques indépendants** pour Gridlock et Regency. **5 premières versions archivées après correction**, **3 refus de génération**.

| Catégorie | Avec référence | Catalogue | Sans référence |
| --- | --- | --- | --- |
| Personnages | 56 | 61 | 5 |
| Costumes | 70 | 85 | 15 |
| Boss, créatures et machines | 30 | 34 | 4 |
| Stages — master | 34 | 34 | 0 |
| Projectiles | 6 | 9 | 3 |

**181 PNG actifs uniques**, **25 archives**, **223 entrées de catalogue** et **27 sans référence attribuée**. **0 conformité 1:1 certifiée ; 0 ensemble d’animations complet.**

**Mags Carter E-Day** dispose d’un sprite en pied corrigé sur les vues de production. **Gridlock Gears 4 et Regency Gears 5** disposent chacun de six calques séparés, affichés dans le prototype avec choix du décor et mouvement réduit. Les nouvelles identités recensées restent distinctes des combattants jouables.

**Les détails 1:1 restent à valider** : références partielles, zones reconstruites, sources de concepts et refus de génération sont conservés dans les journaux. Lucas, Myrrah G5 et Dom Gears 2 n’ont pas de PNG après leurs refus V17.

- [Prototype en paquet hors ligne](prototype/Gears_Combats_Prototype.html) et [fonctions disponibles / reconstruction du monofichier](prototype/README.md).
- [Galerie complète et couches des stages](Galerie_Personnages.html).
- [Bible V17](livrables/Gears_of_War_Combats_Bible_v17.md).
- [Listing des PNG V17](docs/production/LISTING_V17.md).
- [État des manquants](docs/production/REPRISE_V17.md).
- [Audit des fichiers](docs/production/GAPS_AUDIT_V17.json).
- [Revue visuelle](docs/production/VISUAL_QA_V17.json).
- [Validation technique](docs/production/VALIDATION_V17.json).
- [Manifeste de construction de la bible](docs/production/BIBLE_BUILD_V17.json).

Les compteurs mesurent les références attribuées et les fichiers présents. Ils ne mesurent pas le nombre de combattants jouables ni une conformité finale.

## Historique — passe V16 — références fixes et raccordement des boss

**4 nouveaux PNG actifs**, **2 premières versions archivées après correction**, **8 refus de génération** et **16 entrées documentées sans génération faute de référence complète suffisante**. Les 28 manquants de départ ont tous un journal V16.

| Catégorie | Avec référence | Catalogue | Sans référence |
| --- | --- | --- | --- |
| Personnages | 55 | 57 | 2 |
| Costumes | 70 | 85 | 15 |
| Boss, créatures et machines | 30 | 34 | 4 |
| Stages | 34 | 34 | 0 |
| Projectiles | 6 | 9 | 3 |

**168 PNG actifs uniques + 20 archives**, **219 entrées de catalogue**, **24 sans référence attribuée**. **0 fidélité 1:1 certifiée ; 0 ensemble d’animations complet.**

**Nouveaux candidats : Benjamin Carmine Gears 2, Kantus Gears Tactics, Shock Grenade Gears 4, Tai E-Day d’après concept.** Les limites de chaque fichier restent affichées dans la galerie et les journaux : notamment les zones extrapolées de Benjamin et les tatouages de Tai encore à corriger.

**Prototype : Berserker et King Raven disposent désormais de leurs illustrations existantes**, avec option d’affichage, rendu de secours et indicateurs de faiblesse. Le HTML autonome embarque les cinq images nécessaires. Les comportements et collisions de combat sont conservés ; les images restent des poses fixes.

La **[Bible V16](livrables/Gears_of_War_Combats_Bible_v16.md)** rassemble neuf chapitres sources, les trois guides originaux, les 68 rubriques et les 40 cas d’acceptation conservés. Les extensions restent conçues ; leurs cas ne sont pas déclarés exécutés.

- [Prototype autonome](prototype/Gears_Combats_Prototype.html) et [fonctions réellement disponibles](prototype/README.md).
- [Galerie complète](Galerie_Personnages.html).
- [Images, dimensions, sources et réserves V16](docs/production/LISTING_V16.md).
- [Manquants et motifs précis](docs/production/REPRISE_V16.md).
- [Audit des 28 entrées](docs/production/GAPS_AUDIT_V16.json).
- [Revue visuelle indépendante](docs/production/VISUAL_QA_V16.json).
- [Validation technique](docs/production/VALIDATION_V16.json).
- [Manifeste de construction de la bible](docs/production/BIBLE_BUILD_V16.json).

Les compteurs mesurent les références attribuées, pas le nombre de combattants jouables ni la conformité finale.

## Historique — passe V15 — nouvelles tentatives et revue visuelle

**5 nouveaux PNG actifs**, **1 nouvelle image archivée après revue**, **13 refus renouvelés** et **1 alias Keegan sans génération**. Les **19 sujets précédemment refusés** ont chacun fait l’objet d’un nouvel appel explicitement demandé par l’utilisateur ; 19 appels au total dans cette passe.

**Prompts : 17/19 repris à l’identique.** Écart à la demande « même prompt » : les prompts Shock Grenade et Incendiary Grenade ont été complétés avec les formes/couleurs des nouvelles images du guide officiel Prima Gears 4. Le texte historique est conservé dans les journaux ; ces deux appels ne sont pas comptés comme des reprises strictement identiques. Les deux ont de nouveau été refusés.

| Catégorie | Avec référence | Catalogue | Sans référence |
| --- | --- | --- | --- |
| Personnages | 54 | 57 | 3 |
| Costumes | 68 | 85 | 17 |
| Boss, créatures et machines | 30 | 34 | 4 |
| Stages | 34 | 34 | 0 |
| Projectiles | 5 | 9 | 4 |

**164 PNG actifs uniques + 18 archives**, **219 entrées de catalogue**, **28 sans référence attribuée**. **0 fidélité 1:1 certifiée ; 0 ensemble d’animations complet.**

Les 34 manquants de départ sont tous tracés. Keegan intro partage la référence Onyx Guard finale par un alias documenté. Le PNG Theron au casque incorrect est archivé et reste exclu de la couverture active.

La **[Bible V15](livrables/Gears_of_War_Combats_Bible_v15.md)** rassemble huit chapitres sources, les trois guides originaux inchangés, les 68 rubriques et les 40 cas d’acceptation conservés. Les extensions restent intégrées à la conception ; leurs cas ne sont pas exécutés. Le prototype et les livrables historiques sont inchangés.

- [Images, résultats et réserves V15](docs/production/LISTING_V15.md).
- [Manquants et blocages précis](docs/production/REPRISE_V15.md).
- [Audit des 19 nouvelles tentatives](docs/production/RETRY_AUDIT_V15.json).
- [Validation technique V15](docs/production/VALIDATION_V15.json).
- [Revue indépendante V15](docs/production/REVIEW_V15.md).
- [Manifeste de construction V15](docs/production/BIBLE_BUILD_V15.json).

Les compteurs mesurent les références attribuées. La pose, le cadrage, le détourage et les détails canoniques restent soumis aux réserves de chaque journal.

## Historique — passe V14 — références finales et manquants tracés

La passe apporte **5 nouveaux PNG actifs**, **2 révisions Reyna archivées, avec la correction de coiffure sélectionnée comme référence**, **1 refus unique pour Mina Jinn** et **1 alias Lahni documenté sans génération**. Les **18 refus antérieurs** sont conservés sans relance.

| Catégorie | Avec référence | Catalogue | Sans référence |
| --- | --- | --- | --- |
| Personnages | 51 | 57 | 6 |
| Costumes | 65 | 85 | 20 |
| Boss, créatures et machines | 30 | 34 | 4 |
| Stages | 34 | 34 | 0 |
| Projectiles | 5 | 9 | 4 |

**159 PNG actifs uniques + 17 archives**, **219 entrées de catalogue**, **34 sans référence attribuée**. **0 fidélité 1:1 certifiée ; 0 ensemble d’animations complet.** Les nombres mesurent des références attribuées, pas des personnages jouables ni des éditions visuellement homologuées.

Nouveaux candidats : **Reyna humaine Outsider Gears 4, Canker Gears 4, Leech individuel Gears 5, Wretch E-Day et Ticker organique E-Day**. Chaque image conserve son opus précis, ses dimensions natives, son prompt, ses sources et ses réserves. Reyna humaine exige un gameplay distinct de Queen Reyna ; elle ne reçoit aucun pouvoir automatiquement.

Lahni intro partage le PNG Brash Brigade V13 après rapprochement documenté. Le candidat initial Reyna et son essai de nettoyage sont archivés ; la correction du côté de coiffure est sélectionnée, avec ses limites restantes. Mina Jinn est ajoutée au catalogue narratif, sans PNG après un refus unique. Les 35 anciens manquants sont tous revus ; deux entrées obtiennent une référence (Reyna et l’alias Lahni). Quatre des cinq nouvelles entrées sont illustrées.

La **[bible de conception V14](livrables/Gears_of_War_Combats_Bible_v14.md)** ajoute l’annexe sur les identités et créatures complémentaires : **sept chapitres**, les **trois guides originaux**, les **68 rubriques** et les **40 cas d’acceptation**, toujours non exécutés. Le prototype conserve ses 36 combattants de conception et ses systèmes existants.

- [Cinq PNG actifs, archive, refus et réserves](docs/production/LISTING_V14.md).
- [Audit des manquants et conditions exactes de reprise](docs/production/REPRISE_V14.md).
- [Sources et décisions V14](docs/references/production-v14-research.md).
- [Validation V14](docs/production/VALIDATION_V14.json).
- [Revue indépendante V14](docs/production/REVIEW_V14.md).
- [Manifeste de construction V14](docs/production/BIBLE_BUILD_V14.json).

Les images et journaux V1–V13, les guides originaux et les livrables historiques sont conservés. Les profils stricts, microdétails, marges, contours et fonctionnalités moteur ne deviennent pas validés du seul fait de la couverture du catalogue.

## Historique — passe V13 — tous les manquants examinés

**6 nouveaux PNG actifs**, **2 nouveaux refus**, **1 refus historique retrouvé** et **17 recherches sans génération**, dans **26 journaux V13**. Les **15 autres refus antérieurs** restent conservés sans relance. Les 41 manquants de départ ont tous un état traçable.

| Catégorie | Avec référence | Catalogue | Sans référence |
| --- | --- | --- | --- |
| Personnages | 51 | 56 | 5 |
| Costumes | 63 | 85 | 22 |
| Boss, créatures et machines | 27 | 31 | 4 |
| Stages | 34 | 34 | 0 |
| Projectiles | 4 | 8 | 4 |

**154 PNG actifs uniques**, plus **15 archives**. **0 fidélité 1:1 certifiée ; 0 ensemble d’animations complet.** Les comptes mesurent une référence attribuée, avec les réserves d’édition et de portée documentées.

Nouveaux candidats : Riftworm — extérieur Gears of War 2, Dizzy Wallin — standard Gears of War 3, Victor Hoffman — campagne Gears of War 3, JD Fenix — CGU au début de Gears 5, Lahni — campagne Hivebusters / Brash Brigade, Locust Drone — modèle multijoueur Gears of War: E-Day. Un sujet par image, octets et dimensions natifs, sans retouche raster.

Les alias possibles des tenues intro de Lahni et Keegan restent documentés sans PNG dupliqué ni couverture automatique. Le Theron 2006 reste gelé après rapprochement avec son refus V4. Les concepts sans modèle final complet et les vues ambiguës ne remplacent pas l’édition demandée.

La **[bible de conception V13](livrables/Gears_of_War_Combats_Bible_v13.md)** actualise le catalogue et conserve les six chapitres, les trois guides originaux, les 68 rubriques et les 40 cas d’acceptation issus de V12. Les extensions sont intégrées à la conception ; leurs cas d’acceptation restent non exécutés.

- [Nouveaux PNG, refus et réserves](docs/production/LISTING_V13.md).
- [Audit des 41 manquants et suites exactes](docs/production/REPRISE_V13.md).
- [Sources visuelles et décisions](docs/references/production-v13-research.md).
- [Validation V13](docs/production/VALIDATION_V13.json).
- [Revues indépendantes V13](docs/production/REVIEW_V13.md).
- [Manifeste de construction V13](docs/production/BIBLE_BUILD_V13.json).

Les 163 PNG de production antérieurs, les 5 captures QA du prototype et les 276 autres fichiers historiques contrôlés sont inchangés. Le moteur, les anciens journaux, rapports, guides et la bible V12 sont conservés. Le suffixe V13 empêche le rapport de consolidation du même jour d’écraser V12.

## Historique — passe V12 — bible, extensions et assets fixes

La **[bible de conception V12](livrables/Gears_of_War_Combats_Bible_v12.md)** rassemble les chapitres existants, le catalogue visuel courant, le guide général et les deux extensions adaptées à Gears. Cette passe ajoute aussi **12 PNG actifs natifs : 10 costumes et 2 références de boss**, un sujet par image et sans animation.

### Guide général et deux extensions intégrés

Les trois originaux v1.0, absents à l’identique du commit de départ V11, sont maintenant conservés sans modification avec leurs sources et empreintes :

- [Guide général pour la bible des jeux de combat](docs/guides/combat/Combat_Games_Guide_General_v1.0.txt).
- [Extension 01 — taunts, sélection, assistances/tag, supers, bonus et exploration](docs/guides/combat/Combat_Games_Extension_01_Tag_Taunts_Bonus_v1.0.txt).
- [Extension 02 — slots verrouillés, déblocages et contenus abonnés](docs/guides/combat/Combat_Games_Extension_02_Slots_Verrouilles_Deblocages_Abonnes_v1.0.txt).

Le [chapitre d’adaptation à Gears](docs/combat_extensions.md) couvre les équipes, jauges, clashes, entités persistantes, transitions, conditions d’accès et récompenses. Il distingue canon attesté, adaptation jouable, contenu original compatible, crossover et information à confirmer. Les personnages, costumes, armes et partenaires restent liés à leur époque ; une simulation libre ne devient pas un événement de campagne.

**68 rubriques sont tracées** dans la [matrice d’intégration](docs/production/GUIDE_REQUIREMENTS_V12.csv), et les **40 cas d’acceptation sources** sont repris dans l’[audit V12](docs/production/GUIDE_INTEGRATION_V12.md). Ces cas restent **non exécutés** : les extensions sont intégrées à la conception, sans nouveau système de tag, d’animation ou d’abonnement opérationnel dans le prototype.

### Références visuelles après V12

| Catégorie | Références disponibles | Manquants |
|---|---:|---:|
| Personnages | 51 / 56 | 5 |
| Costumes | 58 / 85 | 27 |
| Boss, créatures et machines | 26 / 31 | 5 |
| Stages | 34 / 34 | 0 |
| Projectiles | 4 / 8 | 4 |

**148 PNG actifs uniques**, plus **15 révisions archivées** hors total actif. Ces nombres mesurent la présence de références, y compris partielles ou d’une édition restant à confirmer. **0 fidélité 1:1 certifiée et 0 jeu d’animations complet.**

Les nouveaux costumes couvrent Marcus et Dom E-Day, JACK Tactics, Clayton Gears 5 Operation 3, Blood Red Queen Reyna, Collector’s Zealot, UIR Elite Swarm Drone, le Drone standard Gears 5, JD Outsider et Del Outsider. Le Kraken Gears 5 apporte une référence de tête/manteau ; le Flock apporte une formation collective de Leeches.

Les limites sont conservées par sujet : **JD/Del reposent principalement sur des concepts de préproduction**, comparés à une capture de campagne ; **Clayton correspond au modèle multijoueur Operation 3**, sans équivalence attestée avec le libellé interne « Vétéran ». Le Kraken est partiel et le Flock recomposé. Les poses, marges, contours, visages et microdétails restent à valider. Les corrections demandées pour Buzzkill, Dropshot et Brumak Lambent sont maintenues.

Les **21 journaux V12** comprennent 12 images, 4 refus uniques du générateur (Fahz Hivebuster, Kait Désert, Kantus Tactics, Baird 2006) et 5 recherches sans génération (Hydra de Skorge, Wakaatu, Riftworm, Theron Tactics, Drone E-Day). Aucun refus n’a été relancé.

- [Listing des 12 nouveaux PNG, refus et réserves](docs/production/LISTING_V12.md).
- [Manquants exacts et prochaines références nécessaires](docs/production/REPRISE_V12.md).
- [Sources visuelles et décisions V12](docs/references/production-v12-research.md).
- [Validation technique et documentaire V12](docs/production/VALIDATION_V12.json).
- [Manifeste de construction de la bible V12](docs/production/BIBLE_BUILD_V12.json).

La galerie et les manifestes sont consolidés sur les fichiers réels. Les 148 PNG antérieurs et les 270 journaux/rapports historiques sont préservés à l’identique. Le moteur de combat et les trois rencontres du prototype gardent leur périmètre. Les PDF, DOCX et classeurs V1 restent les livrables historiques ; la nouvelle bible V12 est fournie en Markdown.

## Historique — passe V11 — assets fixes

**26 nouveaux PNG**, un sujet par image, sans animations. Ils sont intégrés à la galerie et à l’inventaire avec leurs sources, prompts et réserves de fidélité.

- [Images livrées, refus et recherches en attente](docs/production/LISTING_V11.md)
- [Liste complète des manquants après V11](docs/production/REPRISE_V11.md)
- [Validation technique V11](docs/production/VALIDATION_V11.json)
- [Sources et prompts V11](docs/references/production-v11-research.md)

| Catégorie | Références disponibles | Manquants |
|---|---:|---:|
| Personnages | 51 / 56 | 5 |
| Costumes | 48 / 85 | 37 |
| Boss, créatures et machines | 24 / 31 | 7 |
| Stages | 34 / 34 | 0 |
| Projectiles | 4 / 8 | 4 |

Total actif : **136 PNG uniques**. Ephyra est un décor complémentaire ; les costumes rattachés à un PNG existant ne doublent pas le total.

Les images restent des candidats statiques visant une fidélité 1:1. Les références d’édition, corps partiels, reconstitutions, créations originales et défauts identifiés sont documentés dans les journaux. Les décors sont adaptés au combat latéral ; les deux arènes d’entraînement sont des créations du projet.

2 essais V11 ont été refusés et 3 sujets restent au stade de recherche de référence ; aucun n’est compté comme PNG. Buzzkill et Dropshot V9 conservent leur état **À corriger**.

### Validation technique V11

Les dimensions natives, empreintes SHA-256, canaux alpha et marges de silhouette sont contrôlés. Les tests d’inventaire, la cohérence de la galerie et les limites du contrôle navigateur sont consignés dans le [rapport V11](docs/production/VALIDATION_V11.json). Aucun changement au moteur de combat.

### Passes V9 et V10 conservées

Les 40 images des passes V9 et V10 et leurs résultats restent documentés : [listing V9](docs/production/LISTING_V9.md), [validation V9](docs/production/VALIDATION_V9.json), [listing V10](docs/production/LISTING_V10.md), [manquants à la clôture V10](docs/production/REPRISE_V10.md), [validation V10](docs/production/VALIDATION_V10.json).

## Consulter le projet

- [Galerie des personnages, costumes, boss, stages et projectiles](Galerie_Personnages.html)
- [Reprise V7 : images, réserves et manques exacts](docs/production/REPRISE_V7.md)
- [Listing V7 : nouvelles identités et costumes rattachés](docs/production/LISTING_V7.md)
- [Audit des 34 rattachements de costumes](docs/production/AUDIT_COSTUMES_V7.md)
- [Sources du catalogue V7](docs/references/production-v7-catalog.md)
- [Rapport de validation V7](docs/production/VALIDATION_V7.json)
- [Reprise V6 historique](docs/production/REPRISE_V6.md)
- [Listing V6 et éditions cibles](docs/production/LISTING_V6.md)
- [Rapport de validation V6](docs/production/VALIDATION_V6.json)
- [État consolidé et limites de production](docs/production/CONSOLIDATION_2026-11-27_V14.md)
- [Inventaire courant et couverture](production/coverage.json)
- [Prototype autonome](prototype/Gears_Combats_Prototype.html)
- [Bible illustrée v1 en PDF — historique](livrables/Gears_of_War_Combats_Bible_v1.pdf)
- [Bible v1 en Markdown — historique](livrables/Gears_of_War_Combats_Bible_v1.md)

Le fichier HTML du prototype embarque son code, ses styles et ses trois images utilisées. La galerie utilise les PNG du dossier `assets` : conserver son arborescence pour la consulter hors ligne.

## Historique — lot V7

Les comptes ci-dessous ont été vérifiés dans l’[inventaire consolidé](production/coverage.json) et le [manifeste des fichiers](production/asset_manifest.json). La consolidation ne signale aucune alerte.

| Élément | Clôture V7 — 20 novembre 2026 |
| --- | --- |
| Personnages documentés | **56** : 36 du roster initial et 20 extensions |
| Personnages avec une référence | **40 / 56** : 36 / 36 du roster initial et 4 / 20 extensions |
| Identités sans image | **16** |
| Costumes avec rattachement explicite | **36 / 85** : 34 images de personnages réutilisées et 2 PNG dédiés |
| Costumes sans rattachement explicite | **49** ; chaque édition reste à documenter ou produire |
| Boss / rencontres avec une référence | **6 / 31**, dont Shibboleth en monture seule, duo avec Karn incomplet |
| Stages avec un master associé | **4 / 34** : Hollow, Gridlock, Village, Dawn |
| Décor complémentaire | Ephyra, hors des 34 fiches de stages |
| PNG actifs uniques | **62** : 49 personnages / variantes / présentations, 2 costumes, 6 boss, 5 décors |
| Archives exclues du total actif | **12** PNG |
| Fidélités 1:1 certifiées | **0** |
| Jeux d’animations complets | **0** |

Les [manques détaillés de la reprise V7](docs/production/REPRISE_V7.md) distinguent les identités sans image des éditions encore à produire. Les 34 rattachements de costumes ne sont pas ajoutés au total des PNG. Une référence disponible reste un candidat statique, dont la qualité et l’édition se vérifient dans le journal.

Le [catalogue V7](data/production_catalog_v7.json) ajoute **Adam Fenix (Gears 3 multijoueur), Alex Brand (Judgment multijoueur) et Karn (Judgment)**. Ces trois fiches sont des cibles documentées, sans image créée dans cette passe pour ces identités. Karn est distinct de la monture de la rencontre existante `boss_shibboleth`.

Le [mapping audité](data/costume_asset_links_v7.json) rattache **34 PNG existants** à leur costume exact documenté, après contrôle de l’édition, du personnage, de la provenance et de l’empreinte SHA-256. Il conserve les fichiers, leur statut artistique et leur relation à la version de base du personnage. Il ne crée aucun PNG. L’[audit V7](docs/production/AUDIT_COSTUMES_V7.md) détaille les preuves et les correspondances écartées.

### Images de la passe V7

**Six nouveaux PNG** et leurs six journaux sont présents, avec dimensions, transparence le cas échéant, empreintes et réserves consignées. La passe apporte deux références de personnages, un costume, une monture de boss et deux masters de décor.

| Sujet | Édition de l’image | Asset | Portée du rattachement |
| --- | --- | --- | --- |
| Michael Barrick | Gears of War 3 — RAAM’s Shadow | [PNG en pied](assets/characters_v7/michael_barrick_gow3_raams_shadow_fullbody.png) | `michael_barrick`, `alternate_version` ; cible Gears 5 encore absente |
| Colonel Ezra Loomis | Gears of War: Judgment | [PNG en pied](assets/characters_v7/ezra_loomis_judgment_fullbody.png) | `ezra_loomis`, candidat de l’édition cible ; uniforme de parade, bras croisés |
| Thrashball Cole | Gears of War 3 | [PNG en pied](assets/costumes_v7/cole_thrashball_gow3_fullbody.png) | Costume `cole_skin_03` ; autre tenue que Cole en campagne |
| Shibboleth | Gears of War: Judgment | [Monture seule](assets/bosses_v7/shibboleth_judgment_mount_only_fullbody.png) | Référence partielle de `boss_shibboleth` ; Karn absent du duo |
| Village | Gears 5 — Operation 8 | [Master de décor](assets/stages_v7/village_gears5_master.png) | `stage_village_g5` ; cadrage adapté au combat 2D |
| Dawn | Gears 5 — Operation 8 Drop 2 | [Master de décor](assets/stages_v7/dawn_gears5_master.png) | `stage_dawn_g5` ; cadrage adapté au combat 2D |

**Alicia Valera et Michael Barrick conservent leurs cibles Gears 5 — Operation 8 Drop 2.** Leurs références RAAM’s Shadow sont disponibles en version Gears 3, avec la relation `alternate_version`. La présence d’une image du personnage ne couvre pas automatiquement son édition cible.

**Shibboleth reste une référence de monture seule.** Karn, son placement, son échelle et ses attaches sur la monture restent à produire et contrôler avant de considérer le duo complet. La rencontre, ses phases et ses animations ne sont pas implémentées par ce PNG.

Les journaux de [génération V7](data/generation_v7) consignent les sources réellement utilisées et les réserves. Cole demande notamment une orientation vers la droite, des marges supplémentaires et une vérification de la provenance du rendu complémentaire ; Loomis conserve une pose bras croisés. Village et Dawn sont des masters aplatis, avec composition adaptée et calques de parallaxe encore absents. Aucune de ces références ne constitue une certification 1:1.

## Historique — lot V6

L’état de clôture V6 est conservé dans la [reprise V6](docs/production/REPRISE_V6.md) et son [rapport de validation](docs/production/VALIDATION_V6.json). Les comptes suivants décrivent ce lot historique, avant les ajouts et rattachements V7.

| Élément | État au 20 novembre 2026 |
| --- | --- |
| Personnages documentés | **53** : 36 du roster initial et 17 extensions de production |
| Personnages distincts avec au moins une référence | **38 / 53** : 36 du roster initial et 2 extensions |
| Personnages sans référence | **15**, listés dans le rapport de reprise V6 |
| Costumes documentés | **85**, dont **1** avec rattachement visuel explicite : Mechanic Mac |
| Costumes sans rattachement visuel explicite | **84** ; ce chiffre ne signifie pas nécessairement 84 images absentes |
| Boss et rencontres documentés | **31**, dont **5** avec une référence |
| Stages documentés | **34**, dont **2** avec un master associé : Hollow et Gridlock |
| Décor complémentaire | **Ephyra**, conservé sans attribution arbitraire à une fiche d’arène |
| PNG actifs uniques | **56** : 47 de personnages/variantes/présentations, 1 costume, 5 boss, 3 décors |
| Anciens candidats et révisions conservés | **12**, hors total actif |
| Fidélités 1:1 certifiées | **0** |
| Jeux d’animations complets | **0** |

Les 17 extensions sont des cibles de production ; leur ajout ne modifie pas le roster du moteur. Les 31 fiches de boss incluent des simulations et des adaptations de rencontres. Une référence disponible désigne une image statique, avec l’édition et les limites consignées dans son journal.

### Cinq nouvelles images V6

| Sujet | Édition de l’image | Asset | Rattachement |
| --- | --- | --- | --- |
| Mechanic Mac | Gears 5 | [PNG en pied](assets/costumes_v6/mac_mechanic_gears5_fullbody.png) | Costume existant `mac_skin_02` |
| Boomer locuste | Gears Tactics | [PNG en pied](assets/characters_v6/boomer_tactics_fullbody.png) | Nouveau personnage `boomer_tactics` |
| Gridlock | Gears of War 4 | [Master de décor](assets/stages_v6/gridlock_gow4_master.png) | Stage `stage_gridlock_gow4` |
| Matriarch | Gears 5 | [PNG en pied](assets/bosses_v6/matriarch_gears5_fullbody.png) | Boss existant `boss_matriarch` |
| Alicia Valera | Gears of War 3 — RAAM’s Shadow | [PNG en pied](assets/characters_v6/alicia_valera_gow3_fullbody.png) | Référence historique du personnage `alicia_valera` |

**Alicia conserve Gears 5 — Operation 8 Drop 2 comme cible de catalogue.** Le nouveau PNG Gears 3 est rattaché comme `alternate_version` ; la cible Gears 5 reste à produire. Il n’ajoute ni un second personnage ni un costume arbitraire. Le Boomer est un candidat pour l’édition Tactics, avec le bas du corps et certaines parties de l’arme encore à contrôler sur des vues complètes.

**Dizzy Wallin — Gears of War 2 a été récupéré**, avec son [PNG](assets/characters_v6/dizzy_gow2_fullbody.png), son journal et sa provenance. Il ne fait pas partie des cinq nouvelles générations. Cette récupération complète la couverture du roster initial de 36 fiches.

Les journaux de `data/generation_v6` consignent les sources, les contrôles de transparence, les réserves visuelles et les vérifications restantes. Les personnages et la Matriarch sont des poses statiques ; Gridlock est un master aplati dont les calques de parallaxe restent à produire. Les marges, les visages, les asymétries, les armes et les éléments reconstruits nécessitent une validation avant atlas et animation.

### Lots précédents conservés

La reprise V5 a ajouté Dominic Santiago, RAAM et un Theron classique casqué. Ce dernier vise le premier jeu, tandis que ses références disponibles comprennent une figurine de 2008 et un portrait attribué à Gears 2 : l’édition exacte reste à valider. Le Kestrel auparavant hors du dossier d’assets a été récupéré ; les corrections retenues de Clayton et Ukkon et les autres candidats historiques sont conservés.

Le [listing V6](docs/production/LISTING_V6.md) apporte **44 ajouts nets de catalogue** et enrichit deux identités existantes, Mechanic Mac et Matriarch. Les détails des sources figurent dans le [registre V6](docs/references/production-v6.md).

Contribution historique fusionnée dans la **[PR #1](https://github.com/darknigthmare/gear-of-wars-combats/pull/1)**, sur la branche `codex/gears-combats-corpus-v6-20261120`.

## Prototype réellement jouable

Trois rencontres sont disponibles : **Marcus contre RAAM**, **Berserker** et **King Raven** en simulation. Le prototype comprend déplacement, deux coups de corps à corps, tir, garde, esquive, recharge active, spécial, IA, phases de boss, pause et résultats.

**Marcus et RAAM sont illustrés dans le duel ; Berserker et King Raven le sont dans leurs rencontres de boss.** L’option Illustrations s’applique aux quatre sujets, avec retour aux formes simplifiées si une image est absente ou désactivée. Ces dessins restent des poses fixes déplacées par le moteur, sans dessins d’attaque, de locomotion ni animation de rotor. Les autres personnages du catalogue ne deviennent pas jouables du seul fait que leur PNG est présent.

La campagne, le tournoi, les exécutions finales, le roster jouable complet, les animations dessinées, le multijoueur local et le réseau demeurent spécifiés dans la bible et non implémentés.

| Action | Clavier |
| --- | --- |
| Déplacement | Q/A, D, flèches |
| Coup léger / lourd | J / K |
| Tir / spécial | L / I |
| Garde | F ou flèche bas |
| Esquive | Espace avec une direction |
| Recharge puis confirmation | R, puis R |
| Pause | Échap |

Des commandes tactiles et la prise en charge de l’API manette standard existent. La manette physique n’a pas été testée.

## Conception conservée

La bible v1 comporte 78 pages et décrit 36 combattants, 75 costumes ou époques, 179 actions, 36 routes arcade, 24 propositions de combos pour le noyau, 12 chapitres de campagne, 24 rencontres Boss Battle avec 72 phases et 24 arènes avec 144 calques spécifiés. Les valeurs et les scénarios d’exhibition sont des adaptations originales pour le jeu 2D.

Les PDF, Word et deux classeurs dans `livrables` sont les versions historiques produites le 19 novembre. Ils n’ont pas été reconstruits pour cette passe ; leurs décomptes d’images peuvent donc être antérieurs à ceux des JSON et de la galerie courants. Les masters de décor ne remplacent pas les 144 calques séparés spécifiés par la bible initiale, ni les calques des nouvelles arènes V6.

## Organisation et reprise

- `data` : roster, règles, routes, rencontres, catalogues de production versionnés, mapping des costumes et journaux des générations.
- `production/asset_manifest.json` et `production/coverage.json` : inventaire courant et contrôle de couverture.
- `production/history` et les rapports datés du 19 novembre : archives de production.
- `assets` : images actives, sans références tierces téléchargées pour la recherche.
- `rejected_candidates` : anciennes révisions et candidats non sélectionnés, exclus de la couverture active.
- `prototype` : moteur, interface, HTML autonome et vérifications.
- `docs` et `livrables` : bible, provenance, rapports et livrables historiques.

```bash
python -m unittest discover -s tests -p 'test_inventory_v*.py' -v
python src/consolidate_inventory.py
python src/build_bible_markdown.py
python src/validate_data.py
node prototype/build.mjs
node prototype/tests.cjs
```

Le script de consolidation relit les fichiers, leurs journaux et tous les `data/production_catalog_v*.json` dans l’ordre numérique des versions pour actualiser le manifeste, la couverture et la galerie. Il fusionne les entrées par identifiant et rejette les collisions entre catégories. Après collecte des assets, il applique tous les `data/costume_asset_links_v*.json` dans leur ordre numérique : le personnage parent, l’empreinte SHA-256, le journal déjà associé à l’image et les preuves complémentaires doivent correspondre. Une image de présentation, un doublon de lien ou une provenance absente ne peut pas combler un costume. Il distingue les extensions de personnages, les identités de costumes, les variantes d’édition, les boss, les stages et les projectiles. Les anciens scripts de finalisation d’un lot ne doivent pas être utilisés pour remplacer l’inventaire courant. La reconstruction du classeur accepte `GEARS_OUTPUT_DIR`, `GEARS_OUTPUT_FILENAME` et `GEARS_QA_DIR` ; sa racine de données est relative au dépôt.

## Historique de validation — V7

Le [rapport de validation V7](docs/production/VALIDATION_V7.json) contrôle **74 PNG** : 62 actifs uniques et 12 archives. Il vérifie aussi les six journaux, les 34 rattachements de costumes, les références entre sujets et images, la syntaxe JavaScript et l’identité du catalogue embarqué dans la galerie avec les JSON consolidés. Aucune erreur technique n’est signalée.

Les **8 tests d’inventaire ont réussi** : 4 tests V6 et 4 tests V7. Ils couvrent notamment la réutilisation d’un PNG sans promotion de sa qualité ou de son édition de base, le rejet des empreintes et provenances incohérentes, l’exclusion des doublons et images de présentation, ainsi que l’ordre numérique des catalogues versionnés. Les totaux et les listes de manques des rapports V7 correspondent à la couverture finale ; les six PNG V7 ont un journal associé. Ces vérifications techniques ne certifient pas la fidélité artistique.

### Validation V6 conservée

Le [rapport de validation V6](docs/production/VALIDATION_V6.json) confirme **4 tests d’inventaire V6 réussis**, la validation des données et de la syntaxe JavaScript, ainsi que **68 PNG vérifiés** : 56 actifs et 12 archivés. Aucun échec technique n’est signalé. Le résultat antérieur des **15 tests du moteur réussis** est conservé ; ces tests n’ont pas été relancés pendant cet audit sans modification du moteur. Le rendu canvas des trois rencontres est produit ; le duel illustré Marcus/RAAM a été inspecté. Les fichiers nouveaux et récupérés disposent de contrôles de dimensions, alpha, empreinte et présence.

Lors de la reprise précédente, le lancement Chromium a échoué avant l’ouverture d’une page avec `socket() failed: Operation not permitted`. Aucun nouvel essai n’est revendiqué pour V7 ; le responsive HTML/CSS réel et les commandes sur manette physique restent non validés. Le test navigateur est conservé dans `prototype/qa-browser.mjs` pour un environnement compatible.

La fidélité 1:1 reste une validation artistique à réaliser personnage par personnage, par costume et par orientation. Les poses latérales, dessins d’animation, armes séparées, pivots, hitboxes, parties de boss et calques de décor constituent les travaux de production suivants.
