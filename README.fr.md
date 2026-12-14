<p align="center"><img src="https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/hermod.jpeg" alt="Hermod logo" width="96" height="96"></p>

# dsh-hermod

[English](README.md) · [中文](README.zh.md) · [Français](README.fr.md) · [Docs portal](https://hermod-engine.github.io/.github/)

> Préversion : Hermod 0.1.0 est publié sur npm (`dsh-hermod@0.1.0` et sept paquets de plugins) ; la bêta peut toujours s'installer à partir d'archives locales.

Point d'entrée du Bundle produit Hermod. Il ne contient aucune logique métier ; il détient un unique `cordis.patch.yml` qui combine Heimdall, Thor, Magni, Brokkr, Mimir, Kvasir et Canvas en un Bundle DSH installable.

## Architecture

[![Schéma d'assemblage du Bundle](https://raw.githubusercontent.com/Hermod-Engine/dsh-hermod/main/docs/diagrams/bundle-assembly.fr.svg)](https://raw.githubusercontent.com/Hermod-Engine/dsh-hermod/main/docs/diagrams/bundle-assembly.fr.svg)

*Les archives locales sont fusionnées dans un profil DSH et montées comme sept plugins Cordis ; les contrôles de démarrage vérifient la chaîne d'outils avant lancement.*

## Interface (M26)

[![Espace de travail Hermod M26](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/workspace.png)](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/workspace.png)

*Espace de travail actuel « instrument de précision » : en-tête de marque, lentille numérotée en six étapes, graphe d'ingénierie, navigateur et Inspector.*

[Sélection et candidats](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/selection.png) · [Aperçu de plan](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/drawing.png) · [Thème sombre](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/dark.png) · [Mise en page téléphone 390 px](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/ui/mobile.png)

## Visite de l'interface (M26)

[![Visite de l'interface Hermod M26](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/hermod-flow.gif)](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/hermod-flow.gif)

*Une visite capturée en six étapes de l'interface actuelle : espace de travail et actions suivantes, contraintes et candidats de sélection, spécification de design, aperçu de plan, recherche ⌘K et thème sombre. Elle montre l'interaction, pas une exécution de portes.*

L'ancien enregistrement des six portes reste disponible comme [enregistrement M25](https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/hermod-flow-m25.gif).

## Positionnement produit

Copilot de conception produit mécanique/électronique de bout en bout basé sur DeepSeek Harness, dont la boucle est :

`proposition → sélection de composants → conception électronique → conception mécanique → validation inter-domaines → reflux de débogage`

Chaque étape est gardée par les portes de validation déterministes de Heimdall ; une conclusion en langage naturel du LLM ne constitue pas une preuve de passage.

## État actuel

| Étape | Contenu | État |
|---|---|---|
| M1 | Squelette du plugin Heimdall, `hermod_advance_stage`, machine à états du canevas CCS | ✅ Terminé |
| M2 | Exécuteur électronique Thor, JSON → sous-processus Python → preuves structurées | ✅ Terminé |
| M3 | Sélection → Thor → sonde STEP → interférences Magni → traces Kvasir, réponses/aperçu des décisions CCS | ✅ Terminé |
| M4-A | Récupération en lecture seule par Mimir + recommandations S/A branchées dans Heimdall | ✅ Terminé |
| M4-B1 | Promotion déterministe B → P + revue manuelle P → A/Rejeté ; P n'est jamais recommandé | ✅ Terminé |
| M5-A | Récupération structurée des traces de niveau B (stage/field/code/executor/tool) + classement de la force des preuves | ✅ Terminé |
| M5-B | Persistance atomique inter-sessions et restauration du canevas Heimdall | ✅ Terminé |
| M4-B2 | Intégration de la vraie chaîne d'outils KiCad/CadQuery : export STEP + géométrie/interférences BRep | ✅ Terminé |
| M6 | Rapports JSON ERC/DRC de Thor + contraintes molles FEA statique linéaire / résistance thermique de Magni | ✅ Terminé |
| M7 | Porte de validation des preuves inter-domaines : Heimdall appelle réellement `hermodElectrical` / `hermodMechanical` | ✅ Terminé |
| M8 | Export réel BOM / netlist de Thor + empaquetage et CI des six dépôts | ✅ Terminé |
| M9-P0 | Canevas de conception dédié : panneau principal, formulaire d'exigences, glisser-déposer des modules, CCS, champ de révision | ✅ Terminé |
| M9-P1 | Canevas relié à Heimdall : RPC authentifié, décisions/points de risque réels, persistance du glisser-déposer, outil de révision, charge utile de recommandation et aperçu d'impact | ✅ Terminé |
| M9-P2 | Bouton d'exécution de la porte, canevas électronique/mécanique et cartes de preuve Thor/Magni (`canvas.gate` + `gateReports`) | ✅ Terminé |
| M9-P3 | Liaison des preuves : cartes de preuve ↔ mise en évidence du graphe de modules/logements de sélection, noms de contrôles alignés sur `moduleImpactRules` | ✅ Terminé |
| M9-P4 | Rendu géométrique réel : `canvas.mesh` + `magni_export_mesh` de Magni, vue STEP WebGL/rastérisation logicielle | ✅ Terminé |
| M9-P5 | Maillage d'assemblage et localisation des preuves : coloration multi-pièces, cadres rouges `interferenceRegions`, points rouges des positions DRC | ✅ Terminé |
| M9-P6 | Liaison preuve → géométrie : la carte de preuve « localiser la géométrie » focalise la zone d'interférence/le point DRC et le surligne en jaune, liste d'annotations géométriques (volume d'interférence, codes d'erreur DRC), effacement de la localisation | ✅ Terminé |
| M9-P7 | Localisation bidirectionnelle preuves ↔ géométrie : clic dans la scène sur un cadre d'interférence/un marqueur DRC pour retrouver la carte de preuve, bannière « source de l'annotation », bascule de vues assemblage 3D / vue de dessus PCB | ✅ Terminé |
| M10-A | Vue schématique : Thor `thor_export_schematic` (SVG + analyse de netlist kicadsexpr), Heimdall `canvas.schematic`, mise en évidence et zoom de la netlist dans le canevas | ✅ Terminé |
| M10-B | Tests client : `@deepseek-ai/dsh-client-test-runtime` officiel + jsdom pour monter le vrai composant canevas avec de faux RPC | ✅ Terminé |
| M10-C | Régression des traces de clarification : triplets déterministes Kvasir `decision-resolved`/point de risque/porte, Mimir génère la cible `CANVAS_DECISION_RESOLVED` à partir de `refs.field` | ✅ Terminé |
| M11-A | Mise en évidence au niveau du fil : Thor analyse la connectivité de `.kicad_sch` et renvoie `wires`/`pins`, le canevas surligne les fils SVG par coordonnées | ✅ Terminé |
| M11-B | Localisation des violations : les violations ERC/DRC extraient `refs`/`nets` ; la carte de preuve « localiser le schéma » zoome automatiquement et surligne les composants/netlists ; correction de la lecture ERC depuis `sheets[].violations` | ✅ Terminé |
| M12-A | Mappage des pastilles DRC : Thor analyse les UUID d'empreintes/pastilles de `.kicad_pcb` et mappe les items de violation vers `ref`/`pin`/`net` (repli position + net), renvoie `pcbMapping` | ✅ Terminé |
| M12-B | Localisation au niveau broche : le canevas aligne `pins[]` avec l'UUID d'item ERC et `ref+pin` de la DRC, et marque les broches précises sur le schéma | ✅ Terminé |
| M13-P0 | Squelette d'arbre de conception : `CanvasSnapshot.tree` (cartes fonctionnelles arborescentes + arêtes de dépendance), modèle déterministe de 17 cartes et validation structurelle, vue arborescente en lecture seule dans le canevas | ✅ Terminé |
| M13-P1 | Édition de l'arbre de conception : glisser pour changer le parent, connexion/déconnexion de ports, acceptation/rejet de cartes et raisons de blocage de la disponibilité | ✅ Terminé |
| M14-A | Registre des types de sélection et vivier de candidats : types multi-niveaux, contrat sélection principale/alternatives par carte, candidats Mimir prioritaires LCSC + fusion de la BOM du contrat | ✅ Terminé |
| M14-B | Interaction de sélection dans le canevas : changement de type, recherche de candidats, liaison de la sélection principale et gestion des alternatives | ✅ Terminé |
| M14-C | Agrégation BOM et porte de complétude d'approvisionnement : agrégation quantité/devis/risque, contrôles de sélection manquante et stock/MOQ/délai | ✅ Terminé |
| M15-A | Débogage sur cible réelle et reflux silencieux : localisation du symptôme vers les cartes fonctionnelles, confirmation des suggestions fondée sur des preuves, traces de niveau B `debug-confirmed` et cible de récupération `CANVAS_DEBUG_CONFIRMED` | ✅ Terminé |
| M15-B | Fenêtre de propositions d'amélioration : des propositions déterministes sont générées après la réussite du débogage ; les éléments choisis deviennent des nœuds de décision CCS `upgrade.<cardId>` et entrent dans la proposition suivante | ✅ Terminé |
| M16-A | Espace de travail des plans d'ingénierie : projection en lecture seule `canvas.workspace` à quatre niveaux de Heimdall (produit→domaine→carte→artefact), graphe hiérarchique unique, filtres d'étape, plan d'ingénierie et Inspector dans le canevas | ✅ Terminé |
| M16-B | Workflow de génération de plans : Thor `thor_export_pcb` + Magni `magni_export_drawing`, Heimdall `drawings.generate/preview` écrit dans `contract.drawings`, onglet des plans et file de tâches séquentielle dans le canevas | ✅ Terminé |
| M16-C | Espace de travail unifié : suppression des panneaux classiques et du changement de vue ; exigences/contrat/porte/révision déplacés dans l'Inspector du graphe ; glisser de carte pour changer le parent et connexions de ports | ✅ Terminé |
| M16-D | Interactions cockpit : titres `canvas.list`, changement/création de canevas, recherche `⌘K`, chronologie, vignette, mise en page pour écran étroit, rechargement en cas de conflit et correction de la mise en page des cartes imbriquées | ✅ Terminé |
| M17-A | Exécution des décisions d'amélioration : les nœuds `upgrade.<cardId>` portent les métadonnées `upgrade` ; apply écrit `upgrades/acceptance` dans la carte, defer écrit `deferredUpgrades` et génère un point de risque Warning | ✅ Terminé |
| M17-B | Contraintes dures de sélection : filtrage de l'éligibilité des candidats (attributs/ports requis + `selectionConstraints`), verrouillage de la sélection principale, validation des alternatives selon les mêmes règles, avertissement BOM en cas de violation de contrainte | ✅ Terminé |
| M17-C | Artefact micrologiciel : nœud `firmware` dans l'espace de travail, contrôles de manifeste `firmware.check` (manifest/entry/sources/sécurité des chemins) et action suivante Critical en cas d'échec | ✅ Terminé |
| M17-D | Éléments de démarrage à froid : précontrôle `doctor`, installateur de profil `install-beta`, projet d'exemple Hello Hermod, paquet de diagnostic, métriques locales, sauvegarde `.bak` du canevas, vivier de candidats couvrant 20 types de sélection et 11 entrées de connaissances S/A initiales | ✅ Terminé |
| M17-E | Portail d'organisation : page d'accueil `.github/profile`, portail statique, guide d'installation locale, liste de vérification de démarrage à froid, page d'état et modèle de retour bêta | ✅ Terminé |
| M18-A | Boucle d'approvisionnement : CSV déterministe `bom.export` (avec alternatives et raisons de contrainte), colonne alternatives de la BOM, promotion `selection.alternate.promote` (revalidation des contraintes dures ; la sélection principale d'origine redevient une alternative) | ✅ Terminé |
| M19-A | Porte de validation de cohérence inter-domaines : contrôles direction/type/tension/protocole des connexions de l'arbre de conception, contrôle de capacité du budget de puissance du contrat, outil en lecture seule `hermod_check_cross_domain` ; les conflits génèrent des nœuds de décision CCS et des points de risque Critical | ✅ Terminé |
| M19-A2 | Cohérence des broches du micrologiciel : `hermod.firmware.json` accepte `mcuRef`/`pins[]` optionnels ; `firmware.check` compare les nets via les broches du schéma Thor et renvoie `pinCheck` et des erreurs structurées | ✅ Terminé |
| M19-B1 | Devis fournisseurs simulés : simulateur déterministe `quoteComponent` de Mimir (normal/rupture/hausse de prix/délai long/sans offre), `quotes.refresh` de Heimdall réinjecte les devis dans les sélections et recalcule le risque BOM, sélecteur de scénario et rafraîchissement continu dans le canevas | ✅ Terminé |
| M19-C | Paquet de fabrication : Thor `thor_export_manufacturing` (Gerber/forets Excellon/coordonnées CSV), `manufacturing.generate`/`check` de Heimdall et vérification de préparation au niveau fichier, artefact « paquet de fabrication » et Inspector dans le canevas | ✅ Terminé |
| M19-D | DFM et manifeste de livraison : Thor `thor_check_dfm` (fermeture Edge.Cuts, panélisation/rails de bord, impédance microstrip), Heimdall `manufacturing.handoff` (SHA-256, local uniquement), section DFM et bouton de manifeste dans le canevas | ✅ Terminé |
| M19-E | Usine de circuits simulée : interface remplaçable `BoardHouseAdapter` et `SimulatedBoardHouse` déterministe, Heimdall `manufacturing.quote`/`manufacturing.order` (devis et reçus simulés, empreinte du paquet, aucun réseau), section usine simulée dans le canevas | ✅ Terminé |
| M19-F | Adaptation multiplateforme : `scripts/toolchain.py` partagé par Thor (localisation KiCad macOS/Linux/Windows), Python par défaut selon la plateforme pour Thor/Magni et `HERMOD_PYTHON`, détection multiplateforme et conseils de réparation dans doctor, `pnpm.cmd` dans l'installateur, matrice CI à trois plateformes | ✅ Terminé |
| M19-H | Régression Linux sur machine réelle : Ubuntu 24.04 arm64 + tests unitaires Node 22 / état installé Node 24 + vrai KiCad 10.0.8 / CadQuery 2.8, 271 tests et builds verts sur sept dépôts ; Windows sur machine réelle différé (couvert par les tests unitaires et la matrice CI) | ✅ Linux / ⏳ Windows |
| M19-I | Régression Linux en état installé : découverte et correction de l'exigence Node ≥24.9 de DSH (doctor/engines/CI/docs), sept archives installées dans un profil neuf, ERC/DRC réels, géométrie CadQuery, paquet de fabrication, manifeste de livraison, devis/commande simulés et RPC de plans tous réussis ; 272 tests | ✅ Terminé |
| M20-A | Revue de sélection après amélioration : l'apply d'une amélioration génère automatiquement une décision `selection-review.<cardId>` (keep / switch:<mpn> / defer), le changement réutilise la revalidation des contraintes dures, les résultats sont écrits dans `selectionReviews[]` de la carte, le report génère un point de risque Warning ; les outils modèle et le canevas partagent le même chemin de service | ✅ Terminé |
| M20-B | Lot de revues, annulation et historique : `selection.reviews` / `selection.review.batch` / `selection.review.undo` ; Dock pour conservation/report en lot, historique et annulation de changement dans le panneau de sélection, nœuds workspace portant `selectionReviews` en lecture seule | ✅ Terminé |
| M20-C | Annulation en lot et comparaison inter-canevas : `selection.review.undo.batch` valide atomiquement puis annule les changements de plusieurs cartes, `selection.reviews.compare` aligne sélections principales/dernières revues par carte ; Dock « tout annuler », panneau de comparaison des revues en haut (lecture seule) | ✅ Terminé |
| M20-D | Rejeu inter-canevas : `selection.reviews.replay.plan` donne par carte les raisons rejouable/ignorée, `selection.reviews.replay.apply` copie les sélections principales et alternatives sous CAS du canevas cible et écrit des traces `sync` ; le panneau de comparaison prend en charge le rejeu d'une carte et le rejeu total | ✅ Terminé |
| M21 | Approfondissement d'ingénierie : Thor `thor_dc_analysis` (DC concentré des rails d'alimentation), Magni `magni_tolerance_check` (tolérance pire cas/RSS) ; la règle de preuve `requiredWhenPresent` de Heimdall bloque durement et génère des points de risque Critical lorsque le contrat les fournit, la preuve DC est rattachée au domaine alimentation | ✅ M21-C/D terminé |
| M21-E | Métriques du volant de connaissances : les traces de décision Kvasir enregistrent `recommendedOptionId`/`recommendationTier` ; `mimir_recommendation_stats` de Mimir calcule les taux d'adoption/divergence, les statistiques par cible et par niveau, l'ancienneté et les cibles divergentes ; le paquet de diagnostic de Heimdall intègre ces métriques | ✅ Terminé |
| M22 | Exécuteur micrologiciel : nouveau `dsh-hermod-brokkr`, `brokkr_platformio_probe` / `brokkr_firmware_build` invoquent PlatformIO Core via un sous-processus Python et renvoient les artefacts de compilation et erreurs structurées ; le Bundle monte `hermod-brokkr`, doctor ajoute la détection PlatformIO | ✅ M22-A terminé |
| M22-B | Intégration de la porte micrologiciel : l'étape `debug` gagne des preuves `brokkr`/`firmware` (`firmwarePath` + `firmwareBuild` optionnel, compilation après réussite des contrôles manifeste/broches) ; `firmware.build` de Heimdall écrit en un seul CAS le contrôle et le résultat de compilation, l'artefact micrologiciel de l'espace de travail dérive `ready`/`failed` ; le panneau micrologiciel du canevas prend en charge l'environnement de compilation, clean et l'affichage BUILD PASS/FAIL | ✅ Terminé |
| M21-F | Visualisation du volant de connaissances : Heimdall ajoute `knowledge.metrics` en lecture seule (statistiques d'adoption Mimir ; `CANVAS_KNOWLEDGE_UNAVAILABLE` si absent) ; le panneau « volant de connaissances » en haut du canevas affiche le taux d'adoption, les statistiques par niveau/cible, l'ancienneté/divergence et les divergences récentes | ✅ Terminé |
| M22-C | Script d'acceptation du micrologiciel : Bundle `scripts/acceptance.mjs` valide la structure/chemins/sources de `hermod.firmware.json`, lit optionnellement les résultats de compilation Brokkr (état de réussite, existence des artefacts, octets et SHA-256) et les rapports `firmware.check` de Heimdall (`pinCheck` sans manquant/incohérence, mcuRef cohérent), et produit un JSON déterministe avec code de sortie | ✅ Terminé |
| M23-A | Squelette de stockage partagé : Heimdall ajoute `CanvasPersistence` et `SqliteCanvasPersistence` enfichables (`node:sqlite` intégré à Node, WAL + `BEGIN IMMEDIATE`) ; configuration `canvasBackend: file|sqlite` et `canvasDatabasePath` ; l'ADR 0001 documente concurrence, sécurité, migration et frontières multi-processus | ✅ Terminé |
| M23-B | Partage mono-identité et synchronisation multi-clients : DSH n'expose actuellement que le principal owner, tous les clients authentifiés partagent donc le même canevas SQLite ; le canevas interroge `canvas.list` toutes les 5 secondes, recharge automatiquement au changement de révision et affiche « synchronisé vers rN » | ✅ Terminé |
| M23-C | Migration et sauvegarde du stockage : Heimdall `migrate-store.mjs` (JSON → SQLite, vérification par canevas) et `backup-store.mjs` (`VACUUM INTO` + vérification par relecture) ; l'enregistrement SQLite passe en upsert uniquement ; l'ADR complète l'évaluation de coordination des écritures multi-processus | ✅ Terminé |
| M23-D | CAS par ligne et coordination multi-processus : l'enregistrement SQLite fait un CAS par révision, les conflits annulent tout le lot et renvoient `CANVAS_REVISION_CONFLICT` ; les révisions supérieures des autres processus sont synchronisées avant chaque RPC ; deux processus DSH partageant une même base vérifiés en pratique | ✅ Terminé |
| M23-E | Diffusion des changements en temps réel : long polling en lecture seule `canvas.watch` de Heimdall (réveil par événement local + détection externe de révision toutes les 1 s), le canevas l'utilise à la place du polling à 5 s ; latence de synchronisation mesurée 111 ms | ✅ Terminé |
| M24-A | Portail MkDocs : le portail HTML écrit à la main est remplacé par MkDocs Material (`mkdocs.yml`, pages à suffixe `mkdocs-static-i18n`, `hooks/i18n_links.py`) ; le workflow Pages passe à `.github/workflows/pages.yml` et construit/déploie le site | ✅ Terminé |
| M24-B | Corrections de l'exemple de démarrage : le schéma d'exemple reçoit le fil manquant et passe ERC avec KiCad 10.0.8 ; `contract.template.json` utilise la boîte `{min,max}` attendue par l'exécuteur et passe la géométrie | ✅ Terminé |
| M24-C | Démo en six étapes : un profil `hermod` neuf exécuté de bout en bout (proposition → sélection → électronique → mécanique → inter-domaines → débogage) avec KiCad/CadQuery réels, terminant en `Proposed` avec 0 décision et 0 vérification en échec ; un GIF de 14 images légendées est conservé sous `hermod-flow-m25.gif` | ✅ Terminé |
| M24-D | Correctif de régression de persistance : `parseSnapshot` accepte désormais les preuves `brokkr` (vocabulaire partagé `EXECUTORS`), les canevas avec preuves de débogage survivent aux redémarrages ; deux tests de régression ajoutés | ✅ Terminé |
| M25-A | Exigence → spécification de conception : Heimdall `buildDesignSpec` compile blocs, types de sélection, rails d'alimentation, interfaces, enveloppe mécanique, cible firmware, plan d'artefacts et lacunes explicites ; `hermod_generate_design_spec` + RPC authentifié `design.spec` ; lecture seule, aucun artefact fabriqué | ✅ Terminé |
| M25-B | Matérialisation du schéma : Thor `thor_generate_schematic` écrit des schémas KiCad déterministes à symboles intégrés et les valide par un ERC réel ; Heimdall `hermod_generate_design` + `design.generate` réécrivent `schematicPath` en `Draft` ; l'Inspector produit ajoute un onglet de génération | ✅ Terminé |
| M25-C | Matérialisation du PCB : Thor `thor_generate_board` écrit un PCB KiCad bicouche déterministe (placement échafaudage et routage simplifié), validé par un DRC réel ; Heimdall `hermod_generate_board` + `design.generate` avec `artifact: "board"` réécrivent `boardPath` en `Draft` ; l'Inspector ajoute la génération PCB et le workspace dérive sa préparation | ✅ Terminé |
| M25-D | Matérialisation du STEP : Heimdall `hermod_generate_step` + `design.generate` avec `artifact: "step"` exportent la carte générée via Thor `kicad-cli pcb export step`, écrivent un `stepPath` absolu et `contract.design.step`, puis rouvrent `Draft` ; l'Inspector ajoute la génération STEP et la porte mécanique existante consomme le modèle via `magni_geometry_check` | ✅ Terminé |
| M25-H | Régression de bout en bout et préparation de publication : un canevas installé enchaîne exigence → schéma → PCB → STEP → boîtier → micrologiciel, puis les six portes avec ERC/DRC réels, contenance BRep et build PlatformIO ; les huit dépôts passent le typecheck et 411 tests, `validate-bundle` et `doctor` sont verts, et chaque paquet a un `npm pack --dry-run` propre | ✅ Terminé |
| M25-G | Micrologiciel généré : `hermod_generate_firmware` + `design.generate` avec `artifact: "firmware"` construisent un projet PlatformIO déterministe via Brokkr, exécutent la vérification du manifeste, écrivent `firmwarePath`/`firmwareCheck`/`firmwareBuild`/`design.firmware` et rouvrent `Draft` ; l'action de build Brokkr existante produit ensuite le micrologiciel réel, et les spécifications native compilent hors ligne | ✅ Terminé |
| M25-F | Boîtier généré : `hermod_generate_enclosure` + `design.generate` avec `artifact: "enclosure"` construisent une coque ouverte CadQuery autour du STEP de carte dans l'enveloppe requise, écrivent `contract.enclosure` (cavité/forme/parois/supports) et `contract.design.enclosure`, puis rouvrent `Draft` ; le workspace ajoute un artefact `enclosure` et la porte mécanique consomme la cavité générée | ✅ Terminé |
| M25-E | Placement PCB selon l'enveloppe : `thor_generate_board` lit l'enveloppe mécanique de la spécification, choisit une grille déterministe, centre la carte et conserve 4 mm de dégagement ; `design.board` enregistre placement/columns/rows/`fitsEnvelope`/`envelope` ; une enveloppe trop petite renvoie `CANVAS_BOARD_ENVELOPE_TOO_SMALL` sans modifier la révision | ✅ Terminé |

Validation M25-B : un profil DSH installé a généré un schéma KiCad de 20 490 B pour une exigence environnementale (9 blocs de spécification, 0 lacune obligatoire). `kicad-cli sch erc` réel a rapporté 0 erreur / 8 avertissements de bibliothèque ; `canvas.design.generate` a écrit `schematicPath` et le canevas est passé de la révision 1→2 en `Draft` ; `canvas.schematic` a chargé 7 composants / 5 réseaux / 23 fils ; le canevas a été restauré après redémarrage de DSH.

Validation M25-C : le même profil installé a généré un PCB bicouche de 13 456 B avec 7 composants / 5 réseaux / 27 pistes / 22 vias. `kicad-cli pcb drc` réel a rapporté 0 erreur / 0 non connecté / 7 avertissements de bibliothèque de empreintes ; `design.generate` avec `artifact: "board"` a écrit `boardPath` et fait passer la révision 2→3 en `Draft` ; après proposition de l'arbre, le workspace a affiché le schéma et le PCB comme `ready`, sans action de génération répétée.

Validation M25-D : `design.generate` avec `artifact: "step"` a exporté un STEP de 42 634 B depuis la carte générée et écrit un `stepPath` absolu à la révision 4 en `Draft` ; Magni `magni_geometry_check` avec CadQuery 2.8.0 a chargé un BRep de 230,54 × 72,16 × 1,52 mm et passé le contrôle de contenance dans un boîtier de test l'englobant. Face à l'enveloppe 120 × 80 × 30 mm de l'exigence, la carte échafaudage rapportait `OUT_OF_ENCLOSURE`, ce qui a motivé M25-E.

Validation M25-E : la même exigence de 120 × 80 × 30 mm génère désormais une grille 4 × 2 sur une carte de 70,32 × 58,16 mm avec 0 erreur DRC / 0 non connecté ; la boîte englobante STEP est de 70,32 × 58,16 × 1,52 mm, et la porte mécanique passe la contenance face à l'enveloppe de l'exigence avec CadQuery 2.8.0, faisant passer le canevas à `Proposed`.

Validation M25-F : le canevas installé a généré une coque ouverte de 45 592 B (parois 2 mm, 4 supports, cavité 78,32 × 66,16 × 8,52 mm) autour du STEP de carte, la contenance CadQuery 2.8.0 a passé à la révision 2 `Draft`, et une enveloppe 30 × 20 × 10 mm a renvoyé `CANVAS_ENCLOSURE_ENVELOPE_TOO_SMALL` avec les 82,32 × 70,16 × 10,52 mm requis.

Validation M25-G : une exigence native a généré un projet PlatformIO de 579 B (4 fichiers), la vérification du manifeste a passé, un vrai build Brokkr a produit `.pio/build/native/program` 33 432 B en 474 ms, l'artefact firmware du workspace était `ready`, et le canevas est revenu à `Draft` en révision 2.

Validation M25-H : un canevas installé vierge a généré un schéma, un PCB 4 × 2, un STEP de 42 325 B, un boîtier de 45 592 B et un projet micrologiciel native, puis passé les six portes — ERC/DRC réels, contenance BRep et build PlatformIO réel — jusqu'à la révision 18 `Proposed`, avec 6 rapports de porte, 0 décision et 0 point chaud. Les huit dépôts passent le typecheck, 411 tests, `validate-bundle` sans erreur, `doctor` en `READY`, et les huit `npm pack --dry-run` sont propres. Rien n'a été publié ni commité. Tests : Heimdall 237, Thor 42, Magni 18, Canvas 43, Brokkr 17, total des huit dépôts 411.

M3/M4-A ont été validés dans un processus DSH réel : Heimdall bloque → Mimir recommande `manual_supply` (niveau A) → la réponse à la décision est réécrite dans le contrat → la porte passe → Magni signale `OUT_OF_ENCLOSURE` → Thor signale `KICAD_MISSING` → Kvasir enregistre 6 traces de niveau B → Mimir retrouve `KICAD_MISSING` et le marque `promotionRequired`.

M4-B1 a été validé de la même manière dans un vrai DSH : 3 traces de niveau B `KICAD_MISSING` réparties sur plusieurs jours → candidat à la promotion → P (toujours non recommandable) → approbation manuelle en A → la recommandation de niveau A apparaît à la fois dans les recommandations Mimir et dans les nœuds de décision Heimdall ; le fichier de promotion est persisté sous `mimir-promotions@1`.

Validation M5-A : le même lot de traces correspond exactement par `code` / `stage` / `field` / `tool` ; le filtrage des conflits et un mauvais exécuteur renvoient 0 ; les enregistrements B correspondants portent la même `target` que les promotions, la force de preuve du candidat est `medium` et la règle est explicite dans `basis`.

Validation M4-B2 : dans un environnement KiCad 10.0.8 + CadQuery 2.8.0, Thor exporte un `.kicad_pcb` minimal en STEP (corps de carte 612 mm³) et `magni_geometry_check` de Magni effectue une vérification BRep sur le STEP — un assemblage normal passe, un chevauchement signale `COMPONENT_OVERLAP` (300 mm³) et un dépassement signale `OUT_OF_ENCLOSURE` ; les échecs sont écrits dans les traces de niveau B de Kvasir via `hermod/executor-result`.

Validation M5-B : le processus DSH A crée un canevas et le fait passer à `Proposed`, puis quitte ; le processus B, avec seulement `canvasPath`, démarre et restaure le même canevas (révision 4, contrat, réponse `manual_supply` et 5 entrées d'historique intactes).

Validation M6 : ERC passe avec 0 violation ; DRC passe sur une carte normale avec 0 erreur / 1 avertissement ; la maquette de court-circuit signale 2 `DRC_ERROR` ; la poutre en porte-à-faux FEA passe à 1.855 mm / 60 MPa / SF 4.6, et 100 N au-delà de la limite signale `STRESS_LIMIT_EXCEEDED` ; la résistance thermique passe à 28.7 °C, et une limite à 27 °C signale `THERMAL_LIMIT_EXCEEDED` ; 3 résultats d'échec sont écrits dans les traces de niveau B de Kvasir.

Validation M7 : l'étape `electrical` passe après que Heimdall a réellement appelé ERC+DRC, puis progresse vers `Proposed` ; l'étape `mechanical` appelle réellement la vérification géométrique STEP et passe ; la carte de court-circuit bloque `electrical` en `executor_failed`, le canevas reste `Draft` et un point de risque `Critical` est créé sur `boardPath` ; dans `cross_domain`, l'échec FEA ne crée qu'un point de risque `Warning` et `thermal` passe, l'étape peut donc avancer ; les échecs DRC/FEA déclenchés par les portes sont également écrits dans Kvasir.

Validation M8 : dans un vrai processus DSH, `thor_export_bom` exporte et analyse `bom.csv` (1 ligne, `R1` / `10k` / `Qty=1`), et `thor_export_netlist` exporte une netlist de 74 lignes / 2343 octets au format `kicadxml` ; aucun des deux succès ne produit de trace Kvasir (seuls les échecs refluxent par défaut), conformément aux attentes.

Validation M19-A : dans un vrai DSH, le modèle de 17 cartes est généré ; `电源分配` (distribution d'alimentation) est lié à TPS22918 (5.5 V / 2 A) et `主控单元` (unité de commande principale) à ESP32-S3 (3.0–3.6 V) ; la porte `cross_domain` vérifie 7 connexions explicites, 17/18 éléments passent, `5v-out → power-in` signale `INTERFACE_VOLTAGE_MISMATCH`, le canevas reste `Draft`, un nœud de décision `interfaces.<edgeId>` (4 options) et un point de risque `Critical` sont générés, sans erreur console.

Validation M19-A2 : dans un vrai DSH, `firmware.check` s'exécute sur `hermod-connected.kicad_sch` — avec `mcuRef=R1` et `pins=[{pin:1,net:Net-(R1-Pad1)}]`, il passe, avec `pinCheck` 1/1 correspondant et 1 broche de schéma non déclarée ; en passant à un manifeste attendant `WRONG_NET`, il renvoie `FIRMWARE_PIN_NET_MISMATCH`, avec `pinCheck` 0/1 correspondant et 1 net incohérent, sans erreur console dans les deux cas.

Validation M19-B1 : dans un vrai DSH, après que le canevas a lié ESP32-S3 (quantité 1000), les devis simulés sont rafraîchis successivement — `shortage` donne stock 500 / délai 45 jours / ¥22.12, la BOM signale un stock insuffisant et un délai trop long ; `normal` donne stock 2484 / délai 6 jours / ¥18.43 et la liste de risques se vide ; `price-spike` donne un prix unitaire de ¥55.29 (3×) ; `no-offer` renvoie un devis vide et signale `NO_OFFER` ; un scénario invalide renvoie `CANVAS_QUOTES_UNAVAILABLE`. Dans les détails BOM du canevas, le changement successif de scénarios réussit toujours, la révision s'incrémente sans conflit et sans erreur console. L'adaptateur de l'API LCSC en temps réel sera branché après configuration des identifiants ; l'interface reste inchangée.

Validation M19-C : dans un vrai DSH, `manufacturing.generate` s'exécute sur la carte de test — KiCad 10.0.8 exporte 4 Gerber (dont Edge.Cuts), 1 fichier de forets Excellon et 1 ligne de coordonnées CSV, soit 3353 octets au total ; la vérification de préparation passe et réécrit `contract.manufacturing` ; `manufacturing.check` revérifie et passe ; après suppression d'un Gerber, la revérification renvoie `MANUFACTURING_FILE_MISSING` et conserve l'avertissement BOM ; l'Inspector « paquet de fabrication » du canevas affiche READY, la liste des fichiers et la taille totale, puis BLOCKED après suppression, sans erreur console.

Validation M19-E : sur le même paquet de fabrication prêt, `manufacturing.quote` avec 100 pièces et le scénario `express` renvoie un prix unitaire de ¥225.15, un total de ¥22569, un délai de 2 jours et 16 panneaux, et écrit `contract.manufacturingQuote` ; `manufacturing.order` renvoie `SIM-700A6966` et l'empreinte du paquet `62509511…`, écrit le reçu, et le statut de commande est `simulated` ; le scénario `economy` donne un prix unitaire de ¥101.4 et un délai de 11 jours. Devis d'un canevas vide et commande sans devis renvoient tous deux `CANVAS_MANUFACTURING_NOT_READY`, sans aucun envoi réseau. Dans le canevas, le scénario economy devis 5 pièces à ¥661.6 / 11 jours puis commande `SIM-4485C0D7`, sans erreur console.

Validation M20-A : dans un vrai DSH, `主控单元` (unité de commande principale) est lié à ESP32-S3, une alternative RP2040 est ajoutée et déverrouillée ; après réussite du débogage, l'apply de 「提升供电余量」 génère automatiquement `selection-review.<cardId>` (keep / switch:RP2040 / defer). Après le changement, la révision est 13, la sélection principale est RP2040, ESP32 redevient alternative et `selectionReviews` enregistre `choice=switch` ; 「完成选型复核」 dans workspace est l'action de décision prioritaire. Dans un autre canevas, un clic sur 「暂缓选型复核」 dans l'UI écrit `choice=defer` dans `selectionReviews` et ajoute un point de risque Warning `selection-review.<cardId>`, sans erreur console.

Validation M20-B : avec une revue en attente sur chacune de deux cartes, le Dock affiche 「2 项待处理」 ; après un clic sur 「全部暂缓」, `selection.review.batch` renvoie 2 résolues avec `pendingCount=0`, et chaque carte reçoit `choice=defer` plus 2 points de risque Warning. Dans un autre canevas, après un changement ESP32→RP2040, `selection.reviews` renvoie un changement annulable ; après un clic sur 「撤销切换」 dans l'UI, la sélection principale est restaurée à ESP32-S3, RP2040 redevient alternative, l'historique ajoute `choice=undo` et `undoesDecisionId`, l'état annulable se vide et aucune erreur console n'apparaît. Tests : Heimdall 158, Canvas 37, total 287.

Validation M20-C : après changement des deux cartes vers RP2040, `selection.review.undo.batch` renvoie `undone=2`, `skipped=[]` ; les sélections principales des deux cartes sont restaurées à ESP32-S3, l'historique ajoute undo et l'état annulable se vide ; le Dock de l'UI affiche 「可撤销切换 2 项」, et après un clic sur 「撤销全部切换」 il indique 「已撤销 2 项」. La comparaison avec un autre canevas renvoie 2 différences (主控单元 `selection`, 通信接口 `missing`) ; le panneau de l'UI affiche le MPN de chaque canevas et la dernière revue, sans erreur console. Tests : Heimdall 160, Canvas 39, total 291.

Validation M20-D : le canevas source a 主控单元 = ESP32-S3 + alternative RP2040, le canevas cible a 主控单元 = RP2040. `selection.reviews.replay.plan` renvoie 1 carte rejouable (`previousMpn=RP2040`, `sourceMpn=ESP32-S3-WROOM-1-N8R8`) ; `replay.apply` fait passer la révision cible de 4→5, en copiant la sélection principale et la quantité, l'alternative RP2040, et écrit `choice:'sync'` dans les `selectionReviews` de la carte (`decisionId=sync:<source>:<card>`) ; le nœud workspace porte cet enregistrement. Un nouvel aperçu renvoie 「已与源画布一致」 et une nouvelle application n'écrit aucune révision ; une cible verrouillée renvoie 「目标主选型已锁定，需先解锁」, et sous la contrainte `package=QFN-56` la sélection source renvoie 「缺少属性值」. Dans l'UI, l'aperçu affiche 「1 张可回放」, le rejeu total indique 「已从对比画布回放 1 张卡片的选型」 et la comparaison se rafraîchit en 「复核历史不同」, sans erreur console. Tests : Heimdall 163, Canvas 40, total 295.

Validation M21-E : les traces `decision-resolved` enregistrent aussi `recommendedOptionId` et `recommendationTier` (fixture de test `manual_supply` / niveau A). `mimir_recommendation_stats` calcule sur 4 traces de décision : 3 adoptées, 1 divergente (`adoptionRate=0.75`), niveau S 2/2, niveau A 1/2 ; la cible `powerBudget` est marquée `divergent` car deux choix apparaissent, et deux cibles non revues depuis plus de 30 jours sont marquées `stale` (l'injection de `now` garantit le déterminisme). Le paquet de diagnostic de Heimdall intègre la même métrique lorsque Mimir est disponible, et renvoie `recommendationStats: null` lorsque Mimir est absent sans affecter l'export du diagnostic. Tests : Kvasir 12, Mimir 22, Heimdall 165.

Validation M22-A : PlatformIO Core 6.2.0 (Python 3.14.7) est installé dans le `.venv` du dépôt Brokkr. `brokkr_platformio_probe` renvoie le chemin et la version de pio ; `brokkr_firmware_build` s'exécute sur le projet `native` minimal, `pio run -e native` passe en 13.0 s et identifie `.pio/build/native/program` (33,432 B), avec `details.artifacts` et `outputTail` complets. Un chemin pio explicitement inexistant renvoie `PIO_MISSING` ; un `platformio.ini` manquant, un environnement non déclaré et un délai d'expiration invalide renvoient respectivement `CONFIG_MISSING` / `ENVIRONMENT_NOT_FOUND` / `INVALID_BUILD_INPUT`. Le Bundle monte `hermod-brokkr` et `doctor` ajoute la détection PlatformIO (simple avertissement si absent). Tests : Brokkr 15, Bundle 15.

Validation M22-B : le même projet `native` est ouvert comme canevas avec `firmwarePath` + `firmwareBuild{environment:'native',pioPath}` ; `firmware.build` renvoie `BUILD PASS` (`program` 33,432 B), les `executorChecks` de la porte debug affichent `brokkr`/`firmware` avec `passed:true`, et le canevas progresse vers `Proposed` ; l'artefact micrologiciel du workspace est `ready` avec `firmwareBuild.passed=true`. Après passage à `missing-env` non déclaré, la compilation renvoie `ENVIRONMENT_NOT_FOUND`, la porte est `executor_failed` et crée le point de risque Critical 「FIRMWARE 未通过（ENVIRONMENT_NOT_FOUND），阻断 debug 阶段。」. Dans l'UI installée, un clic sur 「运行固件构建」 dans le panneau micrologiciel affiche BUILD PASS et les artefacts, sans erreur console. Tests : Heimdall 170, Canvas 40, autres dépôts inchangés, total 323.

Validation M21-F : en état installé, `knowledge.metrics` renvoie `hermod-recommendation-stats@0.1.0` en lisant `$DSH_HOME/kvasir-traces.jsonl` : 1 recommandation, 1 adoption (niveau S 1/1, `sourcing · components`), 0 obsolète/divergente ; la révision du canevas reste 1→1 avant et après l'appel. Le panneau 「知识飞轮」 en haut du canevas affiche un taux d'adoption de `100%`, niveau S `1/1`, cible `sourcing · components` ; le rafraîchissement relance la récupération et le repli le masque, sans erreur console. Tests : Heimdall 172, Canvas 41, total 326.

Validation M22-C : `node scripts/acceptance.mjs --project examples/hello-hermod/firmware` produit 3 éléments PASS et un avertissement 「未提供构建结果」. Après réexécution de `brokkr_firmware_build` sur `/tmp/brokkr-native` (native, 0.33 s, `program` 33,432 B) et transmission de l'enveloppe Brokkr au script d'acceptation : compilation réussie, artefact présent, octets identiques, sortie de `sha256` et `acceptance: PASS`. Les tests unitaires couvrent manifeste manquant, chemins hors limites, fichiers source manquants, échec de compilation, artefact manquant/octets incohérents, incohérence `pinCheck` et conflit mcuRef. Tests : Bundle 20, huit dépôts total 331.

Validation M23-E : le navigateur reste sur r6 tandis qu'une autre session fait un `revise` vers r7 ; `canvas.watch` renvoie le changement en 111 ms, le résumé de la page passe à r7 et affiche 「已同步到 r7」, sans erreur console. Tests : Heimdall 191, huit dépôts total 351.

Validation M23-D : deux processus DSH (ports 3080/3081) partagent la même base SQLite — après l'écriture de r5 par B, le `get` de A voit r5 ; une écriture de A sur la base de r4 renvoie `CANVAS_REVISION_CONFLICT`, et une nouvelle tentative sur r5 réussit jusqu'à r6 ; un canevas créé par A est visible par B. Tests : Heimdall 190, huit dépôts total 350.

Validation M23-C : `migrate-store` importe 2 canevas JSON dans SQLite (`verified=true`, fichier source inchangé), et une migration répétée renvoie `STORE_TARGET_NOT_EMPTY` ; `backup-store` génère une sauvegarde de 16,384 B de la base partagée en service (1 canevas, r3) et la vérification par relecture concorde. Tests : Heimdall 186, huit dépôts total 346.

Validation M23-B : le navigateur reste sur le canevas partagé r2 tandis qu'une autre session fait un `revise` vers r3 ; en 7 secondes le résumé de la page passe à r3 et affiche 「检测到其他会话更新，已同步到 r3。」, sans erreur console. Tests : Canvas 42, huit dépôts total 338.

Validation M23-A : le profil en état installé configure `canvasBackend: sqlite` et `canvasDatabasePath: /tmp/dsh-test/hermod-canvases.sqlite` ; le démarrage de DSH crée la base WAL ; un RPC ouvre un canevas et le `revise` (révision 1→2), et la table `canvases` contient 1 ligne (état `Draft`, étape `sourcing`, snapshot 496 B). Après redémarrage de DSH, `list`/`get` restaurent le même canevas, `note` et 3 entrées d'historique, et `runtime.storePath` de `canvas.diagnostics` pointe vers le fichier SQLite. Tests : Heimdall 178 (6 nouveaux cas SQLite), huit dépôts total 337.

Validation M19-D : dans un vrai DSH, la même carte de test est configurée avec `manufacturingPanel` (100×100 mm, écart 2 mm, rail de bord 5 mm) et une règle microstrip 50 Ω — le contour de carte est fermé à 20×20 mm, la panélisation donne 4×4=16 panneaux à 64 % d'utilisation, l'impédance calculée 53.52 Ω est dans ±5 Ω, et la préparation est READY ; `manufacturing.handoff` génère un manifeste de livraison local SHA-256 pour 7 fichiers (carte + 4 Gerber + forets + coordonnées) et le réécrit dans le contrat. Après passage de la cible à 75 Ω, le DFM échoue (`IMPEDANCE_OUT_OF_TOLERANCE`), la préparation est BLOCKED et le manifeste de livraison renvoie `CANVAS_MANUFACTURING_NOT_READY` ; la section DFM du canevas et le bouton de manifeste s'affichent correctement, sans erreur console.

Validation de l'installation M8 : après `npm pack`, les cinq plugins sont installés via `dsh plugin add` dans un profil neuf, puis démarrés avec le `cordis.patch.yml` du Bundle — ERC/DRC, BOM, netlist et géométrie STEP passent tous. Le Bundle lui-même est aussi installé en archive dans un second profil (avec des `pnpm.overrides` locaux pointant vers les archives des plugins) ; `dsh --dump-config` montre la couche `# == dsh-hermod` se déployant correctement en cinq lignes de plugins, et après démarrage les mêmes quatre contrôles passent. Cela montre que le contenu des paquets, la résolution Node, le patch du Bundle et les services inter-plugins fonctionnent en état installé ; une publication formelle exige encore une résolution réelle des dépendances par le registre.

## Structure du Bundle

```yaml
# cordis.patch.yml
- insert:
    - id: hermod-heimdall
      name: dsh-hermod-heimdall
      config:
        autoPropose: true
    # pythonPath est laissé aux valeurs par défaut du plugin : python sous Windows, python3 sous macOS/Linux ;
    # HERMOD_PYTHON permet de le remplacer explicitement.
    - id: hermod-thor
      name: dsh-hermod-thor
    - id: hermod-magni
      name: dsh-hermod-magni
    - id: hermod-brokkr
      name: dsh-hermod-brokkr
      config:
        platformIoPath: ""
    - id: hermod-mimir
      name: dsh-hermod-mimir
    - id: hermod-kvasir
      name: dsh-hermod-kvasir
      config:
        maxRecords: 500
    - id: hermod-canvas
      name: dsh-hermod-canvas
```

Déclaré dans `package.json` :

```json
{
  "dsh": { "bundle": { "patch": "./cordis.patch.yml" } },
  "dependencies": {
    "dsh-hermod-heimdall": "^0.1.0",
    "dsh-hermod-thor": "^0.1.0",
    "dsh-hermod-magni": "^0.1.0",
    "dsh-hermod-brokkr": "^0.1.0",
    "dsh-hermod-mimir": "^0.1.0",
    "dsh-hermod-kvasir": "^0.1.0",
    "dsh-hermod-canvas": "^0.1.0"
  }
}
```

## Contrats inter-plugins

- Heimdall → `hermod/canvas-event`
- Thor / Magni → `hermod/executor-result`
- Heimdall → `ctx.get('hermodKnowledge')` → service de recommandation Mimir (S/A curatés + promotions de niveau A approuvées manuellement ; P/Rejeté exclus)
- Heimdall → `ctx.get('hermodElectrical')` → preuves ERC/DRC de Thor ; `ctx.get('hermodMechanical')` → preuves géométriques de Magni
- `ctx.get('hermodFirmware')` → sonde PlatformIO et compilation micrologiciel de Brokkr (les preuves de compilation refluxent vers Kvasir via `hermod/executor-result`)
- Preuve d'exécuteur unifiée : `{ passed, evidence, library_version, errors, details }`

Les charges utiles sont du JSON pur ; les plugins n'importent jamais le code source des autres.

## Politique de versions

- Les paquets de plateforme DSH (`@deepseek-ai/*`) utilisent des numéros de version strictement appariés à la version cible de `dsh`. Attention : le `latest` de npm peut être en retard : `dsh@0.2.2-rc.5` correspond à `@deepseek-ai/dsh-tools@0.2.2-rc.5`.
- Les plugins propres à Hermod utilisent des plages de versions explicites (par ex. `^0.1.0`) ; `latest` est strictement interdit.
- Le Bundle déclare sa plage de versions DSH compatible via `engines.dsh`.

## Discipline de développement

- Ne pas créer de `package.json` / `node_modules` à la racine ; toutes les installations, compilations et tests s'exécutent dans les sous-dépôts.
- Les sous-dépôts communiquent uniquement via les dépendances `package.json` ou les événements Cordis ; jamais d'import de source entre dépôts.
- Le Bundle ne fait que composer ; il ne porte aucune logique électronique ou mécanique.

## Empaquetage et CI

- Le Bundle publie `cordis.patch.yml`, `README.md`, `package.json`, `scripts/{doctor,install-beta,sample,acceptance,validate-bundle}.mjs` et `examples/hello-hermod` ; tous les sous-plugins sont référencés par plage de versions dans `dependencies`.
- Les huit paquets (Bundle + sept plugins) sont tous publiés sous **Apache-2.0**, avec un `LICENSE` standard à la racine du dépôt et un champ `license` dans `package.json` ; `npm pack` inclut automatiquement `LICENSE` dans l'archive.
- `npm test` exécute les tests déterministes des scripts de démarrage à froid du Bundle (doctor / install-beta / sample / acceptance, 20 cas, incluant chemins Windows, normalisation `file:`, `pnpm.cmd`, la porte Node ≥24.9 et les chemins d'erreur de l'acceptation du micrologiciel).
- `npm run validate` est la porte de publication déterministe : elle vérifie que `dsh.bundle.patch` existe, que le patch monte chaque dépendance `dsh-hermod-*`, que les versions de dépendances ne sont pas `latest` / `*` / `workspace:`, que `files[]` contient le patch, les scripts de diagnostic et les exemples, et que les fichiers requis de l'exemple sont tous présents.
- `npm run pack:check` ne fait qu'un dry-run ; sur push `main` / PR, la CI exécute `test` → `validate` → `npm pack` sur la matrice **ubuntu / macOS / windows** et téléverse des artefacts `.tgz` nommés par plateforme.
- La CI des sept dépôts de plugins exécute uniformément `pnpm install --frozen-lockfile` → `typecheck` → `test` → `build` → `npm pack` sur la matrice à trois plateformes ; les tests dépendant de KiCad / CadQuery / PlatformIO sont ignorés automatiquement lorsque la chaîne d'outils est absente.
- Tous les workflows CI rejettent d'abord les `.DS_Store` / `node_modules/` suivis (implémentation Node, multi-shell), préservant la discipline de l'espace de travail.
- Les modèles d'organisation se trouvent dans `workflow-templates/` du dépôt `.github` (`dsh-plugin-ci.yml` / `dsh-bundle-ci.yml`).

## Test de fumée de la vraie chaîne d'outils (préparation M19-J)

- `node scripts/toolchain-smoke.mjs [--workspace <dir>] [--out <file>] [--keep]` est un script multiplateforme : il sonde successivement Node / Python / `kicad-cli` / CadQuery, copie `examples/hello-hermod/board` dans un répertoire temporaire, puis appelle `export_step.py` et `export_bom.py` de Thor, effectue ensuite une vérification de chargement BRep avec `step_geometry.py` de Magni, et termine par `doctor --json`. Toute étape en échec donne un code de sortie 1, le résultat peut être écrit en artefact JSON, et `--keep` conserve le répertoire temporaire.
- Hygiène d'empaquetage : les `files[]` de Thor/Magni contiennent désormais exactement `scripts/*.py` (l'archive de Thor avait déjà embarqué un `scripts/__pycache__/*.pyc` local ; les répertoires sous une liste blanche `files` ne peuvent pas être filtrés par `.npmignore`) ; le script de fumée s'exécute sur une copie temporaire pour éviter que `kicad-cli` n'écrive `.kicad_prl` dans le répertoire d'exemple (déjà ignoré dans `.gitignore`).
- Validé sur une machine macOS réelle : KiCad 10.0.8, Python 3.14 + CadQuery 2.8.0, STEP 8894 B, BOM 2 lignes, chargement BRep réussi, doctor sans FAIL.
- `.github/workflows/windows-real-toolchain.yml` est un brouillon de machine réelle Windows : déclenché uniquement par `workflow_dispatch` (il ne s'exécutera pas au push), il extrait les sept dépôts, installe Chocolatey KiCad, Python 3.12 + CadQuery 2.8 et la CLI DSH sur `windows-latest`, exécute les suites de tous les dépôts et le même script de fumée, et téléverse `windows-smoke.json`. **Non poussé ni déclenché cette fois** ; M19-J reste incomplet et s'exécutera sur un vrai runner Windows après autorisation.

## Installation à froid (profil local)

Les plugins Hermod sont désormais publiés sur npm sous `dsh-hermod@0.1.0` (plus sept paquets de plugins). La bêta peut toujours s'installer depuis huit archives locales (Bundle + sept plugins) et un installateur :

```sh
# 1. Dans chacun des huit dépôts : pnpm install && npm pack --pack-destination ../dist
# 2. Pré-vérification
node scripts/doctor.mjs
# 3. Fusionner le manifeste de profil et installer (pnpm.overrides épingle les archives locales)
node scripts/install-beta.mjs --tarballs ../dist --profile hermod
# 4. Démarrer
dsh --profile hermod
```

- `doctor` vérifie Node, la CLI DSH, KiCad, CadQuery, PlatformIO, les droits d'écriture de DSH_HOME, le stockage du canevas et le disque ; après le PATH, KiCad continue à sonder le bundle d'application macOS, les chemins des distributions Linux et `%ProgramFiles%\KiCad` sous Windows ; CadQuery sonde `.venv/bin/python` (POSIX) et `.venv\Scripts\python.exe` (Windows) ; PlatformIO sonde `PLATFORMIO_PATH`, `~/.platformio/penv` et le PATH. Les outils manquants donnent des commandes de réparation par plateforme ; seuls les blocages fermes renvoient `FAIL`.
- `HERMOD_PYTHON` peut remplacer l'interpréteur par défaut de Thor/Magni ; `KICAD_CLI_PATH` peut remplacer la détection de `kicad-cli`.
- Les déploiements partagés/équipe peuvent basculer la configuration de Heimdall vers SQLite : `canvasBackend: sqlite`, `canvasDatabasePath: /var/lib/hermod/hermod-canvases.sqlite` ; la valeur par défaut reste un fichier JSON local. Voir `.github/docs/adr/0001-shared-canvas-sqlite.fr.md` pour les frontières de conception, de concurrence et de migration.
- Migration/sauvegarde : `node node_modules/dsh-hermod-heimdall/scripts/migrate-store.mjs --source <hermod-canvases.json> --db <hermod-canvases.sqlite>` et `node node_modules/dsh-hermod-heimdall/scripts/backup-store.mjs --db <hermod-canvases.sqlite> --out <backup.sqlite>` ; les deux relisent pour vérifier et prennent en charge `--dry-run` / `--force` / `--json`.
- `install-beta --dry-run --json` ne produit que le plan de profil, sans écrire sur disque ; une installation réelle sauvegarde d'abord le `package.json` existant en `.bak` et utilise `pnpm install --force` pour relire les archives locales (évitant que pnpm ne réutilise un cache obsolète lors d'un re-empaquetage de la même version).
- `sample` génère l'exemple Hello Hermod et résout les chemins absolus : `node scripts/sample.mjs --to ~/hermod-sample`.
- `acceptance` réalise l'acceptation déterministe du micrologiciel : `node scripts/acceptance.mjs --project <dir> [--build-result <brokkr.json>] [--check-result <firmware-check.json>] [--json] [--out <file>]` ; il valide la structure/chemins/sources du manifeste, vérifie optionnellement l'état de réussite de la compilation, l'existence des artefacts et le nombre d'octets (sortie SHA-256) ainsi que les entrées manquantes/incohérentes de `pinCheck` et la cohérence du mcuRef, avec un code de sortie 1 en cas d'échec.
- Le bouton 「诊断包」 (paquet de diagnostic) en haut du canevas exporte un JSON local (snapshot, projection des plans, métriques, traces Kvasir) et ne téléverse rien.
- Les étapes détaillées, ancrages de version et frontières de données sont dans `.github/docs/onboarding-local.fr.md`.
- **Contrôles avant publication npm (pas encore publié)** : les 7 noms de paquets `dsh-hermod` / `dsh-hermod-{heimdall,thor,magni,mimir,kvasir,canvas}` sont tous libres sur npmjs (HTTP 404) ; `npm publish --dry-run --access public` passe dans les sept dépôts avec le tag `latest` par défaut ; l'ordre des dépendances est `thor → magni → mimir → kvasir → canvas → heimdall → bundle` (le Bundle référence les plugins avec `^0.1.0`). Le nouveau `dsh-hermod-brokkr` n'a pas encore eu de contrôle de disponibilité du nom npm ni de prépublication (cette itération ne traite volontairement pas la publication). La publication réelle exige d'abord `npm login` ou un `NPM_TOKEN` avec droits de publication ; la machine locale n'est actuellement pas connectée.

### Remarques Windows / Linux

- **Windows** : exécuter les mêmes commandes dans PowerShell ; `install-beta` appelle automatiquement `pnpm.cmd` et normalise les chemins de dépendance `file:` en barres obliques ; les sous-processus Python masquent la fenêtre de console. KiCad s'installe par défaut dans `C:\Program Files\KiCad\10.0\bin\kicad-cli.exe`, que les scripts et doctor détectent automatiquement ; s'il est installé ailleurs, définir `KICAD_CLI_PATH`.
- **Linux** : KiCad installé via le gestionnaire de paquets de la distribution est généralement déjà dans `/usr/bin` ; les utilisateurs Flatpak/Snap peuvent pointer `KICAD_CLI_PATH` vers l'exécutable.
- CadQuery est recommandé dans un venv dédié pour éviter de polluer le Python système : Windows `.venv\Scripts\python.exe`, macOS/Linux `.venv/bin/python`, puis pointer `HERMOD_PYTHON` dessus.
- La CI exécute typecheck, tests, compilation et empaquetage sur ubuntu / macOS / windows.

Le développement local peut toujours monter le `lib/index.js` de chaque sous-dépôt via une superposition `--patch` ; voir le README de chaque plugin pour les commandes exactes.
