<p align="center"><img src="https://raw.githubusercontent.com/Hermod-Engine/.github/main/docs/portal/assets/hermod.jpeg" alt="Hermod logo" width="96" height="96"></p>

# dsh-hermod — le bundle Hermod pour DSH

[English](README.md) · [中文](README.zh.md) · [Français](README.fr.md) · [Portail documentaire](https://hermod-engine.github.io/.github/)

> Préversion : `dsh-hermod@0.1.0` et ses sept plugins sont sur npm ; la dernière préversion peut aussi s'installer depuis des archives locales.

`dsh-hermod` est le seul paquet à installer pour obtenir l'espace de conception Hermod dans DeepSeek Harness (DSH). Il monte les sept plugins Hermod — canevas, orchestration, électronique, mécanique, micrologiciel, connaissances et traces — et fournit des scripts de précontrôle, d'installation, de projet d'exemple et d'acceptation micrologiciel.

## Ce que vous obtenez

- **Le canevas Hermod** dans la barre latérale DSH : un espace de dessin technique unique où vous décrivez un produit, générez schéma KiCad, STEP, boîtier et micrologiciel réels, lancez six points de contrôle déterministes et consultez décisions, risques et preuves.
- **Des contrôles sur vraie chaîne d'outils** : ERC/DRC, géométrie B-rep, tolérance, thermique/FEA, compilations PlatformIO et exports de fabrication — chacun renvoie des preuves structurées ou une erreur claire d'outil manquant.
- **Des outils locaux de démarrage** :
  - `scripts/doctor.mjs` — précontrôle Node, DSH, KiCad, CadQuery, PlatformIO, `$DSH_HOME`, stockage et disque, avec conseils de correction par plateforme.
  - `scripts/install-beta.mjs` — installe un ensemble d'archives locales dans un profil DSH en épinglant les sept plugins et en fusionnant le manifeste.
  - `scripts/sample.mjs` — matérialise `examples/hello-hermod` en projet prêt à l'emploi avec chemins absolus, schéma/carte KiCad valides, STEP et manifeste micrologiciel.
  - `scripts/acceptance.mjs` — vérifie le manifeste micrologiciel, un résultat de compilation PlatformIO facultatif, le rapport de broches, le protocole de trames généré et les trames capturées (`--output`), en JSON PASS/FAIL.
  - `scripts/validate-bundle.mjs` — porte de publication déterministe pour les montages patch, plages de dépendances et fichiers empaquetés.
  - `scripts/backup-profile.mjs` / `scripts/restore-profile.mjs` — créer et restaurer une sauvegarde locale vérifiée SHA-256 (canevas, traces, métriques, promotions et manifeste du profil Hermod) avant une mise à niveau.

## Architecture en un coup d'œil

[![Assemblage du bundle Hermod](https://raw.githubusercontent.com/Hermod-Engine/dsh-hermod/main/docs/diagrams/bundle-assembly.fr.svg)](https://raw.githubusercontent.com/Hermod-Engine/dsh-hermod/main/docs/diagrams/bundle-assembly.fr.svg)

*Comment le bundle monte les sept plugins et fait circuler outils, services et événements de canevas.*

## Installer

### Depuis npm

```sh
dsh --profile hermod --from-default-profile web --dump-config
dsh plugin --profile hermod add -w dsh-hermod@0.1.0
dsh --profile hermod
```

### Depuis des archives locales

```sh
mkdir -p dist
for repo in dsh-hermod-heimdall dsh-hermod-thor dsh-hermod-magni \
            dsh-hermod-brokkr dsh-hermod-mimir dsh-hermod-kvasir \
            dsh-hermod-canvas dsh-hermod; do
  (cd "$repo" && pnpm install && npm pack --pack-destination ../dist)
done
node dsh-hermod/scripts/install-beta.mjs --tarballs ./dist --profile hermod
```

Prévisualisez sans écrire avec `--dry-run --json`.

## Vérifier et essayer

```sh
node node_modules/dsh-hermod/scripts/doctor.mjs
node node_modules/dsh-hermod/scripts/sample.mjs --to ~/hermod-sample
node node_modules/dsh-hermod/scripts/acceptance.mjs --project ~/hermod-sample/firmware
```

Ouvrez `dsh --profile hermod` et choisissez Hermod dans la barre latérale. Dans l'inspecteur produit, collez le contrat d'exemple ou partez d'une exigence ; l'onglet de conception génère schéma, PCB, STEP, boîtier et micrologiciel avec de vrais contrôles. Voir le [guide d'installation locale](https://github.com/Hermod-Engine/.github/blob/main/docs/onboarding-local.fr.md) et la [liste de démarrage](https://github.com/Hermod-Engine/.github/blob/main/docs/cold-start-checklist.fr.md).

## Configuration et données

La plupart des réglages appartiennent aux plugins (chemin Python, KiCad, PlatformIO, exigences par étape, règles de preuve, stockage des connaissances). Le bundle ne déclare que la composition et les plages de versions.

Variables d'environnement reconnues par les scripts et plugins :

| Variable | Rôle |
| --- | --- |
| `DSH_HOME` | Stockage des canevas, traces, métriques, conceptions générées et promotions |
| `HERMOD_PYTHON` | Interpréteur Python pour Thor et Magni (venv CadQuery conseillé) |
| `KICAD_CLI_PATH` | Chemin explicite de `kicad-cli` hors emplacements par défaut |
| `PLATFORMIO_PATH` | Exécutable PlatformIO pour les compilations micrologiciel |

Toutes les données restent sous `$DSH_HOME`. Devis fournisseurs, commandes d'usine et données composants sont simulés ou manuels tant qu'aucun adaptateur réel n'est configuré ; rien n'est téléversé.

## Limites

- Nécessite Node.js ≥ 24.9, DSH `0.2.2-rc.5` et pnpm 9.
- Les contrôles réels exigent les outils correspondants ; sans KiCad, CadQuery ou PlatformIO vous obtenez des preuves structurées `KICAD_MISSING` / `CADQUERY_MISSING` / `PIO_MISSING`, jamais un faux succès.
- Le générateur de départ couvre un vocabulaire ciblé (entrée d'alimentation, régulateur optionnel, un MCU, capteur/écran I²C, découplage, pull-ups, masse) et signale le reste comme lacunes.

## Développement

```sh
cd dsh-hermod
pnpm install
pnpm test
pnpm validate
```

Voir [État et limites](https://github.com/Hermod-Engine/.github/blob/main/docs/status.fr.md) et le [portail documentaire](https://hermod-engine.github.io/.github/).
