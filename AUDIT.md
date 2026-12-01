# Audit de « Mes rénovations »

## Résumé

L’application reste une application web locale, sans serveur ni service externe. Les correctifs P1/P2 demandés pour la sauvegarde et les calculs des pièces dessinées sont en place. Les données restent toutefois dépendantes du navigateur et de l’appareil; une sauvegarde JSON exportée reste nécessaire pour une copie indépendante.

## Correctifs P1 — sauvegarde et restauration

- **Sauvegarde principale sécurisée** : les données sont validées avant écriture. Si l’écriture échoue, l’application rétablit l’état mémoire précédemment sauvegardé et affiche une erreur explicite, notamment en cas de stockage plein.
- **Sauvegarde de secours automatique** : IndexedDB conserve les deux derniers états valides. Une erreur de création ou de mise à jour est signalée; l’application ne présente pas une copie de secours indisponible comme réussie.
- **Récupération au démarrage** : si les données principales sont illisibles, l’application essaie les copies de secours. Si aucune copie valide n’est disponible, elle préserve les données endommagées, bloque les modifications et permet à l’utilisateur de restaurer un export JSON.
- **Restauration contrôlée** : le fichier est validé avant remplacement. En cas d’échec d’écriture, l’application tente de rétablir les clés précédentes et signale aussi un éventuel échec du retour arrière.
- **Validation** : la structure, les identifiants, les liens entre projets/plans/documents, plusieurs champs numériques et les paramètres des calculateurs sont vérifiés avant sauvegarde et restauration.

## Correctifs P2 — géométrie et calculs

- Les pièces dessinées sont calculées à partir de leur polygone : aire et périmètre réels, plutôt que longueur × largeur.
- La peinture utilise le périmètre polygonal × hauteur pour estimer les murs.
- Le placo utilise l’aire réelle pour les plaques et le plafond, le périmètre pour les rails et les longueurs de chaque arête pour estimer les montants selon l’entraxe.
- Les pièces sans contour dessiné et la saisie manuelle conservent le calcul rectangulaire à partir de longueur et largeur.
- Quand une longueur ou une largeur de pièce est effacée, la surface automatique est maintenant effacée aussi.
- Le tableau de bord compte les projets actifs plutôt que tous les projets, et les quantités de placo sont recalculées depuis les dimensions courantes.

Ces quantités restent des estimations. Elles ne modélisent pas tous les détails d’exécution, renforts, pertes de calepinage ou contraintes de fabricant; elles ne remplacent pas les mesures et la validation d’un professionnel.

## Fonctionnalités présentes

- Tableau de bord, projets, planning, budget, pièces, plans, calcul rénovation, matériaux, journal et calculateurs peinture, placo et sol.
- Stockage local des projets et paramètres des calculateurs; export et restauration JSON présents dans l’application. Le parcours complet export → restauration n’a pas été revalidé de bout en bout dans cet audit.
- Plans tracés, mesures et calculs fondés sur l’échelle et les contours dessinés.
- Import de fonds JPG/PNG/PDF. Les interfaces de rapport et de plan imprimables sont présentes, mais leur export de bout en bout n’a pas été revalidé dans cet audit.
- Application statique utilisable sur ordinateur sans serveur. L’interface des 12 sections s’est chargée dans le navigateur sans erreur JavaScript pendant la vérification de cette mise à jour.

## Limites et travaux recommandés

1. **Sauvegarde hors appareil — important** : IndexedDB et `localStorage` appartiennent au navigateur de l’appareil. Ils peuvent être supprimés avec ses données et ne synchronisent rien entre PC et Android. Exporter régulièrement un JSON et le conserver ailleurs.
2. **Tests automatisés — à ajouter** : aucun jeu de tests automatisés dédié n’a été trouvé. Ajouter des tests ciblés pour validation/rollback, restauration et géométrie polygonale afin de prévenir les régressions.
3. **Android — à confirmer sur appareil** : l’ouverture de fichiers locaux (`file://`) et l’impression varient selon le navigateur; la compatibilité réelle doit être vérifiée sur les appareils visés.
4. **PDF — dépendance au navigateur** : l’affichage des PDF importés et l’enregistrement du rapport/plan en PDF reposent sur le lecteur et la boîte d’impression du navigateur. Le résultat peut varier selon la plateforme; valider chaque parcours d’export sur les navigateurs cibles.
5. **Capacité locale** : les plans, photos et PDF peuvent remplir le stockage du navigateur. Une sauvegarde de secours locale ne protège pas contre l’effacement complet des données du navigateur.

## Vérifications réalisées

- Rechargement de l’application et navigation dans les 12 sections : aucune erreur JavaScript de page observée.
- Champ surface : longueur 4 m et largeur 3 m donnent 12,00 m²; effacer une dimension vide bien la surface.
- Cas polygonal triangulaire : surface 6 m², périmètre d’environ 11,405 m et hauteur 2,5 m; les calculateurs peinture et placo ont utilisé environ 28,51 m² de murs.
- Corruption simulée du stockage principal : récupération depuis IndexedDB confirmée.
- Échec simulé de `localStorage.setItem` : message explicite et absence de confirmation de réussite.
- Enregistrement normal : une tâche temporairement cochée a bien été persistée avec son statut, puis les données de départ ont été rétablies après l’essai.
- Compteur de projets actifs : vérifié avec un projet terminé temporairement, puis état rétabli.

Les essais ont été effectués dans le navigateur intégré sur ordinateur. Ils ne constituent pas une validation complète sur Android ni un remplacement de tests automatisés.
