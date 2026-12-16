# Revue des références V19 — Cole, Dom, River et Tomb

**14 décembre 2026.** La passe complète deux costumes du catalogue et deux décors, chacun réparti en six calques. Les PNG natifs sont conservés sans détourage, recomposition ou rééchantillonnage par script. Canvas intervient pour le rendu du prototype et les contrôles de composition.

## Cole — Kilo Squad, Gears of War Judgment

Le candidat `cole_skin_01` reprend l’apparence de Cole dans le jeu Judgment original : deux disques de poitrine, épaules partiellement découvertes, lumières bleues sur les bretelles, plaques de bras, pantalon clair et bottes blindées. La [capture du menu original publiée par Rick Nath](https://www.behance.net/gallery/12788173/Gears-of-War-Judgment) établit le modèle complet ; le [rendu promotionnel de 2013](https://betoarce.blogspot.com/2013/03/gears-of-war-judgement-kilo-squad.html) précise les masses de l’armure. Ce second hébergement est une source secondaire, identifiée comme telle.

Le premier PNG avait des marges trop courtes. La correction générée conserve la pose et le costume tout en ajoutant de l’espace autour de la silhouette. Avec un seuil alpha ≥ 128, les marges mesurent 174 px en haut et 132 px en bas, sur une hauteur de 1536 px. Les mains et les deux semelles sont visibles. Le visage, les doigts, les textures et les très petits détails restent approximatifs ; le dos n’est pas livré. [Journal et prompts exacts](../../data/generation_v19/cole_skin_01_record.json).

## Dom — campagne Gears of War 2

Le candidat `dom_skin_03` utilise l’[aperçu du modèle extrait de la version Xbox 360](https://models.spriters-resource.com/xbox_360/gearsofwar2/asset/296746/), corroboré par deux captures réelles du jeu. L’aperçu montre les silhouettes avant et arrière, mais chaque personnage y mesure environ 275 px de haut. Cette définition limite fortement la vérification des coutures, rivets, textures, doigts et détails du visage à la résolution finale.

Le sprite conserve la cuirasse compacte, le voyant rond bleu de l’épaule gauche, les manches courtes, les grands gantelets, les panneaux de hanche, le pantalon gris-beige, les genouillères et les bottes brun ocre. Les deux mains et les deux semelles sont entières. Ses marges de 105 px et 107 px restent sous la cible de 10 %, sans découpe du corps. [Journal, captures et prompt](../../data/generation_v19/dom_skin_03_record.json).

La revue indépendante des deux sprites utilise leurs sources et des compositions sur fond clair, sombre et damier. Le grand halo visible dans certains aperçus RGB correspond à des couleurs stockées sous un alpha de 0 ; il disparaît dans le rendu respectant l’alpha. Des résidus réels très faibles persistent : à plus de 4 px de la silhouette, leur alpha maximal atteint 2/255 pour Cole et 4/255 pour Dom ; à plus de 16 px, il atteint 1/255. Ces candidats ne sont pas déclarés parfaitement détourés ni fidèles à 1:1. [Contrôle indépendant](../qa_v19/costumes_independent_review.json).

## River — Gears 5 Operation 5

River conserve son master V9 et la seule vue `river-08` de Julius Peters. Les quatre ouvertures, les murs bordeaux et leurs moulures vertes, le toit en bois rompu, les fanions rouges, les bâtiments extérieurs bleu-gris et la patte pétrifiée restent les repères de la composition. Les enseignes de la capture source ne sont pas entièrement reproduites ; le cadrage et la perspective ont été adaptés au combat latéral.

Six PNG indépendants fournissent l’atmosphère, les extérieurs, l’architecture, les barricades et autres éléments du décor, le plancher et un premier plan discret. Le sol, demandé à y = 420, devient entièrement opaque au seuil alpha ≥ 240 vers y = 455 ; les couches placées derrière le complètent. Les lignes contrôlées de y = 420 à y = 674 sont couvertes sur toute la largeur au seuil alpha ≥ 128. Les groupes d’objets reposent vers y = 489 et y = 493, derrière le sol physique fixé à y = 545. [Revue River et source exacte](../references/stage_stage_river_g5_review_v19.json).

## Tomb — Gears 5 Operation 6

Tomb conserve le master V10 fondé sur la [vue spectateur 007 publiée par Adam Bodden](https://abodden.artstation.com/projects/q9VOrP). Le grand toit de cuivre oxydé, la bâche bleue, l’arcade éclairée de cyan, le portail, les anges sculptés, les deux lions, l’unique monument en roue et l’unique arche proche couverte de lierre restent reconnaissables.

La première couche de sol se limitait à la bande basse. Une correction générée la prolonge derrière les monuments. Le sol final commence vers y = 432 dans le canevas logique, au lieu de la cible y = 420. Toutes les lignes mesurées de y = 440 à y = 674 sont couvertes au seuil alpha ≥ 240, notamment le sol physique à y = 545. Le premier plan se limite aux coins inférieurs. Aucun décalage vertical fixe n’est ajouté à Tomb. [Revue Tomb](../references/stage_tomb_g5_review_v19.json) et [contrôle indépendant](../qa_v19/tomb_independent_review.json).

La capture originale montre une cour oblique avec des escaliers et de la profondeur. Le stage est une adaptation frontale avec une bande de combat plate. Les nuages, le jardin derrière les grilles, les branches, les détails sculptés et les couleurs ne constituent pas une restitution géométrique ou pixel par pixel certifiée.

## Prototype et périmètre réellement intégré

Sept décors sont sélectionnables : Ephyra, Gridlock, Regency, Nexus, Vasgar, River et Tomb. Les six derniers disposent chacun des six calques candidats. Les couches sont chargées ensemble ; si l’une manque, le rendu utilise l’image principale du même stage. Si celle-ci manque aussi, le décor de secours prend le relais. La réduction des mouvements fige les décalages décoratifs ; l’ancrage physique du combat reste à y = 545.

Les trois rencontres existantes sont conservées : Marcus contre RAAM, Berserker et King Raven dans une simulation. Cole et Dom complètent la galerie et la couverture de production ; ils ne sont pas de nouveaux combattants jouables. Le moteur de combat et les 33 images embarquées en V18 restent identiques. Le paquet contient maintenant 47 images : 4 figures, 7 masters et 36 calques.

Treize captures Canvas couvrent les trois rencontres sur River et Tomb, les décors de secours, les deux extrêmes de parallaxe et un canevas carré. Les 17 tests du moteur et du prototype passent. Cette QA ne constitue pas une ouverture réelle du HTML dans un navigateur et ne valide pas l’ensemble du rendu CSS responsive ni la manette. [Rapports applicatifs](../qa_v19/runtime_visual_review.json).

## Personnages encore sous-documentés

La recherche sur Prescott, Gary et Jermad a ajouté neuf images examinées, dont quatre images exportées sans recadrage depuis deux vidéos natives. Gary dans Gears of War 4 possède désormais une vue d’une botte et du dos du gilet ; l’autre jambe est masquée et les détails restent insuffisants. Jermad dans Gears 5 gagne des vues du casque, de la cuirasse et des jambes, mais la rambarde masque encore le bas des chaussures. La vidéo de présentation de Prescott est identifiée, mais sa lecture n’a pas fourni d’image exploitable. Aucune image générée de ces personnages n’est déclarée dans cette passe. [Revue des personnages](../references/characters_review_v19.json).

La recherche sur les costumes de Baird de 2006, Theron de 2006, Theron de Gears Tactics, Gabe de Gears 5 et Anya de Gears of War 2 n’a pas permis de documenter les parties manquantes avec une nouvelle source visuelle complète. Les autres éditions et les sources non inspectées restent exclues. [Revue des costumes](../references/costumes_review_v19.json).

Kait Désert a fait l’objet d’un seul nouvel appel en V19, avec le prompt exact de V16 et la même planche de production réinspectée. Le générateur a refusé la sortie ; aucun PNG n’a été attribué et aucune relance n’a suivi ce refus. [Journal Kait](../../data/generation_v19/kait_skin_03_record.json).

## Traçabilité et sauvegarde

Les 19 appels réels ont donné 18 retours d’image et 1 refus. Deux sorties de Tomb n’avaient pas de fichier natif exploitable après saturation du disque ; elles sont explicitement exclues des 16 PNG conservés. Les deux mêmes demandes ont ensuite été reprises après libération d’espace. Le calque MID de River a été récupéré depuis les octets retournés par son appel initial. Les incidents et les empreintes sont consignés dans les journaux.

14 nouvelles images de référence sont conservées, auxquelles s’ajoutent 3 références de Dom réutilisées depuis V17. Les fichiers sources restent distincts des PNG générés. Les inventaires comptent les références attribuées, pas le nombre de combattants jouables ni une validation canonique. [Manifeste des références](../../production/reference_inputs/v19/manifest.json), [listing](LISTING_V19.md) et [état exact de reprise](REPRISE_V19.md).
