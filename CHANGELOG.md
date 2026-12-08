# Changelog

Toutes les évolutions notables de ce projet sont documentées ici.

Le format s'inspire de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), et le projet suit le [versionnement sémantique](https://semver.org/lang/fr/).

Chaque version correspond à une **mise en production** (tag `vX.Y.Z` + release GitHub). Voir [`docs/mise-en-production.md`](docs/mise-en-production.md).

Une ligne par paragraphe et par puce, sans retour à la ligne forcé : la section d'une version est copiée telle quelle dans sa release GitHub, qui rend chaque saut de ligne.

## [Non publié]

_Changements mergés sur `dev` (beta), pas encore en production._

Une version de maintenance, sans changement visible sur le site : les dernières failles connues des dépendances sont corrigées.

> Aucune migration. Aucune nouvelle variable d'environnement.

### Sécurité

- **Dépendances corrigées** : `minimatch` 11.0.12 (sévérité faible, les deux applications) et `ws` 8.23 (sévérité haute, outillage de test seulement, absent de la production).
- **Mises à jour** : image Node 22 des deux applications, `sharp` 0.35.6 pour le traitement des images, Mailpit 1.34 pour les environnements de développement.

## [1.18.0] - 2026-12-06

Les pages des conférences se lisent mieux après l'événement : le **Markdown des descriptions et des bios est mis en forme**, et une fois le vote fermé, le **replay et la description passent avant les avis**. Les dépendances sont mises à jour et les onze failles signalées par Dependabot en novembre sont corrigées.

> Aucune migration. Aucune nouvelle variable d'environnement.

### Ajouté

- **Markdown mis en forme** dans les descriptions de conférences et les bios des speakers : titres, listes, liens et blocs de code s'affichent comme tels, au lieu de leur syntaxe brute. Un texte simple garde ses retours à la ligne, le HTML reste affiché en texte, et les extraits des moteurs de recherche ne contiennent plus de syntaxe Markdown (#884).

### Modifié

- **Page d'une conférence après la clôture des avis** : le replay et la description passent avant les résultats du vote, qui restaient en haut de page (#887).

### Sécurité

- **Next.js 16.4.6** : corrige les sept failles de sévérité moyenne publiées sur Next 16 jusqu'à 16.4.4.
- **Dépendances indirectes corrigées** : `effect` 3.22 (ReDoS, sévérité haute, embarqué par la CLI Prisma), `cross-spawn` 7.1 (sévérité critique, sous Windows seulement), `minimatch` 11 et `@hono/node-server` 2.1 (transport du connecteur MCP).
- **Mises à jour mineures** du backend (better-auth 1.7.29, nodemailer, plugins Fastify…) et du frontend (next-intl, Tailwind, zxing-wasm…). Le lecteur de codes-barres servi aux iPhone suit la nouvelle version de zxing-wasm.

## [1.17.0] - 2026-11-24

L'accueil a de quoi montrer **dès le lendemain du DevFest** : en mode « Rendez-vous l'année prochaine », il remercie, affiche les chiffres clés de l'édition, renvoie vers ses conférences, ses speakers et les éditions précédentes, et annonce les replays jusqu'à ce que la moitié soient en ligne. L'import des adresses depuis Sessionize retrouve aussi un vrai bouton de choix du fichier.

> Aucune migration. Aucune nouvelle variable d'environnement. **Après le déploiement**, passer l'édition 2026 en « Rendez-vous l'année prochaine » dans l'admin : elle est encore en « Jour J ».

### Ajouté

- **Accueil complet dès le lendemain de l'événement** (mode « Rendez-vous l'année prochaine ») : les chiffres clés de l'édition dans le bandeau, les liens vers ses conférences, ses speakers et les éditions précédentes, « Les replays arrivent bientôt » tant que moins de la moitié des conférences ont leur vidéo, puis « Revoir les talks ». L'aftermovie et la galerie s'ajoutent quand leur lien est saisi, les actualités viennent de toutes les éditions, et le bandeau n'appelle plus au CFP ni aux sponsors (#872).

### Corrigé

- **Import des adresses depuis Sessionize** : le bouton de choix du fichier est visible ; seul un texte « Choisir un fichier » apparaissait (#871).

## [1.16.0] - 2026-11-22

Les avis du public partent aux speakers **en sachant qui les a déjà reçus** : l'onglet Avis suit l'envoi speaker par speaker, et les adresses manquantes se complètent depuis la fiche du speaker ou d'un coup depuis l'export Excel de Sessionize. La documentation de l'API s'affiche aussi en production, et la base est désormais sauvegardée chaque nuit, chiffrée, hors du serveur.

> **Deux migrations** : l'état d'envoi du récapitulatif des avis, speaker par speaker (#865), et l'identifiant Sessionize des speakers (#866). La première **supprime la colonne `Edition.feedbackRecapSentAt`** après en avoir tiré l'état des envois. Sauvegarder la base avant le déploiement : `sudo devfest-backup prod avant-v1.16.0`. Aucune nouvelle variable d'environnement. **Avant le premier envoi des avis après la mise en production**, relire le tableau de l'onglet Avis : la migration ne retrouve que le dernier envoi déjà fait, et seulement pour les speakers dont le lien n'était pas verrouillé ; les autres speakers déjà servis apparaissent « À envoyer ».

### Ajouté

- **Récapitulatif des avis suivi speaker par speaker** : l'onglet Avis de l'édition montre, pour chaque speaker qui a reçu des avis, son adresse et l'état de son envoi (envoyé le…, échec, à envoyer, sans adresse). Le bouton n'écrit qu'à ceux qui ne l'ont pas encore reçu, et chaque ligne peut renvoyer son récapitulatif (#865).
- **Adresse de contact d'un speaker dans sa fiche**, enregistrée sans rien envoyer : elle ne se saisissait qu'en envoyant le lien de modification (#865).
- **Adresses des speakers importées depuis Sessionize** : l'export Excel des sessions de Sessionize, déposé sur la page Import, complète les adresses vides sans toucher à celles déjà saisies ; l'API de Sessionize ne les donne pas (#866).

### Corrigé

- **La documentation de l'API (`/api/docs`) s'affiche en production** quand elle y est ouverte : la page restait blanche, ses scripts étaient cherchés à une mauvaise adresse (#864).

### Modifié

- **Sauvegardes de la base de production** chiffrées, copiées chaque nuit sur le Drive partagé du GDG, beta comprise ; procédure dans `docs/mise-en-production.md` (#678).

## [1.15.4] - 2026-11-18

Les étiquettes de l'écran Aide s'impriment aussi sur rouleau 8 × 5 cm, et chaque information y tient sur une seule ligne. Cette version porte aussi la 1.15.3, jamais déployée seule : les pages masquables des moteurs de recherche.

> **Une migration**, celle de la 1.15.3 (marqueur « masquée des moteurs » des pages, #854), additive. Sauvegarder la base avant le déploiement. Aucune nouvelle variable d'environnement.

### Ajouté

- **Rouleau d'étiquettes 8 × 5 cm** pour l'écran Aide, QR code à côté du texte (#713).

### Corrigé

- **Étiquettes de l'Aide** : prénom, nom et entreprise restent chacun sur une ligne (« Clémence » était coupé en deux), la taille se réduisant selon la largeur réelle du texte ; 2 mm de marge en plus sur chaque bord (#713).

## [1.15.3] - 2026-11-17

Une page de l'admin peut désormais rester en ligne pour qui a le lien tout en restant hors des moteurs de recherche.

> **Une migration**, additive : le marqueur « masquée des moteurs » des pages (#854). Sauvegarder la base avant le déploiement. Aucune nouvelle variable d'environnement.

### Ajouté

- **Pages masquées des moteurs de recherche** : une case sur la fiche d'une page de l'admin. La page reste accessible par son adresse, mais elle sort du plan du site et demande aux moteurs de ne pas l'indexer (`noindex, nofollow`) (#854).

## [1.15.2] - 2026-11-16

Correctif du PDF des badges en production : le fichier complet de l'édition se télécharge de nouveau, en A6 comme en A4, et le site reste réactif pendant sa génération.

> Aucune migration, aucune nouvelle variable d'environnement.

### Corrigé

- **PDF des badges en production** : le téléchargement de tous les badges échouait (« Le PDF n'a pas pu être généré ») parce que le relais du site coupait la requête au bout de 30 s, alors que le fichier de l'édition prend plus longtemps sur le serveur. Le délai passe à 2 minutes, un seul PDF est généré à la fois, et le reste du site, postes de l'accueil compris, continue de répondre pendant la génération (#849).

## [1.15.1] - 2026-11-16

Les derniers outils d'impression avant le jour J : les badges sortent aussi en **plaques A4 de 4 badges d'un même type**, le format attendu par l'imprimeur, avec des **badges vierges** par type pour le guichet spécial, un export **sans les pages de séparation**, et des **noms homogènes** sur les badges et les étiquettes (prénom avec majuscule initiale, nom en capitales). Le `schedule.xml` redevient valide pour les applis de conférence.

> Aucune migration, aucune nouvelle variable d'environnement. Après le déploiement, régler le nombre de badges vierges par type dans l'apparence des badges (1 au minimum), puis choisir le format A4 pour le fichier de l'imprimeur.

### Ajouté

- **Badges vierges** : un nombre de badges vierges par type de badge, réglé dans l'apparence des badges. Ils s'impriment à la fin du PDF, ou seuls par leur propre bouton, avec les fonds de leur type et rien d'autre (ni nom, ni QR code, ni numéro), pour le guichet spécial qui y colle une étiquette imprimée (#841).
- **Noms homogènes sur les badges et les étiquettes** : le prénom s'imprime avec une majuscule à chaque partie (« Jean-Pierre »), le nom tout en majuscules (« DE LA FONTAINE »), quelle que soit la saisie sur Billetweb ; rien n'est modifié dans les données (#843).
- **Plaques A4 pour l'imprimeur** : le PDF des badges, et celui des seuls vierges, sortent aussi en A4, en plaques de 4 badges d'un même type (recto, puis verso de la plaque), sans marge ni page de séparation, comme le fichier attendu par l'imprimeur. Participants puis sponsors dans l'ordre des numéros, puis les autres types par nom ; chaque type finit par ses vierges, complétés de 0 à 3 pour remplir sa dernière plaque. Au moins un badge vierge par type, en A6 comme en A4 (#846).
- **Badges sans séparateurs** : un second téléchargement du PDF des badges, sans les pages « Guichet / Présentoir » ni celles des types (#835).

### Corrigé

- **`schedule.xml`** : une conférence au slug trop court (« tbd ») rendait tout le fichier invalide pour les applis qui vérifient le format ; ce slug est désormais omis (#827).

## [1.15.0] - 2026-11-15

La version du jour J : l'**accueil des participants** arrive sur le site, de l'import des billets Billetweb jusqu'à la remise du badge, avec des postes Scan, Guichet et Aide qui s'ouvrent par un QR code et tiennent hors connexion, et les **sponsors scannent les badges** sur leur stand. Le programme s'ouvre aussi dans les **applis de conférence** comme Giggity, l'import Sessionize **laisse tranquilles les conférences saisies à la main**, et l'agent IA d'un administrateur peut **régler les badges** sans jamais toucher aux participants.

> **20 migrations**, sans perte pour les données existantes : elles créent les tables de l'accueil (participants, badges, étiquettes, accès, scans sponsors) et ajoutent des colonnes. Sauvegarder la base avant le déploiement. Aucune nouvelle variable d'environnement ; `SESSION_SECRET` signe désormais les QR codes des postes, le changer invalide ceux qui sont imprimés. Rien n'est écrit sur Billetweb (numéros de badge, compostage, synchronisation toutes les 5 minutes) tant que l'édition n'est pas reliée à son événement : c'est l'import des tarifs, dans l'onglet Billetterie, qui la relie. Après le déploiement, cocher « Saisie à la main, hors Sessionize » sur chaque conférence ajoutée à la main, avant le prochain import Sessionize.

### Ajouté

- **Accueil du jour J** (`/arrivees`) : import des participants depuis Billetweb, synchronisé toutes les 5 minutes, et purge des données des participants au bout de 18 mois (#638, #800).
- **Badges** : numérotation par guichet et par présentoir, PDF d'impression recto verso aux six types de badge (Participant, Sponsor, Staff, Speaker, Bénévole, Prestataire), aperçu sur des personnes fictives, gel avant impression et numéro écrit dans le billet Billetweb (#639, #749, #774).
- **Postes Scan, Guichet et Aide**, ouverts par un QR code sans compte, avec un suivi en temps réel des badges scannés et remis et un mode dégradé hors connexion. Le Scan composte le billet sur Billetweb et sait annuler un scan ; le Guichet range les badges en À chercher, Prêt, Distribué ; l'Aide retrouve une personne et imprime une étiquette modifiable ou libre sur la Zebra, en confirmant chaque action (#640-#645, #713, #775, #797, #801, #826).
- **Billetterie reliée à son événement Billetweb** : l'import met les tarifs à jour en place et distingue les tarifs hors flux (Speaker, Bénévole, Staff, Prestataire) (#637).
- **Scan des badges sur les stands** dans l'espace partenaire : liste des contacts scannés, export CSV et note sur chaque contact (#813, #815).
- **Conférences saisies à la main** : une case sur la fiche, une colonne et un filtre « Origine » dans la liste. L'import Sessionize ne modifie plus ces conférences, ignore une session Sessionize du même titre en le disant dans son rapport, et ne les compte plus parmi les absents de Sessionize (#828).
- **Programme dans les applis de conférence** : le programme est publié au format standard `schedule.xml` (celui de frab et pretalx, validé contre le schéma du c3voc), et le menu Exporter du programme propose « Ouvrir dans Giggity » pour l'avoir sur Android, hors connexion, avec favoris et rappels (#827).
- **Agents IA et badges** : l'agent d'un administrateur peut régler les badges du jour J (guichets, présentoirs, design, type de badge de chaque tarif, aperçu). Il reste refusé sur les participants, les vrais badges, la numérotation, l'écriture Billetweb, la réinitialisation et les accès, avec un message qui dit pourquoi (#830).

## [1.14.0] - 2026-11-11

Dernière version de fonctionnalités avant le DevFest : la billetterie affiche un **compte à rebours jusqu'à la fin des inscriptions** et se ferme seule à l'heure dite, les **keynotes ressortent** dans tout le programme, les **avis du public** s'affichent dès le premier vote et la zone de vote annonce son heure d'ouverture. Côté admin, on peut **copier un lien d'invitation** à envoyer soi-même, l'éditeur de texte permet enfin de **relire et corriger un lien**, et un champ facultatif vidé est bien enregistré vide.

> **Une migration** : la date de fin des inscriptions de l'édition (#822). Sauvegarder la base avant le déploiement. Aucune nouvelle variable d'environnement. Après le déploiement, relancer l'import des tarifs Billetweb depuis l'admin pour que les boutons de la billetterie prennent l'adresse courte de l'événement (#798), puis saisir la date de fin des inscriptions dans l'onglet Billetterie de l'édition : Billetweb ne la fournit pas.

### Ajouté

- **Fin des inscriptions** : compte à rebours au-dessus des billets, sur l'accueil et la billetterie, puis billets grisés « Inscriptions closes » à l'heure dite, sans recharger la page. La date se saisit dans l'onglet Billetterie de l'édition ; l'import Billetweb la reprend quand l'événement la fournit (#822).
- **Keynotes mises en avant** partout où une conférence est listée : grille et agenda mobile du programme, liste des conférences, fiche et impression, avec un badge « ★ Keynote » et une carte en terre cuite sur fond crème, aux couleurs du DevFest (#808).
- **Avis du public visibles dès le premier vote**, par tout visiteur, pendant et après le vote ; les messages laissés aux speakers ne sont jamais publics (#803).
- **Zone d'avis affichée grisée avant son ouverture**, avec l'heure d'ouverture : le vote d'une session ouvre dix minutes avant sa fin et la page bascule seule à l'heure dite (#809).
- **Copier le lien d'invitation** d'un contact sponsor ou d'un membre de l'équipe qui ne s'est jamais connecté, sans renvoyer d'e-mail (#799).

### Corrigé

- **Liens de la billetterie** vers l'adresse courte de l'événement Billetweb au lieu de `shop.php` (#798).
- **Éditeur de texte** : le bouton « Lien » montre et modifie l'adresse d'un lien posé au lieu de le supprimer (#805).
- **Invitation sponsor** : l'e-mail ne mentionne plus l'équipe du stand (#804).
- **Une valeur que la base refuse** (un octet nul dans une adresse) reste une erreur 400 avec Prisma 7.10, au lieu d'une erreur 500 qui alerte l'équipe (#811).
- **Admin : un champ facultatif vidé est enregistré vide** (société d'un speaker, extrait d'un article, site d'un sponsor…) au lieu de garder l'ancienne valeur (#817).

### Modifié

- **Dépendances mises à jour** dans leurs versions mineures et correctives (frontend, backend, actions GitHub, Mailpit), dont Prisma 7.10. Les mises à jour majeures sont reportées après l'événement.

## [1.13.1] - 2026-11-03

Correctif : la page des **offres d'emploi des partenaires** répondait une erreur à chaque visite depuis la version 1.12.1.

> Aucune migration. Aucune nouvelle variable d'environnement.

### Corrigé

- **La page des offres d'emploi des partenaires s'affiche de nouveau** : elle répondait une erreur 500 depuis que les pages publiques sont servies du cache (1.12.1). Un test vérifie désormais l'ordre des appels dans toutes les pages publiques (#791).

## [1.13.0] - 2026-11-03

Le site se prépare au jour J : une conférence peut être **annulée** sans disparaître, sa fiche donne **l'heure et la salle**, et les partenaires (graphiste, régie) disposent d'une **vue brute du programme** à copier-coller. Le formulaire de contact met en **quarantaine les messages de phishing** au lieu de les relayer, et la médiathèque de l'admin se **recherche par nom, texte alternatif ou tag**.

Cette version clôt aussi le lot de **sécurité et de données personnelles** de l'audit interne : jetons de lien stockés hachés, inscription qui ne révèle plus si une adresse a un compte, messages de contact anonymisés au bout d'un an et masqués dans l'historique.

> Six migrations. **Sauvegarde de la base obligatoire avant déploiement** : deux d'entre elles sont irréversibles. `hash_link_tokens` remplace les jetons des liens speaker et des invitations sponsor par leur empreinte SHA-256 (les liens déjà envoyés restent valables) ; `mask_contact_message_audit` efface les valeurs des messages de contact et les IP de l'historique. Les autres : statuts `TalkStatus` et `SpeakerEditionStatus` (conversion un pour un de Brouillon / Publié), comptes ADMIN et sponsors invités marqués vérifiés, colonnes de quarantaine sur `ContactMessage`, tables des invités sponsors (fonctionnalité en sommeil). Nouvelle variable facultative `SPONSOR_GUESTS_ENABLED`, à **ne pas** poser en 2026. Au premier passage de la tâche quotidienne (3 h 30), les messages de contact de plus d'un an sont anonymisés. Un compte sans adresse vérifiée ne se connecte plus par mot de passe : il passe par le lien magique.

### Ajouté

- **Conférence annulée et speaker retiré**, distincts du brouillon : ils disparaissent du site comme un brouillon, mais l'admin les marque « Annulé » / « Retiré », pour qu'on ne les republie pas par erreur (#726).
- **Fiche conférence avec le jour, l'heure, la salle et les salles de retransmission** (#717).
- **Programme brut pour les partenaires**, par salle ou par horaire, sans mise en forme, accessible depuis le tableau de bord (#755).
- **Quarantaine des messages suspects du formulaire de contact** : un message qui ressemble à du phishing est enregistré mais rien ne part (ni e-mail, ni confirmation, ni webhook) tant qu'un organisateur ne l'a pas libéré ; une alerte sans contenu peut prévenir l'équipe sur Slack (#767).
- **Recherche dans la médiathèque** de l'admin et dans les sélecteurs d'image et de document : par nom de fichier ou par ce qui l'utilise (un sponsor, un speaker), et sur demande par texte alternatif ou par tag, sans tenir compte des majuscules ni des accents (#768).
- **Position du lieu sur une carte** dans l'admin, pour placer l'épingle à la main.

### Corrigé

- **Photo ou logo saisis par URL** : l'image est importée dans la médiathèque au lieu d'enregistrer l'adresse d'un site tiers (#687).
- **Renommer un niveau de sponsoring** met à jour l'édition en cours, pas seulement les suivantes (#693).
- **Une année non numérique dans l'adresse d'une édition** répond une page 404 au lieu d'une erreur 500 (#703), de même qu'un format inconnu sur la page des replays (#752).
- **Favicon du DevFest** à la place de celui du framework (#709).
- **L'URL du webhook d'alerte** saisie dans les paramètres s'enregistre enfin (#769).

### Sécurité

- **Jetons des liens speaker et des invitations sponsor stockés hachés** : une fuite de la base ne donne plus accès aux fiches (#672).
- **Inscription** : même réponse que l'adresse ait un compte ou non, connexion par mot de passe réservée aux adresses vérifiées (#673), et une adresse `ADMIN_EMAILS` doit prouver sa boîte avant d'obtenir un compte (#674).
- **Fichiers déposés servis avec des en-têtes de défense en profondeur** (#671).
- **La limite de débit de la connexion lit la même adresse IP que le reste de l'API** (#688).
- **Audit des dépendances vulnérables** dans la CI et avant chaque mise en production (#695) ; Dependabot, image Node épinglée, Mailpit à la place de MailHog (#679).
- **Script de sauvegarde de la base de production** chiffrée, tournante et copiée hors du serveur, à installer sur le serveur (#678).

### Données personnelles

- **Messages de contact et messages libres des avis anonymisés au bout d'un an**, par une tâche quotidienne (#666).
- **L'historique ne copie plus le contenu des messages de contact** ni l'IP de l'expéditeur, y compris pour les lignes déjà écrites (#665).
- **Usage de Gemini en free tier documenté** : ce qui lui est envoyé, et ce qui ne doit jamais l'être (#668).

## [1.12.1] - 2026-10-25

Le site tient la charge de l'événement : les **pages publiques sont rendues une fois puis servies du cache**, au lieu d'être recalculées à chaque visite. Mesuré sur la beta : environ 50 pages par seconde, et un temps de réponse médian de 0,16 s avec 100 visiteurs simultanés.

> Aucune migration. Aucune nouvelle variable d'environnement en production. Passer du site public à l'admin, à l'espace sponsor ou à `/connect` recharge désormais la page (les adresses ne changent pas).

### Modifié

- **Une keynote seule sur son créneau occupe toute la largeur de la grille du programme**, au lieu d'apparaître dans sa salle et ses salles de retransmission avec des cases vides partout ailleurs. Sa carte nomme les salles (#716).
- **Pages publiques servies du cache** : chaque page est calculée à sa première visite, puis resservie jusqu'à la prochaine modification depuis l'admin (#700).
- **Healthchecks des conteneurs espacés à 30 s**, pour alléger la charge du serveur au repos sans ralentir les déploiements (#704).
- **Gel des fonctionnalités en production à partir de J-3** avant le DevFest, au lieu de J-1 (procédure de mise en production).
- Scénarios de **test de charge** (k6) pour la beta et `dev-j`, avec un garde-fou qui empêche de viser la production.

### Corrigé

- **Les adresses inexistantes répondent une vraie page 404**, sans encombrer le disque du serveur (#700).

### Sécurité

- **Dépendances mises à jour** contre les alertes Dependabot, dont `@fastify/static` 10 qui sert les fichiers uploadés. Trois alertes de gravité moyenne restent ouvertes : deux visent du code que le site n'appelle pas, la troisième demande de migrer l'éditeur de texte de l'admin.

## [1.12.0] - 2026-10-18

L'équipe se présente enfin sur le site : une **page Équipe** liste les organisateurs, et un **hall of fame** retrace toutes les entreprises partenaires depuis 2016. Chaque conférence de l'édition en cours n'a plus **qu'une seule page**, avec son replay, et les sponsors comme les conférences disposent de **visuels à partager** sur les réseaux.

Le back-office gagne en confort : **aperçu des brouillons** sur le site, passage **Brouillon / Publié** explicite, gestion des **offres d'emploi** des sponsors, **import d'un fichier depuis une URL** et **tags de la médiathèque**. Cette version embarque aussi un **durcissement de sécurité** issu d'un audit interne, et la mise à jour des dépendances qui l'accompagne.

> Trois migrations, **toutes additives** : `SponsorJobOffer.deletedAt` (corbeille des offres d'emploi), tables `TeamMember` et `TeamMemberEdition` (page Équipe), tables `FileTag` et `_FileMetadataToFileTag` (tags de la médiathèque). **Sauvegarde de la base recommandée avant déploiement.** Le backend refuse désormais de démarrer hors local si un secret vaut encore un exemple `change-me…`. Nouvelle variable `INTERNAL_API_SECRET`, à poser sur chaque environnement ; `TRUST_PROXY_HOPS` vaut `1` par défaut dans le compose. Les liens magiques envoyés juste avant le déploiement ne fonctionneront plus.

### Ajouté

- **Page Équipe** : les organisateurs de l'édition, par ordre alphabétique, administrables depuis le back-office (#110).
- **Hall of fame des sponsors** : toutes les entreprises partenaires depuis 2016, triées par nom ou par nombre de participations, filtrables par année avec le logo et le niveau de l'époque (#611).
- **Visuels à partager** pour les sponsors et les conférences, téléchargeables depuis l'admin (#116).
- **Aperçu des brouillons** : un speaker, une conférence ou un sponsor non publié se consulte sur le site depuis l'admin (#618).
- **Saisie du replay YouTube** d'une conférence dans l'admin (#636).
- **Offres d'emploi des sponsors gérées depuis le back-office** (#609).
- **Panneau de consultation** sur les lignes des listes de l'admin (#484).
- **Gestion des tags d'articles** : renommer, fusionner, supprimer (#376).
- **Image collée ou déposée** directement dans l'éditeur d'articles (#377).
- **Menu public réordonnable** par glisser-déposer (#606).
- **Import d'un fichier depuis une URL** dans la médiathèque et le sélecteur d'image (#617).
- **Tags de la médiathèque** : classer les fichiers par sujet et filtrer par tag (#373).
- **Lien vers le code source** du site en pied de page (#607).

### Corrigé

- **Conférences** : un speaker publié pouvait manquer sur la page d'une conférence, et deux pages divergeaient pour la même conférence ; il n'y a plus qu'une page par conférence de l'édition en cours (#633).
- **Cache** : un import Sessionize met à jour tout le site (#627), et toute modification d'un speaker ou d'une conférence rafraîchit les pages qui l'affichent.
- **Espace partenaire** : une description trop longue indique la limite au lieu d'être refusée sans explication (#610).
- **Sponsors** : un « & » ne s'affiche plus « &amp; » dans une description en texte simple (#661).
- **Corbeille** : la purge des éléments expirés tourne désormais chaque jour (#664).

### Modifié

- **Durcissement de sécurité** issu d'un audit interne : contrôle des fichiers déposés, validation des formulaires publics, sessions et clés d'API, appels sortants, en-têtes et configuration du déploiement (#658).
- **Formulaire de demande de brochure** : une confirmation par heure et par adresse, et trois demandes par heure et par adresse IP (#662).
- **Limitation de débit** : l'adresse du visiteur est lue derrière un nombre fixe de proxys (#663), et les appels du site lui-même au backend ne partagent plus le budget des visiteurs (#689).
- **Dépendances** : Next.js 16.4, sharp 0.35, nodemailer 10, éditeur Tiptap 2.27.
- **Back-office** : listes qui grandissent paginées (#416), libellés, retours et états vides harmonisés (#415), contrôle Brouillon / Publié explicite avec confirmation à la dépublication (#632).
- **Performance** : la feuille de style des icônes est intégrée au lieu de bloquer le rendu (#479).
- **Tests** : suite backend stabilisée (#555, #681).

## [1.11.0] - 2026-10-12

Le site se prépare pour le jour J. La page d'accueil **suit le calendrier de l'événement** : « Dernier mois » pousse la billetterie avec un compte à rebours, « Dernière semaine » invite à préparer son programme, « Jour J » met en avant le programme du jour, et ces bascules se font **toutes seules à minuit** le jour venu. Le public peut **donner son avis sur chaque session**, et les speakers retrouvent les résultats dans leur espace.

Côté contenu, le site gagne une **FAQ**, une **galerie photos par édition** et une **frise des éditions** ; côté back-office, les listes de speakers, conférences et sponsors deviennent **paginées, filtrables et triables**.

> Huit migrations, **toutes additives** : trois tables (`TalkFeedback`, `FaqItem`, `EditionPhoto`), trois colonnes (`Edition.feedbackTestMode`, `Edition.feedbackRecapSentAt`, `ScheduleEntry.sessionizeId`) et trois valeurs du statut d'édition (`TICKETING`, `PROGRAMME`, `EVENT_DAY`). Une valeur de statut ne se retire pas : un retour à 1.10.1 après une bascule automatique exige de restaurer la sauvegarde. **Sauvegarde de la base obligatoire avant déploiement.**

### Ajouté

- **Statut « Dernier mois »** : l'accueil met la billetterie en avant (« Prendre mon billet », ou « Complet »), avec un compte à rebours, et retire l'appel aux sponsors (#576).
- **Statuts « Dernière semaine » et « Jour J »** : l'accueil invite à préparer son programme, puis montre le programme du jour ; l'en-tête propose « Programme » (#577).
- **Bascule automatique du statut** à minuit (heure de Paris) un mois, une semaine puis le jour même de l'événement, uniquement le jour du déclenchement : un retour à la main reste possible (#585).
- **Bouton « Prochain créneau »** sur le programme le jour de l'événement, qui fait défiler jusqu'au créneau suivant (#575).
- **Avis du public sur les sessions** : vote sur la page de la conférence, tendance affichée, message privé au speaker (#564).
- **Résultats des avis** dans l'espace speaker et dans l'admin (#565), **mode test** activable avant le jour J et effacé ensuite (#566), **récapitulatif envoyé aux speakers** par un administrateur (#567).
- **FAQ** éditable dans l'admin, classée par thème, publiée sur `/faq` en français et en anglais (#111).
- **Galerie photos par édition**, choisie dans la médiathèque et ordonnée à la main, avec une visionneuse (#112).
- **Frise des éditions** sur `/editions`, avec le lieu de chaque année et les années sans édition (#104).
- **Import Sessionize** : pauses, repas, keynotes et after sont repris dans le planning, et un créneau saisi à la main est reconnu plutôt que dupliqué (#546).
- **Listes admin paginées, filtrées et triées par l'API** : speakers (photo, bio ou e-mail manquant, état du lien de modification), conférences, sponsors (état des contacts, offres d'emploi) (#572, #573, #574).
- **Mettre à la corbeille depuis la fiche** d'une conférence, d'un speaker, d'un sponsor, d'un article ou d'une offre (#599).
- **Une image peut porter un lien** dans l'éditeur riche : logos de partenaires cliquables (#490).
- **Offres d'emploi partenaires** : une liste compacte et une page par annonce (#556).

### Corrigé

- **Les visuels des speakers se génèrent de nouveau** : le visuel à partager et l'aperçu de chaque fiche speaker sur les réseaux répondaient en erreur pour tous les speakers (#600).
- **Les titres des pages de contenu** (H2, H3), du code de conduite et des mentions légales s'affichent en titres et non plus en texte courant (#490).
- **Admin lieux** : une salle se modifie après sa création (#554).
- **Admin** : la page défile, plus le menu, ce qui rend captures et impression possibles (#547).
- **Accueil** : le séparateur « • » ne reste plus seul en fin de ligne (#558) ; **page Lieu** : transports et parking retrouvent puces et espacements (#559).

### Modifié

- **Titres de pages** revus pour le référencement, d'après une table de mots-clés cibles documentée (#383).
- **Back-office et espace partenaire en français**, par décision documentée (#342).
- La liste des speakers de l'admin ne transmet plus le jeton du lien de modification, ni celle des sponsors le jeton d'invitation.

## [1.10.1] - 2026-10-07

Correctif de la grille du programme sous Firefox. Aucune migration.

### Corrigé

- **La grille du programme s'affiche de nouveau correctement sous Firefox** : les lignes horaires s'écrasaient et les sessions se chevauchaient. Chrome et Safari n'étaient pas touchés (#550).

## [1.10.0] - 2026-10-06

Le **programme se construit désormais depuis Sessionize sans retouche** : l'import place chaque session dans sa salle et sur son créneau, se relance d'un clic, et signale ce qui a disparu de Sessionize sans rien supprimer. L'admin garde aussi la **trace de chaque modification** — qui, quand, par quel canal — et le site devient utilisable par un **agent IA**, connecté avec les droits de la personne qui l'autorise.

Le reste de la version renforce les droits (l'équipe lit les éditions, seuls les administrateurs les modifient), rend la saisie plus confortable pour les éditeurs, et ajoute le balisage qui permet à Google de présenter les conférences et les replays.

> Six migrations. **Une est destructive** : `drop_sponsor_contact_edit_token` supprime trois colonnes de `SponsorContact` (`editToken`, `editLinkLocked`, `editTokenSentAt`), inutilisées depuis la arrivée de l'espace partenaire en 1.7.0. `verify_invited_sponsor_emails` marque vérifiée l'adresse des contacts sponsor qui ont accepté leur invitation. Les quatre autres sont additives (`audit_log`, `mcp_oauth_provider`, `sessionize_rooms`, `edition_sessionize_api_url`). **Sauvegarde de la base obligatoire avant déploiement.**

### Ajouté

- **Créneaux et salles importés depuis Sessionize** : chaque salle Sessionize est associée une fois par édition à une salle du lieu, et un réimport replace créneau et salle de chaque session, même déplacée à la main (#519).
- **Ce qui a disparu de Sessionize est signalé** à l'import, sessions comme speakers, avec leur statut : rien n'est modifié, l'éditeur décide de dépublier ou de mettre à la corbeille (#509).
- **Le lien Sessionize est enregistré par édition** : on relance l'import d'un clic, sans le recoller (#529).
- **Historique des modifications** : qui a changé quoi, quand, et par quel canal (admin, import, API, agent), avec l'avant et l'après de chaque champ (#513).
- **Connecteur pour agents IA** : un agent comme Claude se connecte au site et agit avec les droits du compte qui l'a autorisé, chaque action étant tracée dans l'historique. Les agents connectés se révoquent depuis son profil (#514).
- **Choix des speakers d'une conférence par recherche** : on tape un nom ou une entreprise, accents ignorés, au lieu de cocher dans une longue liste (#508).
- **Coller une image** (Ctrl+V) dans le sélecteur d'image ou de fichier (#372).
- **La médiathèque dit qui utilise chaque fichier** et propose un onglet « Non utilisés » (#483).
- **Tableaux de l'admin triables et filtrables**, à commencer par les sponsors par statut (#498), avec des actions en boutons icône nommés pour les lecteurs d'écran (#499).
- **Espace partenaire** : le compte connecté est affiché, avec une page « Mon compte » (#411) ; l'e-mail d'invitation explique à quoi sert l'espace (#505).
- **Balisage Google des conférences et des replays** : `Event` sur les fiches conférence, `VideoObject` sur les replays (#382).

### Corrigé

- **L'équipe peut lire les éditions et les lieux** dont ses écrans ont besoin ; leur modification reste réservée aux administrateurs (#530).
- **Les offres de sponsoring ne sont plus modifiables par un éditeur** (#521), ni les messages et catégories de contact restaurables depuis la corbeille (#522).
- **Le lien de modification d'un speaker mis à la corbeille ne fonctionne plus** (#523).
- **Invitations d'équipe sponsor validées et limitées** : une adresse invalide est refusée avec un message clair au lieu d'une erreur serveur (#524).
- **Les contacts sponsor n'apparaissent plus comme « Éditeur »** dans la liste des utilisateurs, et leur rôle n'est plus modifiable (#500).
- **L'API publique répond sur le site** pour les articles, pages, tags, catégories, réglages et offres d'emploi, au lieu d'une page 404 (#494).
- **La description automatique fonctionne pour les images SVG**, la plupart des logos (#504).
- **Ajouter une salle à un lieu ne ramène plus en haut de page** (#533).
- **Les écrans de détail de l'admin utilisent toute la largeur** (#410).
- **Le premier élément d'un sous-menu mène à la page de la rubrique**, avec l'année quand c'est le programme ou les speakers (#506).
- **Les liens vers Billetweb portent le suivi `?src=site`** à l'import des tarifs : un réimport est nécessaire pour les tarifs déjà en base (#507).
- **Perf** : logo de l'en-tête chargé d'emblée (#475), tailles et qualités d'image ajustées, environ 70 ko de moins sur l'accueil (#480).

### Modifié

- **Colonnes du lien anonyme sponsor supprimées** de la base, et la route qui le verrouillait retirée (#404).
- **better-auth passe en 1.7**.

## [1.9.0] - 2026-09-30

Les **pages de contenu deviennent gérables de bout en bout depuis l'admin** : on peut en écrire une à l'avance en brouillon, la publier au bon moment, la placer dans le menu ou le pied de page, et la retirer. Jusqu'ici, une page créée était en ligne dès l'enregistrement, impossible à dépublier ou à supprimer, et introuvable pour qui n'en connaissait pas l'adresse.

Le reste de la version est une passe de performance mobile sur la page d'accueil, et une série de correctifs qui évitent de casser ce qui est déjà en ligne : une image supprimée alors qu'une page l'affiche, un texte d'origine écrasé par une traduction automatique.

> Deux migrations, **toutes deux additives** (`content_page_publication`, `content_page_navigation`) : quatre colonnes et un index sur `ContentPage`. Les pages existantes sont marquées **publiées** par la migration, pour que le code de conduite, les mentions légales et les pages déjà créées restent en ligne. Sauvegarde de la base recommandée avant déploiement, comme pour toute migration.

### Ajouté

- **Brouillon et publication des pages de contenu** : une nouvelle page est un brouillon, invisible du public jusqu'à sa publication. Une page peut être dépubliée ou mise à la corbeille, et son adresse redevient disponible. Le code de conduite et les mentions légales, liés depuis chaque pied de page, ne peuvent être ni dépubliés ni supprimés (#419).
- **Une page de contenu peut être placée dans le menu principal ou dans le pied de page**, à la suite des entrées du site et dans l'ordre choisi (#420).
- **Le Hall of Replays dans le menu principal** : sous « Conférences » ou « Programme » selon l'état de l'édition, et seul au premier niveau entre deux éditions, quand ce sont les archives que le site a à montrer (#489).

### Corrigé

- **Liens partenaires qualifiés `rel="sponsored"`**, comme Google le demande pour un lien lié à une contrepartie : site, réseaux sociaux, liens de la description et offres d'emploi, sur la fiche sponsor et la page des offres. Les liens des articles et des pages ne sont pas concernés (#495).
- **Un fichier encore affiché ne peut plus être supprimé de la médiathèque** : photo de speaker, logo figé d'une édition passée, logo du site… Le refus dit ce qui utilise le fichier (#486).
- **Le badge « traduction automatique » ne s'affiche plus sur un texte français d'origine**, et l'admin prévient avant qu'une traduction écrase un texte écrit à la main (#488).
- **Image principale de l'accueil de nouveau prioritaire** : elle partait en priorité basse et l'image du carrousel, sous le pli, se préchargeait devant elle (#473).
- **Vignette YouTube servie par le site** : 23 ko au lieu de 80, et plus aucun appel à Google avant qu'on clique sur la vidéo (#474).
- **Plus de préchargement de la page sur laquelle on se trouve déjà** depuis les liens de l'en-tête (#476).
- **Le premier écran ne bouge plus quand la police arrive** : la police de la marque est prise si elle est prête à temps, sinon la page garde la police système pour ce chargement plutôt que de tout décaler (#481).

## [1.8.0] - 2026-08-25

Le **programme du DevFest devient consultable** : une grille horaire par salle et par créneau, des favoris qu'on retrouve d'une visite à l'autre, et l'export de sa sélection vers son agenda ou sur papier. Pour y arriver, le lieu cesse d'être sept colonnes recopiées sur chaque édition pour devenir une **entité partagée**, avec ses salles.

Le reste de la version est une passe SEO sur les titres, les balises sociales et le sitemap — plusieurs de ces défauts étaient visibles en production depuis plusieurs semaines.

> ⚠️ **Cette version contient une migration destructrice** (`programme_venue_rooms`) : les sept colonnes `venue*` quittent `Edition` pour une entité `Venue`, et `Talk.room` devient une relation vers `Room`, avant que les colonnes d'origine soient supprimées. Sauvegarde de la base obligatoire avant déploiement.
>
> Le **contrat de l'API publique ne change pas** : la sérialisation aplatit la relation et rend exactement la même charge utile. Aucune page publique n'a été touchée.

### Ajouté

- **Grille horaire publique** : les sessions par salle et par créneau, avec la vue agenda en repli sur mobile. La grille desktop tient huit salles de front, et l'en-tête des salles reste visible au défilement (#106, #441, #455).
- **Favoris de sessions** : on marque ce qu'on veut voir, la sélection se rejoue par l'URL et se retrouve sur le même navigateur sans avoir gardé le lien (#442, #461).
- **Export de son programme** vers Google Agenda, Outlook ou un fichier `.ics`, et un rendu d'impression pensé pour le papier plutôt que pour l'écran (#108, #443, #449).
- **Modèle Lieu / Salle / entrée hors-session** : un lieu est réutilisable d'une édition à l'autre, une salle porte sa capacité et son rang dans la grille, et les pauses, déjeuners et soirées ont enfin leur place — le programme d'une journée n'est pas fait que de conférences (#105).
- **Écrans d'administration des lieux et des salles**, et la saisie de la salle et des horaires sur la fiche d'une conférence (#105).

### Modifié

- **Une barre de contrôles unique sur le programme** : filtrer d'un côté, agir de l'autre. Les filtres sont repliés par défaut, le menu Exporter annonce ce qu'il exporte, et il reste atteignable sur mobile (#448, #459, #460).
- **Les keynotes sont des conférences**, plus des bandes qui traversent la grille : elles ont un titre, un orateur et une fiche comme les autres (#456).
- **Carte de session allégée**, avec la photo de l'orateur cliquable directement depuis la grille (#457, #463).
- **Un fichier garde le nom qu'il avait à l'envoi** au lieu d'un identifiant opaque : ce qui est téléchargé depuis le site est reconnaissable (#378).

### Corrigé

- **Six conférences répondaient 500** : `maxParamLength` de Fastify plafonne les paramètres de route à 100 caractères et refusait les slugs plus longs, dans le routeur, avant tout gestionnaire (#467).
- **Un quart du sitemap était un doublon** : chaque conférence y figurait dans les deux langues alors qu'elle n'a été donnée que dans une. Elle est désormais canonique dans sa langue, l'autre version pointant vers elle (#468).
- **Les 60 anciennes URL `/sponsor/<slug>` répondaient 200** au lieu de 404, et les espaces privés étaient atteignables (#466).
- **Balises sociales** : `og:image` et `twitter:image` divergeaient, `og:url` était absent et le `x-default` contredisait le HTML. Un seul constructeur les produit maintenant, et l'image Open Graph fait 1200×630 au lieu de 600×271 — LinkedIn l'ignorait (#384, #235).
- **Titres et descriptions** : l'accueil n'avait pas de métadonnées, `/replays` doublait la marque, les pages de tag n'avaient pas de nom, et six descriptions françaises étaient trop courtes pour être affichées entières (#381).
- **Les images du JSON-LD `Person` étaient relatives** là où Google attend une URL absolue (#465).
- **Ouvrir un PDF déposé dans les fichiers renvoyait 429** : les fichiers statiques partageaient le budget de limitation d'appels de l'API (#469).
- **Une session à cheval sur plusieurs créneaux ne s'affichait que sur le premier** (#462).
- **Le manifeste déclarait des icônes 192 et 512** pour un fichier de 96×96, figé au build (#432).
- **Espace partenaire et éditeur d'articles** : les messages d'erreur et de succès n'étaient pas annoncés aux lecteurs d'écran, et l'échec d'une traduction passait inaperçu — WCAG 2.1 AA (#427, #434).
- **Le retour d'une action en admin s'affichait hors du champ visible**, donc jamais lu (#453).
- **Le niveau et le logo d'une participation passée n'étaient éditables nulle part** depuis la refonte du modèle sponsor (#429).
- **Environnement de développement** : `seed-dev` n'appliquait jamais les mots de passe documentés sur une base neuve, et ne réparait pas les coordonnées du lieu, ce qui laissait `/fr/lieu` en 404 en local (#433, #452).

## [1.7.0] - 2026-08-20

Après le speaker en 1.6.0, c'est au tour du **sponsor de devenir une entreprise suivie d'année en année** plutôt qu'une ligne recréée à chaque édition. Dans la foulée, le lien de modification anonyme laisse place à un **espace partenaire avec compte** : une entreprise gère sa fiche, son équipe et ses offres d'emploi depuis un accès nominatif.

> ⚠️ **Cette version contient une migration destructrice** (`sponsor_identity`) : onze colonnes quittent `Sponsor` pour `EditionSponsor` avant d'être supprimées, et le slug d'un sponsor devient unique **globalement** au lieu de l'être par édition. Sauvegarde de la base obligatoire avant déploiement.

### Modifié

- **Un sponsor est une entreprise, plus une ligne par édition** : `Sponsor` porte l'identité (nom, slug, description, site) et `EditionSponsor` la participation à une année, avec son niveau, son statut de publication et son kit com. Une entreprise présente sur plusieurs éditions n'existe plus qu'une fois (#123, #129, #130, #131, #132).
- **Le logo et le libellé de niveau sont figés sur la participation** : ce qu'une édition a affiché reste ce qu'elle affiche. Changer le logo d'une entreprise en 2027 ne repeint plus le mur de 2026 (#375).
- **Fiche sponsor découpée en onglets** dans l'admin : l'écran unique était devenu trop long pour être utilisable (#393).
- **Plaquette servie dans la langue du demandeur**, au lieu du seul français (#401).
- **Instructions de l'agent** : erreurs factuelles corrigées et contexte permanent allégé (#399).

### Ajouté

- **Espace partenaire** : une entreprise reçoit une invitation depuis le back-office, se connecte par email, Google ou GitHub, gère son équipe avec des rôles par entreprise, met à jour sa fiche, publie ses offres d'emploi et dépose ses fichiers. Il remplace le lien `/edit/<token>` anonyme pour les sponsors — les speakers gardent le leur (#362).
- **Sponsors des éditions passées** : la page d'une édition révolue affiche le mur de sponsors de son année, avec les logos et les niveaux de l'époque (#370).
- **Rattacher un sponsor existant à une édition** depuis la fiche sponsor comme depuis l'édition, au lieu de recréer une entreprise (#389).
- **Hall of fame accessible depuis le menu**, sous « Conférenciers », et plus seulement depuis le pied de page (#369).
- **Pages de contenu créées en admin servies sur `/[slug]`** (#421 — déjà en production, livré par un correctif direct sur `main` entre deux versions).

### Corrigé

- **Le sitemap était servi vide après chaque déploiement** : il était prérendu au build, sans backend joignable, et ce résultat tronqué restait servi pendant des heures. Mesuré en bêta : 28 URL au lieu de 1310 (#426).
- **Le sitemap ignorait les conférences et les sponsors** (#379).
- **Un enregistrement perdu en réseau s'affichait comme réussi** : une requête qui n'atteint jamais le backend remonte en `status 0`, que le test `>= 400` laissait passer pour un succès. Six écrans admin étaient concernés (#428).
- **Même défaut sur les pages, éditions, articles et fichiers** (#412).
- **Aucune confirmation après l'enregistrement d'un sponsor** (#394).
- **Le filtre par édition de la liste sponsors ignorait les années passées** (#395).
- **Les messages d'erreur n'étaient pas annoncés aux lecteurs d'écran** — WCAG 2.1 AA (#413).
- **Quatre suppressions sans confirmation**, dont deux irréversibles (#414).
- **Retirer le dernier responsable d'un sponsor** laissait un espace ingérable, sans avertissement (#407).
- **Espace partenaire** : « Recevoir un lien de connexion » bouclait sur l'écran d'inscription (#408), et la connexion Google/GitHub renvoyait le sponsor sur `/admin` en boucle (#409).
- **Admin sponsors** : une adresse email longue passait sous le badge de statut (#406), l'aperçu d'un upload était bloqué par la CSP (#371), et l'écran de création utilisait des types de champs inadaptés (#374).
- **Titres SEO** : `/replays` ne double plus la marque, et la fiche d'une édition passée n'affiche plus deux années différentes dans son titre (#381, partiel — les métadonnées de l'accueil et les descriptions FR restent à faire).

## [1.6.0] - 2026-07-29

Le fonds historique du DevFest devient consultable : **dix éditions de conférences et d'intervenants** accessibles depuis le site, avec les vidéos quand elles existent. Pour y arriver, un speaker cesse d'être une ligne par édition pour devenir une **personne** suivie d'année en année.

### Modifié

- **Un speaker est une personne, plus une ligne par édition** : `Speaker` porte désormais l'identité, et `SpeakerEdition` la participation à une année, avec son statut de publication et sa mise en avant. Une personne présente sur plusieurs éditions n'existe plus qu'une fois (#351).
- **Une personne, une URL** : la fiche speaker vit sur `/speakers/<slug>` quelle que soit l'édition, et liste ses conférences par année décroissante. L'ancienne URL `/editions/<année>/speakers/<slug>` est supprimée (#352).
- **Le sponsor employeur est rattaché à l'année**, plus à la personne : quelqu'un ayant changé d'entreprise entre deux éditions affiche le bon employeur sur chacune (#353).
- **Les catégories sont partagées entre éditions** : une même thématique traverse les années au lieu d'être recréée à chaque fois (#338).
- **Fiche conférence** : le lecteur vidéo est intégré à la page, à la place du bouton « Revoir » qui envoyait ailleurs (#348).
- **Sponsors** : le nom n'est plus répété sous le logo ; il ne s'affiche qu'en l'absence de logo (#355).
- **Fiche speaker** : chaque session indique son niveau, sa langue et sa catégorie ; le lien de retour nomme l'année vers laquelle il mène (#357, #359).

### Ajouté

- **Hall of fame** (`/hall-of-fame`) : toutes les personnes ayant parlé au DevFest Toulouse, toutes éditions confondues, filtrables par année (#352).
- **Hall of replays** (`/replays`) : toutes les conférences filmées, toutes éditions, avec filtres et cartes entièrement cliquables (#102, #344, #350).
- **Fiches des éditions passées** : conférences et intervenants des années précédentes sont navigables, replays compris (#343).
- **Import de l'historique** : les photos des intervenants sont rapatriées sur le site au lieu de pointer vers des URL tierces, et le cache est purgé automatiquement en fin d'import (#356, #358).
- **Purge du cache par fiche** : modifier un sponsor ou une conférence met sa page publique à jour immédiatement (#360).
- **Admin** : bouton de purge manuelle de la corbeille, sans dépendre d'une tâche planifiée (#335).
- **CI** : audit Lighthouse avec seuils de performance sur les pages clés (#238), et redescente automatique du numéro de version vers `dev` après le tag (#288).

### Corrigé

- **2017 — les sessions n'étaient rattachées à aucun intervenant** : 44 références numériques ont été résolues, et l'import signale désormais toute référence qu'il ne sait pas résoudre au lieu de l'ignorer en silence (#361).
- **Une panne du backend devenait une 404 mise en cache** : l'erreur est désormais distinguée d'une ressource absente (#345).
- **Admin** : le sélecteur d'images proposait le SVG alors que le backend le refusait (#341).
- **Upload de logo sponsor** : les consignes (HD, sans marge, fond transparent) sont indiquées à l'endroit où le logo est demandé (#340).

### Sécurité

- **SVG autorisé sans risque** : assainissement des fichiers envoyés et durcissement du service de `/uploads/` (#346).

## [1.5.0] - 2026-07-23

Le sponsoring devient un **catalogue d'offres** que l'organisation édite elle-même, au lieu de quatre niveaux figés dans le code. La suppression n'est plus définitive : tout passe d'abord par une **corbeille**. S'y ajoutent la page « Lieu & infos pratiques », un durcissement issu de l'audit de sécurité, et les premiers tests automatisés du frontend.

### Ajouté

- **Sponsoring — catalogue d'offres éditable** : une offre (nom, sous-titre, description, avantages, taille de stand, couleur, échelle de logo, quota d'offres d'emploi) se crée et se modifie depuis l'admin. Chaque édition choisit les offres qu'elle propose, avec son propre prix et son ordre d'affichage (#316, #317, #318, #319, #320).
- **Mur de sponsors repensé** : en-têtes de niveau centrés aux couleurs de l'offre et **logos de taille dégressive** selon le rang — le tout piloté par le catalogue, sans valeur codée en dur (#321, #323, absorbe #315).
- **Corbeille avant suppression** : les éléments supprimés (12 entités) sont conservés puis effaçables définitivement. Consultation, restauration et suppression immédiate depuis l'admin ; purge automatique après 30 jours via une tâche planifiée externe (#145, #146, #147, #148, #149, #150).
- **Page « Lieu & infos pratiques »** : carte, accès, transports et informations pratiques de l'édition, alimentée depuis l'admin (#109).
- **Boutons Supprimer** dans les listes admin des speakers, conférences et sponsors, jusque-là absents (#300).
- **Tests frontend** : outillage Vitest + Testing Library et premiers tests de composants, plus la couverture des routes publiques et de CRUD admin jusqu'alors non testées (#308, partiel).

### Corrigé

- **Sécurité — 3 CVE** sur des dépendances directes (#304).
- **Sécurité — SSRF à l'import Sessionize** et XSS possible via l'upload de SVG, désormais refusé (#306).
- **Traduction** : les endpoints renvoyaient des statuts HTTP incohérents (#305).
- **Accueil** : le paragraphe de présentation du GDG manquait un saut de ligne avant « Depuis 2016 » (#322).

### Modifié

- **Sponsoring — modèle de données** : l'énumération `SponsorLevel` et le modèle `SponsorPlan` fusionnent dans un catalogue `SponsorTier` relié aux éditions. Les sponsors existants sont **remappés automatiquement** par la migration. L'API publique expose désormais `tier` (et non plus `level`) — frontend et backend doivent être déployés ensemble (#317, #321).
- **Dette technique** : suppression du composant `Toast` mort et des duplications de références de fichiers et de mapping sponsor (#307).

## [1.4.0] - 2026-07-20

Épique « communication sponsors » : contacts multiples, informations privées, offres d'emploi et description en WYSIWYG. Côté speakers, l'édition d'une conférence devient un droit accordé au cas par cas. Les emails passent à la charte graphique.

### Ajouté

- **Sponsors — contacts secondaires** : plusieurs personnes par sponsor, chacune avec son propre lien de modification, son verrou et sa date d'envoi (#250).
- **Sponsors — informations privées** réservées à l'organisation : kit de communication (logos web/print, charte, notes) et suivi de réception (#249).
- **Sponsors Platinum** : contenu promotionnel et idées de co-construction (#252).
- **Sponsors — offres d'emploi** à relayer, avec une page publique dédiée « Offres d'emploi partenaires » (#251), description bilingue en WYSIWYG (#273).
- **Sponsors — description de la fiche entreprise en WYSIWYG**, comme les articles (#270), et ajout de Bluesky aux réseaux de la fiche publique (#253).
- **Speakers — édition de leur conférence** depuis le lien de modification, **en lecture seule par défaut** : l'organisation ouvre le droit conférence par conférence, et uniquement sur le titre et le résumé (#260, #289).
- **Emails à la charte graphique** : gabarit HTML commun à tous les envois (#269).
- **Icônes des chiffres clés** sélectionnables dans l'admin (#164).
- **Identification du build déployé** : `/api/health` expose le commit court, et l'admin l'affiche en badge cliquable vers GitHub (#290).

### Corrigé

- **Articles** : création impossible sans titre EN, et l'erreur réelle n'était pas affichée (#262) ; la sauvegarde en brouillon devient permissive, la validation stricte s'applique à la publication (#263).
- **Sponsors — « compléments par email »** : ouvre le client mail (`mailto`) au lieu d'un formulaire d'envoi (#271).
- **Menu Sponsors** : entrée dupliquée, et « Offres d'emploi » affichée même en l'absence d'offre (#276).
- **CI backend instable** : une édition de test datée 2099 captait les fixtures des autres tests (#292).

### Modifié

- **Conférences — une seule langue** pour le titre et la description : une conférence se donne dans une langue, déjà portée par son champ « langue ». Les quatre colonnes bilingues fusionnent en deux ; les URL publiques sont inchangées (#293).

## [1.3.0] - 2026-07-18

Grande promotion du Lot 2/3 en production : back-office complet (speakers, sessions, sponsors, catégories), programme public riche, import Sessionize, et une série d'améliorations UX/SEO/mobile.

### Ajouté

- **Programme public** : liste des conférences de l'édition en cours, avec recherche et filtres (format, niveau, catégorie, langue) dont l'état est partagé dans l'URL (#107, #207).
- **Filtres compacts** : niveau et langue repliés derrière « Plus de filtres » sur desktop (#246) ; sur mobile, toute la zone de filtres est repliée derrière un bouton « Filtres » avec badge du nombre de filtres actifs (#256).
- **Avatars des speakers** en bulles sur les cartes de conférences (#248).
- **Filtres des actualités** par édition et par tag (#179).
- **Fiche speaker** : le speaker consulte ses sessions retenues (lecture seule) depuis son lien de modification (#229).
- **Saisie bilingue FR/EN par onglets de langue** dans l'admin et sur la page de modification (#222).
- **Web app manifest + `theme-color`** (PWA de base : ajout à l'écran d'accueil, barre d'outils mobile aux couleurs de la marque) (#234).
- **Jetons d'API** : rotation d'un jeton en place (#227) et création avec date d'expiration (#228).
- **Import Sessionize** : rapatriement local des photos de speakers, et reconnaissance des formats/niveaux/langues (#205, #247).

### Corrigé

- **Import Sessionize** : la langue était mal mappée (fausses catégories « Français »/« English »), le niveau « Avancé » et le format « Workshop » n'étaient pas reconnus ; ajout de la valeur `WORKSHOP` et d'avertissements d'import (#247).
- **Contact** : ajout d'un `Reply-To` vers l'adresse du visiteur sur la notification, et mise en copie de l'organisation sur la confirmation de demande de plaquette (#230).
- **SEO** : `eventStatus` invalide corrigé sur la home (`previousStartDate` retiré, #239) et sur les pages bilan (`EventCompleted` → `EventScheduled`, #240).
- **Revalidation du cache** inopérante en production, faute de `FRONTEND_URL` scopé par environnement (#232).
- **Admin mobile** : bouton « Enregistrer » masqué sous la barre du navigateur (#257) ; listes « Données » impossibles à scroller au-delà de ~10 lignes (#244) ; scroll des onglets qui décalait la page (#233) ; colonnes FR/EN des avantages de plan sponsor qui débordaient (#243).
- **Fiche speaker/sponsor** : page de modification illisible sur PC + upload de logo manquant (#241).

### Modifié

- **CI** : exécution des tests backend activée (Postgres + seed) (#236).

## [1.2.0] - 2026-07-14

Première grande vague de contenu et de sécurité : le Lot 2 complet (speakers, sessions, sponsors), le durcissement du lien de modification avant son ouverture aux intervenants, et une série de correctifs de performance et de SEO.

### Ajouté

- **Lot 2 — Speakers, Sessions & Sponsors** : CRUD complet, vues transverses « Données », page édition en synthèse avec raccourcis vers les fiches, sélection multiple et actions groupées (#121, #122, #201).
- **Langue de contact** des speakers et sponsors : emails du lien de modification et page `/edit/[token]` rendus dans la langue du destinataire (FR/EN), pilotée par un champ dans l'admin (#224).
- **Monitoring** : Core Web Vitals réels envoyés à Plausible + alertes des erreurs 5xx par webhook (#118).
- **Rotation nocturne des speakers à la une** : tirage aléatoire chaque nuit (#214).
- **Pages « éditions précédentes »** hébergeant l'historique des conférences (#63).
- **Import Sessionize** des avatars de speakers, rapatriés dans `/uploads/` (#205).
- Nav « Conférences » et liste publique des sessions de l'édition (#203, #207).

### Corrigé

- **Sécurité — durcissement du lien de modification** (#223) : `PUT /api/edit/:token` était le seul endpoint non authentifié écrivant en base et rendu sur les pages publiques, sans aucune validation. Une URL `javascript:` y passait jusqu'à un `href` public. Ajout d'un schéma de corps, d'une allowlist des protocoles d'URL, d'une whitelist des liens sociaux, d'un rate limit dédié, d'une expiration des tokens à 30 jours et d'un envoi transactionnel de l'email.
- **Performance — LCP à 20,6 s** sur la home : l'image du hero (3,4 Mo servis bruts) passe par `next/image`, soit **44 Ko en AVIF sur mobile, 76× plus léger** (#197).
- **SEO — Schema.org Event** : retrait du `superEvent` invalide (2 erreurs critiques en Search Console) et ajout des champs recommandés (#185).
- **SEO — image OG** : l'image générée écrasait l'`og:image` personnalisée de l'admin ; elle est désormais respectée (#183).
- **Billetterie** : le statut des billets Billetweb n'était pas correctement mis à jour et n'était pas modifiable dans l'admin (#161).
- Navigation vers tous les articles d'une édition archivée (#178).
- Purge du cache admin : le backend renvoyait un contrat incohérent, l'UI affichait « Erreur » à tort (#181).
- Césure du mot « dev » qui revenait à la ligne (#133).

### Modifié

- Refonte de la sidebar admin (groupes + édition en cours) (#120).
- Densification de l'espacement vertical des sections de la home (#135).

## [1.1.3] - 2026-07-10

Correctif d'infrastructure : prépare des déploiements sans coupure.

### Ajouté

- Sonde de vitalité `GET /api/healthz` côté site : répond `200` sans rendre de page ni appeler l'API, pour que la santé du site ne dépende pas de celle de l'API (#192).
- Healthchecks Docker sur les conteneurs du site et de l'API. Sans eux, Coolify ne pouvait pas savoir quand le nouveau conteneur était prêt : il arrêtait l'ancien d'abord et le site public renvoyait **503 pendant une minute à chaque déploiement**.

### Note

Le healthcheck est un **prérequis** : il faut encore activer *Zero Downtime Deployment* sur l'application Coolify pour supprimer réellement les 503.

## [1.1.2] - 2026-07-09

Correctif d'infrastructure : permet à la production et à la bêta de cohabiter sur le réseau Docker partagé sans se marcher dessus.

### Corrigé

- Les variables lues par `next build` (`BACKEND_URL`, `BASE_URL`, `NEXT_PUBLIC_PLAUSIBLE_SRC`) sont désormais passées en **arguments de build**. Faute de quoi le `routes-manifest.json` figeait la valeur par défaut du `Dockerfile` (`http://backend:4000`) au lieu de l'alias propre à l'environnement, et les *rewrites* Next.js pointaient sur le nom nu `backend` (#189).
- Conséquence de ce défaut, apparue lorsque les deux backends ont rejoint le réseau partagé `coolify` : ils répondaient tous deux au nom `backend`, et la **production servait des requêtes depuis la base de données de la bêta**.

## [1.1.1] - 2026-07-09

Correctif d'infrastructure : rétablit l'envoi des emails, cassé en production depuis un redéploiement.

### Corrigé

- Le backend n'était pas rattaché au réseau Docker partagé `coolify` : le service `postfix` ne résolvait plus et **tout envoi d'email échouait** (formulaire de contact, réinitialisation de mot de passe, liens de modification). Une clé `coolify:` nue sous le `networks:` d'un service se sérialise en `coolify: null`, et Compose ignore alors silencieusement le rattachement (#184).
- L'alias réseau propre à l'environnement est désormais posé sur le réseau partagé `coolify` — et non plus sur `default`, qui est privé au stack et n'y protégeait de rien — évitant la collision avec le backend des autres projets Coolify.

## [1.1.0] - 2026-07-07

Alignement de la production sur la beta : promotion du travail accumulé sur `dev` et des correctifs récents.

### Ajouté

- Billetterie : synchronisation du statut « épuisé » depuis Billetweb + possibilité de forcer manuellement le statut d'un tarif dans l'admin (#161).
- Admin : badge de version + environnement (`vX.Y.Z · env`) dans la sidebar (#171).
- Procédure de mise en production versionnée : `CHANGELOG`, tags/releases, skill `deploy-to-prod`, garde-fous (rollback, backup, smoke tests) (#171, #176).

### Corrigé

- Actualités : pagination par 12 pour remplir la grille 4 colonnes (#165).
- Admin : possibilité de vider les champs optionnels d'une édition (#166).
- Éditeur : préfixe `https://` sur les liens sans schéma pour éviter les liens relatifs cassés (#167).
- SEO : la beta reste hors Google mais redevient partageable sur les réseaux sociaux (aperçu Open Graph) (#169).

### Modifié

- Documentation de mise en production enrichie (versioning, rollback, backup, fenêtre de déploiement, smoke tests, migration de données opt-in).

## [1.0.0] - 2026-07-06

Première mise en production du site DevFest Toulouse 2026, en remplacement de l'ancien site WordPress.

### Ajouté

- Site public bilingue (FR/EN) : accueil, actualités, billetterie, sponsors, éditions passées, contact, pages de contenu.
- Back-office admin complet : éditions, articles, pages, billetterie, messages de contact, utilisateurs, clés API, paramètres.
- SSR + cache HTTP, SEO (Schema.org, Open Graph), accessibilité (WCAG 2.1 AA).
- Authentification admin (better-auth : email/password + Google + GitHub).

[Non publié]: https://github.com/GDGToulouse/Site-Devfest-Toulouse-2026/compare/v1.9.0...dev
[1.9.0]: https://github.com/GDGToulouse/Site-Devfest-Toulouse-2026/compare/v1.8.0...v1.9.0
[1.8.0]: https://github.com/GDGToulouse/Site-Devfest-Toulouse-2026/compare/v1.7.0...v1.8.0
[1.7.0]: https://github.com/GDGToulouse/Site-Devfest-Toulouse-2026/compare/v1.6.0...v1.7.0
[1.6.0]: https://github.com/GDGToulouse/Site-Devfest-Toulouse-2026/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/GDGToulouse/Site-Devfest-Toulouse-2026/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/GDGToulouse/Site-Devfest-Toulouse-2026/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/GDGToulouse/Site-Devfest-Toulouse-2026/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/GDGToulouse/Site-Devfest-Toulouse-2026/compare/v1.1.3...v1.2.0
[1.1.3]: https://github.com/GDGToulouse/Site-Devfest-Toulouse-2026/compare/v1.1.2...v1.1.3
[1.1.2]: https://github.com/GDGToulouse/Site-Devfest-Toulouse-2026/compare/v1.1.1...v1.1.2
[1.1.1]: https://github.com/GDGToulouse/Site-Devfest-Toulouse-2026/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/GDGToulouse/Site-Devfest-Toulouse-2026/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/GDGToulouse/Site-Devfest-Toulouse-2026/releases/tag/v1.0.0
