# Revue des références V21 — Jermad, Ritual et Clocktower

**14 décembre 2026.** La passe V21 ajoute une référence statique de Krav Jermad et deux ensembles de six calques pour Ritual et Clocktower. Elle reprend aussi la recherche des personnages et costumes encore incomplets. La base de comparaison est le commit `992ad14cfd9a581290c38acc3c842e64fd14d8fb` de V20.

Les treize images actives de cette passe restent des candidats à validation. Leurs journaux conservent `canonical_fidelity_validated: false`, `fidelity_1to1_certified: false` et `production_ready: false`. Jermad rejoint les références du catalogue ; cette image statique ne constitue pas un nouveau combattant animé dans le prototype. Les deux décors adaptent des masters frontaux existants, dont la géométrie différait déjà des captures originales.

## 1. Bilan vérifiable des appels et des sorties

| Sujet | Appels avec résultat confirmé | PNG retournés | PNG actifs | PNG archivés | Refus confirmé |
|---|---:|---:|---:|---:|---:|
| Krav Jermad | 2 | 2 | 1 | 1 | 0 |
| Ritual | 10 | 10 | 6 | 4 | 0 |
| Clocktower | 6 | 6 | 6 | 0 | 0 |
| Kait Désert | 1 | 0 | 0 | 0 | 1 |
| **Total confirmé** | **19** | **18** | **13** | **5** | **1** |

Ces nombres proviennent des `generation_steps` des [journaux V21](../../data/generation_v21), de la [revue des personnages](../references/characters_review_v21.json), de la [revue des costumes](../references/costumes_review_v21.json) et des revues [Ritual](../references/stage_ritual_g5_review_v21.json) et [Clocktower](../references/stage_clocktower_g5_review_v21.json). Les recherches sans appel imagegen n’ajoutent aucun essai à ce total. Les refus historiques ne sont pas recomptés comme des refus V21.

**Trois intentions de requête Ritual restent séparées de ce bilan.** Une cellule d’orchestration a perdu sa connexion avant qu’une réponse ou un identifiant de requête ne soit reçu. Le remplacement du runtime a aussi effacé ses valeurs temporaires. Les inspections des fichiers natifs n’ont identifié aucun PNG Ritual attribuable à ces trois intentions. Des reprises individuelles ont ensuite renvoyé les sorties confirmées déjà comptées dans le tableau. L’exécution initiale et le dispatch restent indéterminés : il ne s’agit ni de trois succès, ni de trois refus, ni de trois sorties retournées puis perdues. L’incident et les demandes exactes sont conservés dans [ritual_transport_incident.json](../qa_v21/ritual_transport_incident.json), en dehors des étapes de génération confirmées.

## 2. Méthode de référence et conservation

L’édition, la variante et le rôle de chaque source sont enregistrés avant génération. Les images réellement téléchargées et inspectées sont distinguées des pages textuelles, métadonnées, miniatures, pistes vidéo et références qui ne montrent pas tout le corps. Une page qui nomme un costume n’est pas assimilée à une vue en pied de ce costume. Une vue d’une autre édition ne remplace pas silencieusement les parties manquantes de la cible.

Les références de production sont prioritaires. Lorsqu’une source secondaire complète la documentation, sa portée reste déclarée : le corps entier de Jermad repose notamment sur un aperçu de port de modèle, et la seconde vue de Clocktower provient d’une base communautaire. Les versions archivées dans [production/reference_inputs/v21](../../production/reference_inputs/v21) conservent les octets téléchargés, leurs dimensions, leurs URL et leurs SHA-256. Les fichiers d’une passe antérieure réinspectés sont signalés comme tels.

Toutes les productions et corrections d’image ont utilisé le générateur intégré. Les PNG retournés, y compris les cinq versions remplacées, sont conservés sans détourage, recadrage, redimensionnement, recoloration ou recomposition par script. Les liens physiques évitent de recopier leurs octets lorsque les emplacements le permettent. Les rendus Canvas sont des supports de QA : ils appliquent l’alpha et les règles de composition du prototype, sans remplacer les fichiers natifs de production.

## 3. Krav Jermad — apparence de base Gears 5

### Sources et identité retenue

La cible est Jermad de base, associé à Operation 2, avec son tissu brun et ses éclairages orange-rouge. Les variantes Collector et Chrome Steel restent exclues. Trois entrées visuelles complémentaires soutiennent le candidat :

- Un [aperçu public de port de modèle par ThoracicHen3811](https://www.deviantart.com/thoracichen3811/art/Jermad-models-Gears-5-949264504), conservé en JPEG de **670 × 1192 px**, montre une pose en A, les mains ouvertes et les deux bottes. Il résout le manque de silhouette complète, mais ne certifie pas l’équivalence du maillage ou des matières avec le jeu.
- Une [capture de menu Gears 5 conservée par GearsOfWarDatabases](https://gearsofwardatabases.github.io/GoW5DB/characters/), de **633 × 972 px**, corrobore la tenue de base et sa palette. Son cadrage coupe les pieds ; elle n’est donc pas présentée comme une seconde preuve complète du bas du corps.
- La scène promotionnelle officielle d’[Operation 2](https://news.xbox.com/en-us/2019/12/11/gears-5-operation-2-free-for-all-available-today-for-all-players/), de **1024 × 576 px**, a été réinspectée. La petite figure confirme les grandes formes et l’identité, mais ses pieds sont partiellement masqués.

Un autre rendu carré de la page du port ne montre que le buste et présente un traitement de matière différent. Il est conservé comme piste examinée, sans servir à reconstruire les chaussures. La vignette YouTube consultée ne devient pas une séquence de frames vidéo : aucune frame native supplémentaire n’a été obtenue. La [revue détaillée](../references/characters_review_v21.json) identifie les fichiers employés et ceux écartés.

### Deux sorties natives, une référence active

Le premier PNG maintenait la pose en A, les mains et les deux bottes, mais la silhouette arrivait à seulement **24 px du bord inférieur**. Une correction native a repris l’extraction et les marges. La première sortie est [archivée](../../rejected_candidates/characters_v21/jermad_initial_background_padding.png) et le [PNG final](../../assets/characters_v21/jermad.png) est actif. Le [journal Jermad](../../data/generation_v21/jermad_record.json) contient les deux prompts exacts, leurs références et leurs SHA.

Le résultat final mesure **1024 × 1536 px**. Au seuil alpha ≥ 128, les marges gauche, haute, droite et basse sont respectivement **123, 184, 125 et 134 px**. Le casque, les doigts et les deux contours de semelle sont présents dans le cadre. Le monocle orange-rouge, l’épaule asymétrique éclairée, les plaques du ventre et des avant-bras, la ceinture lumineuse, les pans frontaux protégés et les bandelettes côtelées des jambes restent les repères visuels suivis.

Le canal alpha natif va de 0 à 254 ; environ **67,25 %** des pixels sont entièrement transparents. La présentation Canvas sur fonds clair, sombre et damier ne montre pas de grand halo opaque. Les couleurs RGB enregistrées dans des pixels transparents ne sont pas interprétées comme un fond visible. Des résidus de faible alpha subsistent : le détourage n’est pas déclaré parfait. Ces observations et la revue indépendante figurent dans la [revue des personnages](../references/characters_review_v21.json).

### Limites conservées

La revue indépendante accepte Jermad comme référence statique avec réserves. Le métal est plus brun que dans certaines sources, les reliefs sont réinterprétés et le point lumineux de l’œil est plus fort. La longueur des plis, de petites plaques et certaines attaches des tibias diffèrent. Le dos et le dessous des semelles restent inconnus ; la pose choisie ne les expose pas. La source complète demeure un port secondaire, sans vérification indépendante du maillage original. Aucune animation, rotation complète ou fidélité géométrique 1:1 n’est validée.

## 4. Prescott et Gary — preuves nouvelles encore partielles

| Cible exacte | Apport de V21 | Ce qui reste manquant | Décision |
|---|---|---|---|
| Armored Prescott, Gears 5 Operation 6 Drop 2 | Deux captures natives de menu, portrait et corps partiel, comparées au rendu de rigging et à l’annonce officielle déjà connus. La tenue, les manches roulées, la cuirasse, le tissu frontal et les plaques supérieures des jambes sont corroborés. | Bas complet des jambes et deux bottes hors cadre. Le portrait est un autre recadrage du même type de vue. | Recherche poursuivie ; aucun appel. [Journal](../../data/generation_v21/prescott_record.json). |
| Gary Carmine de base, Gears of War 4 | Cinq aperçus publics d’un port de modèle ont été inspectés : une image promotionnelle déjà connue, deux vues partielles du Gary normal et deux variantes Zombie exclues. Une vue oblique ajoute du détail au haut du dos. | Genoux, construction des bas de jambes et deux chaussures lisibles toujours absents. Les modifications du rig et des matériaux du port ne sont pas vérifiées. | Recherche poursuivie ; aucun appel. [Journal](../../data/generation_v21/gary_carmine_record.json). |

L’absence d’un dos complet ne suffit pas, à elle seule, à bloquer une pose frontale qui le garde caché. Ici, ce sont surtout les parties visibles indispensables du bas du corps qui restent non documentées. Le rendu de Gary déjà conservé en V18 a été reconnu comme identique par ses octets ; son téléchargement n’est pas compté comme un nouvel angle. [Sources, qualifications et résultats d’accès](../references/characters_review_v21.json).

## 5. Ritual — cour de Gears 5 en six calques

### Références réellement inspectées

La passe reprend le [master V10](../../assets/stages_v10/ritual_gears5_courtyard_master.png) inchangé, de **1672 × 941 px**, et la vue de cour du [portfolio de Boyd McKenzie](https://dakkon.artstation.com/projects/kD55Jn), lead level artist de Ritual. Le [JPEG primaire conservé](../../production/reference_inputs/v21/ritual_boyd_courtyard.jpg) mesure **1920 × 1013 px**, pour **612 083 octets**. Son SHA correspond à celui documenté dans le journal V10. Le footer du portfolio reste dans le fichier source et n’est pas reproduit dans les calques.

La source a été récupérée et inspectée comme image avant les appels. Cette étape résout le report V20, où la disponibilité de la page n’avait pas suffi à fournir la preuve visuelle native nécessaire. Le master reste l’autorité de cadrage ; le JPEG sert à l’identité de la cour, aux matériaux et à l’atmosphère. Leurs empreintes et leurs limites figurent dans la [revue Ritual](../references/stage_ritual_g5_review_v21.json).

### Répartition des objets

| Calque | Contenu retenu | Journal |
|---|---|---|
| `far` | Fond opaque de jungle lointaine et brume jaune-olive ; reconstitution des zones cachées. | [far](../../data/generation_v21/stage_ritual_g5_far_record.json) |
| `horizon` | Tours, terrasses et sanctuaire arrière droit, avec leurs flammes locales. | [horizon](../../data/generation_v21/stage_ritual_g5_horizon_record.json) |
| `architecture` | Grand arbre gauche, branches et arches de racines, petite torchère, monument ailé et piédestal, puis arbre du bord droit restauré. | [architecture](../../data/generation_v21/stage_ritual_g5_architecture_record.json) |
| `mid` | Petits piliers et formes votives, pointes, blocs bas, braises locales et petites fougères de pied. | [mid](../../data/generation_v21/stage_ritual_g5_mid_record.json) |
| `floor` | Dallage mousseux continu, prolongé vers l’arrière sous les bases du décor. | [floor](../../data/generation_v21/stage_ritual_g5_floor_record.json) |
| `foreground` | Deux touffes très basses aux coins ; piste centrale laissée libre. | [foreground](../../data/generation_v21/stage_ritual_g5_foreground_record.json) |

Le fond est opaque ; les cinq autres PNG possèdent un véritable canal alpha. Les dimensions natives vont de 1670 à 1672 px de large pour 941 px de haut. Ces petites variations de sortie sont conservées ; les fichiers ne sont pas retaillés par script.

### Corrections effectuées et composition retenue

Les six premières sorties confirmées ont été suivies de quatre corrections natives, avec archive de chaque version remplacée :

1. Le premier sol ne couvrait pas la ligne physique y = 545. Une édition a prolongé le même pavage vers l’arrière, sans déplacer la bande existante.
2. Le premier `mid` était sorti en **2172 × 724 px**, soit un cadrage 3:1 incompatible avec le master. Une nouvelle édition a rétabli le canevas 16:9 et les marges transparentes.
3. Le petit arbre encadrant le bord droit avait été omis. Une correction ciblée d’`architecture` l’a rétabli, tout en conservant le grand arbre, le monument et la torchère gauche.
4. La revue indépendante a encore trouvé les accessoires centraux trop hauts. Une seconde correction du `mid` a réduit leur hauteur en conservant leurs bases.

Les deux ordres de composition ont été comparés. Dessiner le sol après `horizon` masquait plusieurs flammes basses et le brasier droit. L’ordre retenu est donc **far → floor → horizon → architecture → mid → acteurs → foreground**. L’opacité du premier plan passe à **1** pour ce stage : les fougères des coins redeviennent visibles sans occuper la ligne des pieds. Aucun PNG supplémentaire n’a été nécessaire pour cet ajustement de rendu.

Le [composite statique retenu](../qa_v21/ritual_static_composite.png) a le SHA-256 `b30ebcbffacdc2d913a7de1d07d01cccdffe2a61a63a1c9083ceb18779a35c4c`. Le pavage atteint une couverture pleine largeur d’alpha ≥ 240 à partir de **y = 437** dans le rendu Canvas. La cible initiale y = 430 n’est donc pas entièrement atteinte. À **y = 545**, la couverture combinée, contrôlée sans le fond opaque ni le premier plan, a un alpha minimal de **252/255**, sans trou.

### Écarts hérités et écarts nouveaux

Le master V10 avait déjà transformé la vue élevée et oblique en scène frontale : la caméra, les distances, le sol jouable, les proportions du piédestal et les reliefs du monument ne sont pas une restitution géométrique 1:1. Les zones de forêt et de temple masquées dans le master sont reconstruites ; elles ne peuvent pas être comparées pixel à pixel à la source.

Après la dernière correction, le sommet du poteau à pointes se situe vers **y = 378,75**, contre une lecture visuelle du master vers **y = 390–400**. Il reste donc environ **11 à 21 px logiques trop haut** et ses pointes sont un peu plus épaisses. Les bases restent cohérentes, vers y = 561. Quelques petites fougères au pied des arches sont moins nombreuses et certaines dalles se répètent dans l’extension du sol. Ces réserves restent explicites dans la revue indépendante, qui accepte le composite comme candidat statique et ne recommande pas un nouvel appel pour cette passe.

## 6. Clocktower — Gears 5 en six calques

Clocktower reprend le [master V9](../../assets/stages_v9/clocktower_gears5_master.png), sans le modifier. Deux sources visuelles ont été examinées : la capture de fond du [portfolio de Mike Tam](https://mt145.artstation.com/projects/KrJDg4), de **1920 × 1080 px**, et une image de chargement Gears 5 de **1400 × 558 px** conservée dans la [base communautaire des cartes](https://gearsofwardatabases.github.io/GoW5DB/maps/). Le contexte de l’édition est documenté par l’annonce [Gears 5 Operation 5](https://news.xbox.com/en-us/2020/11/17/gears-5-operation-5/). [Sources et SHA](../references/stage_clocktower_g5_review_v21.json).

La première capture est une preuve de production, mais son plan blanc superposé masque une partie de l’architecture centrale. Aucune forme du portail n’est déduite des traits de ce plan. La seconde image montre une autre caméra et corrobore les parties hautes de la tour ; elle ne révèle pas toute la place frontale. La lune et les excroissances rouges visibles dans cette seconde vue ne sont pas ajoutées au cadrage du master.

Six appels ont produit les six PNG actifs, sans version rejetée supplémentaire : [far](../../data/generation_v21/stage_clocktower_g5_far_record.json), [horizon](../../data/generation_v21/stage_clocktower_g5_horizon_record.json), [architecture](../../data/generation_v21/stage_clocktower_g5_architecture_record.json), [mid](../../data/generation_v21/stage_clocktower_g5_mid_record.json), [floor](../../data/generation_v21/stage_clocktower_g5_floor_record.json) et [foreground](../../data/generation_v21/stage_clocktower_g5_foreground_record.json). Le composite maintient le ciel nocturne, la tour et ses cadrans chauds, les arches, les façades lointaines, les grilles, lanternes, statues et l’arbre droit, au-dessus d’un dallage humide.

L’ordre **far → floor → horizon → architecture → mid → acteurs → foreground** laisse la ville lointaine visible derrière les premiers plans ; l’ordre initial avec sol après horizon l’effaçait partiellement. Les faibles contours gris ou bleus du rendu brut ne forment pas de grand halo opaque dans le composite respectant l’alpha. Aux lignes contrôlées, le sol est continu dès **y = 440**, avec un alpha minimal de **251/255 à y = 545**. La cible y = 430 n’est pas couverte partout. [Mesures de composition](../references/stage_clocktower_g5_review_v21.json).

Les limites ne se réduisent pas à celles des sources. Le feuillage est plus jaune et éclairé, le ciel plus contrasté, et les gravures ainsi que les détails des statues sont réinterprétés. Le pavage ajouté et les surfaces autrefois cachées restent reconstruits pour le combat latéral. **Le dôme gauche demeure présent dans `horizon` et `architecture`** : la superposition au repos est cohérente, mais un fin dédoublement reste à surveiller sous parallaxe. Cette réserve est enregistrée, sans affirmer une séparation parfaite de tous les objets ni une fidélité canonique 1:1.

## 7. Costumes : recherches poursuivies et refus Kait

### Kait Désert — une reprise identique, aucun PNG

La planche de production en trois vues du [portfolio d’Aryan Hanbeck](https://mediumrare.artstation.com/projects/OyVRz8) a été réinspectée : lunettes rondes, foulard sable, bras nus, tatouage gauche et bottes sanglées correspondent à Kait Désert Gears 5. Les autres variantes de la page restent exclues. L’absence de profil strict de la tête demeure une limite de l’adaptation de pose.

Une seule reprise du prompt complet V16/V19, avec la même référence et les mêmes octets, a été effectuée. Le générateur a refusé la sortie avec `moderation_blocked`, étape `output`, catégorie `other`. Il n’a retourné aucun PNG. L’appel s’est arrêté à ce résultat : aucun second appel, aucune reformulation et aucun autre moteur n’ont suivi. Le [journal Kait V21](../../data/generation_v21/kait_skin_03_record.json) conserve le prompt, son SHA, l’erreur et l’identifiant de requête. Ce refus est le seul nouveau refus compté dans cette passe.

### Cibles encore sans référence complète qualifiante

La recherche dédiée a porté sur huit autres costumes. Grenadier 2006 conserve seulement son état antérieur, sans nouvelle recherche dédiée attribuée à V21. Aucun des neuf dossiers ci-dessous n’a fait l’objet d’un appel imagegen dans cette passe.

| Costume | Résultat et manque restant | Journal |
|---|---|---|
| Baird, Gears of War Xbox 360 2006 | La capture de juin 2006 reste une image de prépublication. L’aperçu du modèle recherché a reçu HTTP 403. Les 24 vignettes et cinq agrandissements WorthPlaying inspectés ne donnent pas de Baird final en pied vérifiable ; le reste de la galerie n’a pas été inspecté. | [Baird](../../data/generation_v21/baird_skin_02_record.json) |
| Theron, Gears Tactics | Le rendu officiel et la capture Windows Central montrent le haut du corps, sans les chevilles ni les bottes. Les trois images Adobe examinées représentent des décors. | [Theron Tactics](../../data/generation_v21/theron_skin_02_record.json) |
| Anthony Black Steel, Gears 5 | Deux cartes officielles Xbox confirment casque, armure et matière noire, mais se terminent aux cuisses. Les pieds ne sont pas résolus ; l’Anthony Armored standard de la base communautaire n’est pas un substitut. | [Anthony](../../data/generation_v21/anthony_black_steel_g5_record.json) |
| Fahz Hivebuster, Gears 5 | Les preuves du Fahz standard ou de sa prothèse ne documentent pas le pantalon, les équipements de hanche, les genouillères et la chaussure gauche de la variante Hivebuster. | [Fahz](../../data/generation_v21/fahz_hivebuster_g5_record.json) |
| Gabe, multijoueur Gears 5 | Aucun nouveau corps complet du modèle après TU12.0.1 n’a été observé. La source promotionnelle antérieure masque le ventre et coupe le bas du corps. | [Gabe](../../data/generation_v21/gabe_skin_02_record.json) |
| Anya, Gears of War 2 | Aucune nouvelle vue en pied qualifiante ; jambes et chaussures restent manquantes. Les tenues civiles Gears 3/Gears 5 et le concept art ne comblent pas ces parties. | [Anya](../../data/generation_v21/anya_skin_01_record.json) |
| RAAM, RAAM’s Shadow | La présentation GDC trouvée porte sur les effets de destruction. La seule page réellement rendue est noire, sans personnage ; son texte ne constitue pas une preuve du costume. | [RAAM](../../data/generation_v21/raam_skin_02_record.json) |
| Theron Guard, Gears of War 2006 | La piste GDC relative au Palace Guard Gears 2 reste une autre variante. Aucun nouveau visuel du Theron final 2006 n’a été qualifié. | [Theron 2006](../../data/generation_v21/theron_skin_01_record.json) |
| Grenadier, Gears of War 2006 | État précédent conservé. Aucune nouvelle image ni recherche dédiée V21 ; Grunt, Hunter PC et modèle Ultimate Edition ne sont pas substitués. | [Grenadier](../../data/generation_v21/grenadier_skin_02_record.json) |

La [revue des costumes](../references/costumes_review_v21.json) conserve les URL, les résultats d’accès, les fichiers inspectés et la portée exacte des recherches. Une page ouverte, un texte ou une métadonnée vidéo ne sont pas comptés comme une image visuellement examinée.

## 8. Intégration du prototype et portée de la QA

L’ajout de Ritual et Clocktower porte le prototype à **11 stages et 75 PNG référencés** : quatre figures existantes, onze masters et soixante calques. Les quatorze nouvelles dépendances du paquet sont les douze calques V21 et les deux masters déjà existants de Ritual et Clocktower. Jermad n’est pas ajouté aux figures jouables par cette passe. Les 61 chemins d’actifs précédents sont conservés dans le même ordre. Le [rapport de portée des changements](../qa_v21/runtime_change_scope_v21.json) distingue les deux nouveaux stages des définitions et du moteur antérieurs.

Pour Ritual et Clocktower, `backgroundLayerOrder` vaut `[0, 4, 1, 2, 3]`, soit far, floor, horizon, architecture et mid ; les acteurs précèdent le foreground. `foregroundOpacity` vaut 1. Les neuf scènes précédentes conservent leur ordre et leur opacité habituels. Le sol physique reste à y = 545, sans parallaxe verticale ni nouveau recalage vertical propre à ces deux stages. Le débordement fixe historique de 2 px du seul fond lointain est conservé ; il ne constitue pas une translation verticale de parallaxe.

Le paquet standard est le [HTML du prototype](../../prototype/Gears_Combats_Prototype.html) accompagné des fichiers PNG référencés. Les anciens scripts d’images embarquées ont été retirés après contrôle de leurs empreintes ; aucun PNG natif n’a été supprimé par cette opération. Le [rapport de transition du paquet](../qa_v21/legacy_bundle_cleanup_v21.json) en conserve la preuve. Une version standalone reste reconstructible avec [build.mjs](../../prototype/build.mjs) et son option `--standalone` ; la conservation d’un monofichier antérieur n’est pas affirmée.

La revue des références et les composites statiques ne remplacent pas la QA applicative. Les résultats finaux d’intégration sont consignés dans le [rapport visuel runtime V21](../qa_v21/runtime_visual_review.json). Aucun nombre de tests, de captures finales ou de succès de construction encore en cours n’est anticipé dans cette revue. Les vérifications Canvas ne prouvent pas à elles seules une ouverture réelle du HTML dans un navigateur, le comportement tactile, une manette physique ou la consommation mémoire réelle.

Les nouveaux fichiers rendent les manques traités visibles et vérifiables. Les références secondaires, les parties encore invisibles, les reconstructions de décor et les écarts résiduels restent attachés à chaque candidat ; ils ne sont pas convertis en certification de fidélité 1:1.
