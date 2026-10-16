# Portfolio

TO DO :

Peut être ne pas mettre mon numéro de téléphone ? Crée une addresse mail et compte insta

_page de projets_clic :

    - low res : soit line blanc sur fond transparent (low-line-transp) plus élégant moins visible
                soit line noir sur fond blanc (low-line) plus simple plus voyant

    - crop des images en bordure de la zone d'apparition (section-clic) : RÉGLÉE dans getRandomPosition avec un padding à la zone différenciée entre mobile et desktop

    - player media audio et video combinés et simplifiés (play btn et progress bar) : pour vidéo, thumbnail supplémentaire (thumbnail high-res)
    -> "je ne veux pas que le thumbnail apparaissent lorsque la vidéo est en pause ! Seulement avant et après la lecture complète"

    - pour régler taille image regarder après "// TAILLES IMAGES"
    dimensions du format carré scaled down (*0.75) pour équilibrer avec les autres format (éviter que les carrés soient gigantesques)
    -ordi : aggrandir images (toutes mais surtout paysage)
    -sur mobile : - aggrandir un peu les images, et accélérer un peu leur vitesse de déplacement

    - pour régler vitesses des images ("//IMAGES SPEED") dans les deux scripts ! index et projets
    
    - apparition des images encore foireuse sur mobile
         sur desktop, l'affichage automatique des premières images peut ne pas toujours apparaitre, sur mobile aussi mais uniquement si on s'est promené rapidement dans les sections, sinon sur mobile le mouvement des elements inactifs n'est pas toujuors fonctionnel
         sur desktop, si on interagis avec les éléments d'une section, les deux prochains sections visitées n'auront pas d'image affichées automatiquement, si on n'intéragis pas avec ces deux sections, la troisième aura une image

_peut être les déplacements des images dans les sections projet c'est trop?? (conserver le changement d'état actif-inactif, la limite de 4 img, le drag&drop, la zone d'apparition différencier de la zone de déplacement, juste enlever le déplacement automatique) permettrait de limiter les bugs et fluidifier
-> images crées mais n'apparaissent pas


_pour le menu : pas de double clic en mobile (qui simule le hover) -> donne l'impression d'un bug

_revoir les dispositions des éléments du menu ? : que index et projets s'alternent peut être confus -> descendre FR/EN à la place de la mention, mettre bio tout à droite -> index et projets ont ainsi leur propre espace


