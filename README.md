# ECO5063 — Sciences de l'atmosphère (V0.1)

**L'atmosphère terrestre : une enveloppe invisible qui façonne le vivant.**

Portails étudiant (`index.html`) et tuteur (`admin.html`), adaptés à partir de la version du PROSIT Astro fournie le 29 décembre 2026. Cette version est une base de travail indépendante, avant révision finale des contenus scientifiques. Le dépôt Astro n'est pas modifié.

## Contenu et fonctionnement

| Séance | Panneau 1 | Panneau 2 | Panneau 3 | Questions |
|---|---|---|---|---|
| 1 — Matière et mouvements | Structure de l'atmosphère | Mouvements de l'air | Eau et nuages | 4 + 5 + 5 |
| 2 — Rayonnement et énergie | Lumière et atmosphère | Albédo des surfaces | Rayonnement terrestre | 4 + 4 + 5 |
| 3 — Influence humaine | Composition atmosphérique | Particules et dispersion | Pollution lumineuse | 4 + 4 + 5 |

Les identifiants internes p1–p9 sont conservés pour les règles et les données cumulatives. La numérotation imprimée dans les dossiers ATM et les libellés principaux est 1–3 par séance. Les 40 questions proviennent des guides ATM. L'affichage de travail reste régi par la phase de recherche documentaire ; le catalogue de questions est néanmoins du JavaScript public, comme dans Astro (ce n'est pas un secret serveur). Les corrigés, relances, archives privées et comptes ne sont PAS fournis dans le dépôt public.

Les portails gardent la gestion des phases (15/20/50/10/35/50 min), équipes, attributions, rédaction, synthèse, suivi, archives à crédits, cartes Draw.io, sauvegardes, annotations, publication PDF et import des guides. Les cartes des trois séances s'ajoutent sans prétendre à une chaîne scientifique obligatoire ; les panneaux restent indépendants. Les cartes de référence dérivées des guides sont des rendus simplifiés (flèches droites et sans rectangles de décoration).

## Nouvelle identité visuelle

- Photo d'ambiance atmosphérique générée pour le projet : `atmosphere.png`.
- Fond clair, sections crème/beige-jaune, typographie sombre, accent ocre, couleurs fonctionnelles distinctes.
- `style.css`, `atmosphere.css`, styles des modules et styles intégrés aux deux HTML.
- `Consignes_APP.pdf` conserve la procédure APP Astro ; seuls les intitulés et références au musée/exposition ont été adaptés à l'observatoire.

## Étape 1 — Dépôt GitHub indépendant

Créer un dépôt nommé par exemple `ECO5063-Atmosphere` puis déposer à sa racine le CONTENU de ce ZIP, sans le dossier ZIP parent. Activer GitHub Pages à partir de la branche main, répertoire racine. Le point d'entrée étudiant est index.html ; celui du tuteur est admin.html. Ne rien écraser dans le dépôt Astro.

Avant configuration, l'écran de connexion affiche une indication de configuration requise. Pour visualiser localement l'apparence sans créer de compte, depuis ce dossier :

    python -m http.server 8000

puis ouvrir http://localhost:8000/ et http://localhost:8000/admin.html. Le fonctionnement collaboratif requiert Firebase.

## Étape 2 — Nouveau projet Firebase

1. Créer un projet Firebase distinct, par exemple eco5063-atmosphere (identifiant attribué par Firebase), et enregistrer une application Web.
2. Activer Authentication (courriel/mot de passe), Cloud Firestore et Realtime Database.
3. Copier les valeurs de la configuration Web du NOUVEAU projet dans firebase-config.js, y compris databaseURL. Aucun identifiant Astro n'est présent dans la version distribuée. Ne jamais copier une clé privée de service ni un mot de passe dans le dépôt.
4. Dans Authentication / Settings / Authorized domains, autoriser le domaine GitHub Pages de l'utilisateur ; pour test local, ajouter localhost si nécessaire.
5. Publier dans les consoles respectives les règles de firestore.rules et database.rules.json. Le fragment portal-presence-rules.json est déjà incorporé à la règle RTDB complète.
6. Créer le compte tuteur dans Authentication. Dans Firestore, créer admins/<UID tuteur> (role : "tuteur"). Dans Realtime Database, écrire presenceAdmins/<UID tuteur> : true (booléen).
7. Initialiser Firestore (nouveau projet uniquement) :

| Document | Champs |
|---|---|
| settings/current | total: 12 (nombre), session: 1, phase: 0, phaseSession: 1, teamsLocked: false, workbookOpen: false, archivesOpen: false, archiveMode: "locked" |
| teams/1, teams/2, teams/3 | count: 0, credits: 3, revealed: [] (tableau) |

8. Créer les comptes étudiants autorisés dans Authentication et un document allowed/<UID étudiant> dans Firestore pour chacun selon la procédure utilisée pour Astro. Ne pas ajouter les étudiants dans admins. Tester d'abord avec des comptes fictifs dédiés au nouveau projet.

## Étape 3 — Matériel pédagogique

Dans le portail tuteur, importer et publier uniquement les PDF étudiants ATM de la bonne séance. Importer les trois guides tuteur .tex par le module d'import privé. Les documents ne sont pas embarqués : ils pourront être modifiés avant compilation et publication, comme prévu. Les repères nommés attendus sont eco5063-atm-sN-pM-start / -challenge et eco5063-atm-sN-end, avec M = 1, 2, 3. La reconnaissance des titres est le repli si aucun repère nommé n'est disponible. L'emplacement des défis et déclencheurs est calculé depuis les PDF, non depuis des coordonnées Astro.

Les trois gabarits Draw.io sont déjà dans diagram-templates. Les cartes sont à construire pendant les séances. Les guides tuteur importés ont été testés sur les versions de travail disponibles ; si une révision modifie les questions, mettre aussi à jour workbook-questions.js et la fonction panelQuestion de firestore.rules. Pour un changement de titres ou repères, modifier session-map.js et pdf-workbook-map.js. Pour les mots-clés et défis à surligner, pdf-workbook-annotations.js.

**Archives :** le catalogue JSON privé de 27 ressources ATM reste à constituer / valider après révision pédagogique. Le dépôt Astro a fourni le mécanisme d'import et de confidentialité, pas les ressources ATM. Le format d'import exige archiveMetadata et archiveResources, clés p1a1...p9a3. Métadonnées: label, description. Ressource: title, source, reading, url HTTPS. Ne déposer aucun catalogue privé ni correction dans GitHub.

## Vérifications avant première séance

- Connecter un tuteur et trois étudiants fictifs dans des profils navigateur distincts.
- Vérifier les phases et verrouillages, 3 équipes, attribution distincte des panneaux, visibilité des questions en phase 6, sauvegardes et droits par panneau.
- Importer les PDF finaux et vérifier le repérage sur chaque panneau, importer les guides, contrôler le rendu des cartes de référence.
- Tester imports privés, crédits/recherche, rotation des équipes, Draw.io cumulatif, export PDF et archivage, fermeture et réouverture.
- Vérifier le contraste en situation réelle (écrans et états connectés). La configuration et les tests Firebase complets restent à faire.

## État de cette version

Les fichiers JS ont été vérifiés syntaxiquement. Les trois guides ATM de travail ont été analysés avec succès (14, 13, 13 Q, 3 cartes de référence). Les règles de propriété des réponses ont été synchronisées. Les fichiers de gabarit sont XML valides. Le portail n'a pas été déployé et n'a pas été connecté à un projet réel. Ne pas utiliser en cours sans les vérifications ci-dessus.
