# Revue des références V20 — Myrrah, DeeBee, Dawn et Village

**14 décembre 2026.** La passe complète deux costumes du catalogue et deux ensembles de six calques de décor. Les références sources et les PNG natifs sont conservés sans détourage, recomposition ou rééchantillonnage par script. Canvas sert au rendu, aux planches d’inspection et aux contrôles de composition ; ces rendus de QA ne remplacent pas les images de production.

## Myrrah — multijoueur Gears 5, Operation 3

Le candidat `myrrah_skin_02` reprend l’apparence de Myrrah dans Gears 5 Operation 3: Gridiron. Deux images du [trailer officiel hébergé par Gameswelt](https://www.gameswelt.ch/gears-5/video/operation-3-gridiron-trailer-301889), à 82 et 83 secondes, documentent le corps, les bottes et les deux pendants latéraux. Une image de [l’annonce officielle du développeur](https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2984138620239158127) complète les matières et coutures du buste. Les trois fichiers avaient été conservés et ont été réinspectés avant l’appel V20.

La coiffe à pointes latérales, la crête rouge, l’armure ouvragée, le cuir bordeaux fermé à coutures dorées, les genouillères rondes, les incrustations rouges et les longs pendants terminés par des anneaux ouverts restent les repères du candidat. Le corps entier, les mains et les deux semelles tiennent dans le cadre. Avec un seuil alpha ≥ 128, les marges haute et basse mesurent 91 et 121 px sur une hauteur de 1536 px, soit environ 5,9 % et 7,9 %. Elles restent sous la cible de 10 %.

Le visage est approximatif, notamment les joues, la mâchoire et l’expression. Les gravures, coutures et épaisseurs de plaques ne sont pas certifiées. L’arme masque une partie du ventre et des mains dans les sources : les surfaces exposées par la pose mains vides sont interprétées. Le dos et le dessous des bottes ne sont pas documentés. Le premier prompt V20 reprend exactement celui de V17 ; l’appel V20 a produit un PNG natif. [Journal et provenance](../../data/generation_v20/myrrah_skin_02_record.json).

## DeeBee — multijoueur Gears 5, Operation 1

Les trois images du [trailer officiel Operation 1](https://www.gameswelt.ch/gears-5/video/operation-1-characters-trailer-299458), à 22, 30 et 70 secondes, établissent la variante Shepherd standard. Les vues en pied montrent les jambes et les chaussures ; la vue de jeu à 30 secondes précise les matières du haut du corps. Les quatre grands capteurs en goutte, le petit capteur central, les pistons du cou, les deux mécanismes pectoraux circulaires, le tissu bleu-gris et les genoux articulés sont les repères suivis.

Le premier appel V20 a repris le prompt V18 et les mêmes références. La revue a ensuite identifié deux écarts localisés : de grands peignes lumineux ajoutés sur le dessus des épaules et des doigts métalliques nus. Un seul edit natif a supprimé ces grands éclairages et rétabli le gainage bleu-gris des mains et des doigts, tout en conservant les petites barres claviculaires et le matériel métallique des poignets. L’initial est archivé et le nouveau PNG est actif. [Journal des deux appels](../../data/generation_v20/deebee_skin_02_record.json).

La revue indépendante confirme les corrections et l’absence de dérive majeure de pose ou de cadrage. Les petits points lumineux visibles sur la main du plan 30 secondes ne sont cependant pas reproduits de façon lisible. Les paumes, le dos, les articulations internes, les coutures et les détails des jambes restent à contrôler. Les sources en pied montrent des lumières rouges ; les pieds bleus du candidat relèvent d’une harmonisation déclarée avec les indicateurs bleus du gameplay. Leur couleur n’est pas attestée par une vue en pied bleue.

Les marges haute et basse mesurent 94 et 111 px, environ 6,1 % et 7,2 %, avec le corps complet. L’edit conserve les limites haute et basse de la silhouette ; son contour varie légèrement et les détails des genoux et jambières ne sont pas identiques pixel par pixel à l’initial.

## Alpha et revue indépendante des costumes

Les deux PNG finaux, les six références et l’archive DeeBee ont été inspectés indépendamment. Deux planches Canvas les présentent sur fond clair, sombre et damier. Aucun grand halo opaque ni fond peint n’apparaît lorsque l’alpha est respecté. Des couleurs RGB de lueur restent stockées sous des pixels d’alpha nul ; elles ne constituent pas une surface opaque dans le rendu.

Des résidus faibles subsistent hors silhouette : au-delà de 4 px du masque alpha ≥ 128, leur alpha maximal est de 9/255 pour Myrrah et 5/255 pour DeeBee ; au-delà de 16 px, il est de 1/255 pour chacun. L’opacité maximale est de 254/255. Les deux fichiers sont acceptés comme références statiques avec réserves, sans validation canonique, d’animation ou de préparation finale à la production. [Revue indépendante et métriques](../qa_v20/costumes_independent_review.json).

## Dawn — Gears 5 Operation 8 Drop 2

Dawn utilise le master frontal V7 inchangé et la [capture officielle Operation 8 Drop 2](https://www.gearsofwar.com/en-us/news/operation-8-drop-2-reveal/), conservée comme nouveau JPG V20. La cible reste bien Gears 5. Les falaises claires, les grandes machines à cuivre oxydé, les cabanes en bois, les fanions jaunes, le puits, la citerne cyan et les chariots structurent l’ensemble.

Les six premiers PNG ont été suivis de trois corrections natives. L’architecture a récupéré la bannière haute et le support maçonné de gauche ; l’horizon a récupéré les échafaudages contre la falaise droite ; le plan intermédiaire a récupéré les deux rails courbes visibles en bas à droite du master et de la source officielle. Les trois premières versions sont conservées en archives. Aucun nouveau master n’a été généré.

Le composite final est cohérent avec le cadrage frontal : pas de grand raccord horizontal ni d’élément majeur flottant observé. La ligne physique y = 545 est couverte, avec un alpha minimal de 252/255 dans le contrôle de composition. Les petits murets, caisses et partitions autour du puits restent simplifiés, le sol est plus uniformément caillouteux et la bannière est légèrement plus longue que dans le master. Les volumes des falaises, les joints des échafaudages et les matériaux fins restent interprétés. [Revue Dawn](../references/stage_dawn_g5_review_v20.json).

## Village — Gears 5 Operation 8 Drop 2

Village utilise son master V7 inchangé et une seconde capture de la même [annonce officielle](https://www.gearsofwar.com/en-us/news/operation-8-drop-2-reveal/). Le toit en bois, les quatre grandes colonnes sculptées, les lianes, les lampes chaudes, le totem, les niches à bougies, les deux braseros et l’autel central sont répartis en six PNG indépendants.

Deux corrections ont suivi les six premières sorties : le totem et sa plateforme ont été réduits, puis les panneaux du toit, les traverses arrière et les lianes centrales omis ont été rétablis. Les deux premières versions remplacées sont archivées. Le plancher forme une bande continue ; la ligne y = 545 est couverte avec un alpha minimal de 252/255 dans le contrôle Canvas.

Le totem reste légèrement grand, le brasero gauche un peu décalé à gauche et la palissade fine derrière la base du totem moins visible ou absente. La sculpture, les éléments suspendus, la végétation et l’éclairage diffèrent du master. Le fond forestier auparavant masqué est reconstruit. [Revue Village](../references/stage_village_g5_review_v20.json).

Pour les deux stages, les captures officielles montrent des vues obliques. Les masters V7 les adaptent à une composition frontale et à une bande de combat plate. Ces choix de caméra et de profondeur sont distingués des omissions introduites par les calques. La [revue indépendante des stages](../qa_v20/stages_independent_review.json) conserve chaque version observée et son SHA ; elle accepte les composites comme candidats statiques, sans certification de la topologie originale à 1:1.

## Prototype et vérification applicative

Neuf décors sont sélectionnables : Ephyra, Gridlock, Regency, Nexus, Vasgar, River, Tomb, Village et Dawn. Les huit derniers possèdent chacun six calques candidats. Le paquet contient 61 PNG : 4 figures existantes, 9 masters et 48 calques. Les 47 PNG embarqués en V19 et le moteur sont identiques. Les 14 ajouts au paquet sont les 12 calques V20 et les deux masters V7 de Dawn et Village, pas les deux costumes de la galerie.

Les trois rencontres existantes restent Marcus contre RAAM, Berserker et King Raven dans une simulation. Le sélecteur conserve l’état du combat. Si un des six calques manque, le rendu se replie sur le master du même stage ; si ce master manque aussi, le décor de secours prend le relais. Les cas de manque de chacun des six rôles ont été contrôlés pour les deux nouveaux stages. Le sol physique reste à y = 545, sans parallaxe verticale. Les décalages de Village et Dawn sont nuls ; l’ancrage antérieur de Vasgar est conservé.

Les 17 tests passent. Les 15 groupes Canvas produisent 13 captures toutes inspectées : les trois rencontres sur chaque nouveau décor, les replis, les deux extrêmes de parallaxe et un canevas carré. L’ordre des couches, les sprites, les signaux de combat, le premier plan et le HUD ont été contrôlés. Le paquet de 17 scripts locaux et le monofichier reconstruit passent la vérification des octets. [Rapport runtime](../qa_v20/runtime_visual_review.json), [rendu](../qa_v20/render-report-v20.json) et [construction](../qa_v20/build-report-v20.json).

Cette QA repose sur Canvas natif et une VM JavaScript. Elle ne constitue pas une ouverture réelle du HTML dans un navigateur, ne mesure pas sa consommation mémoire réelle et ne valide pas le CSS responsive, le tactile réel ou la manette physique. Les objets des décors restent décoratifs ; certaines bases croisent visuellement la ligne physique en arrière-plan sans devenir une géométrie de collision originale.

## Recherches et refus de cette passe

Prescott Gears 5, Gary Gears of War 4 et Jermad Gears 5 restent insuffisamment documentés. Les pistes V20 n’ont apporté aucune nouvelle image qualifiée. Les références antérieures sont conservées. Pour Gary, une vidéo de l’édition exacte a été identifiée, mais le lecteur n’a fourni aucune trame exploitable ; les métadonnées ne sont pas une preuve visuelle du modèle complet. [Revue des personnages](../references/characters_review_v20.json).

Anya Contrôle Gears of War 2, Anthony Black Steel Gears 5 et Fahz Hivebuster Gears 5 ont également été recherchés sans appel de génération. La page Anya confirme un titre et une transcription, mais sa récupération native a reçu HTTP 403 et aucune image vidéo n’a été obtenue. La vidéo Anthony liée par son riggeur a chargé ses métadonnées, puis est restée sans image exploitable après un seul rechargement. Fahz reste confirmé comme costume nommé, sans nouvelle vue complète des jambes. Aucune autre édition n’a servi de substitut. [Revue des costumes](../references/costumes_review_v20.json).

Lucas Reyes a fait l’objet d’un seul appel V20, avec le prompt exact de V17 et la même référence de production en pied de [Vince Rizzi](https://vincerizzi.artstation.com/projects/o00XxB), réinspectée. Le générateur a refusé la sortie : `moderation_blocked`, étape `output`, catégorie `other`, requête `ed232367-0fb0-43a9-8bc1-8e053e12787b`. Aucun PNG, nouvelle variante ou reformulation n’a suivi ce refus. [Journal Lucas](../../data/generation_v20/lucas_reyes_record.json).

Kait Désert reste sur son refus V19 ; Scion et la grenade incendiaire restent sur leurs refus V16. Ils n’ont pas fait l’objet d’un appel V20. Cole, Dom, Mina et les autres productions antérieures ne sont pas comptés comme de nouveaux résultats de cette passe.

## Traçabilité

Les 21 journaux V20 contiennent 21 appels réels, dont un refus, et six sujets de recherche sans appel. Les 20 PNG retournés ont tous été conservés : 14 actifs et 6 archives. Deux nouveaux JPG officiels rejoignent les sources ; sept fichiers externes déjà présents sont réutilisés pour Myrrah, DeeBee et Lucas. Les masters et cibles d’edit sont identifiés séparément dans les demandes. [Manifeste des références](../../production/reference_inputs/v20/manifest.json), [listing](LISTING_V20.md) et [état de reprise](REPRISE_V20.md).
