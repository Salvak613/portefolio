# Portfolio — un PC Windows 95 dans une chambre des années 90

Portfolio de Jules Clauwaert, 100 % front : un faux ordinateur Windows 95 avec son démarrage, son menu Démarrer, ses logiciels (explorateur de projets, WordPad, messagerie, visionneuse, lecteur CD) et ses sons.

React · TypeScript · Vite · CSS Modules

## Lancer le projet

Il faut Node.js 20.19 ou plus récent (ou 22.12+).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # version de production dans dist/
npm run preview  # tester cette version
npm run lint
```

## Mettre à jour le contenu

| Pour changer…                                               | Fichier                                      |
| ----------------------------------------------------------- | -------------------------------------------- |
| Contact, passions (pistes du CD), photos, raccourcis, fonds | [src/data/profile.ts](src/data/profile.ts)   |
| Le CV                                                       | [src/data/cv.ts](src/data/cv.ts)             |
| Les projets                                                 | [src/data/projects.ts](src/data/projects.ts) |
| Le titre, la position et la taille des fenêtres             | [src/apps/registry.ts](src/apps/registry.ts) |

Les images vont dans `public/img/`, les vidéos dans `public/video/`.
Tout ce qui est placé dans `public/` est publié avec le site.

## Organisation

```
src/
  App.tsx      marche / arrêt de l'ordinateur
  data/        le contenu
  scene/       chambre, moniteur, effet cathodique, mise à l'échelle
  os/          démarrage, bureau, fenêtres, barre des tâches, arrêt
  apps/        le contenu de chaque fenêtre
  sound.ts     sons (démarrage, arrêt, ding)
  assets/      polices et sons
```

## Bon à savoir

- **Sons** : le haut-parleur de la barre des tâches règle le volume. Le niveau maximal se change avec `MAX_GAIN` dans [src/sound.ts](src/sound.ts). Les navigateurs bloquent le son tant que le visiteur n'a ni cliqué ni appuyé sur une touche.
- **Démarrage** : il joue une fois par visite. Pour le revoir : éteindre puis rallumer avec le bouton du moniteur, ou Démarrer → Arrêter… → Redémarrer.
- **Animations réduites** : si le système le demande, il n'y a pas de démarrage à l'arrivée et le décor reste fixe.
- **CV** : « Imprimer / PDF » (ou Ctrl+P) n'imprime que le CV, sur une page A4.

## Formulaire de contact

La fenêtre « Nouveau message » envoie par [Netlify Forms](https://docs.netlify.com/manage/forms/setup/). Il n'y a ni serveur ni clé, mais deux réglages à faire une fois dans Netlify :

1. **Forms → Enable form detection**, puis redéployer le site.
2. **Forms → Submission notifications → Add notification**, pour recevoir chaque message par e-mail.

Les champs sont déclarés dans un formulaire caché de [index.html](index.html) : si on en ajoute un dans [src/apps/Mail.tsx](src/apps/Mail.tsx), il faut l'ajouter là aussi. L'envoi ne fonctionne que sur le site hébergé par Netlify, pas en local.

## Crédits

- Décor de la chambre : Evan Barron ([ArtStation](https://evanbarron64.artstation.com/))
- Icône du bouton Démarrer : [Icons8](https://icons8.com)
- Sons « The Microsoft Sound » (composé par Brian Eno), « Chimes » et « Ding » : © Microsoft, fichiers issus d'[Internet Archive](https://archive.org/details/record-assets)
- Police « MS Sans Serif » redessinée : [98.css](https://github.com/jdan/98.css), licence MIT ([texte](src/assets/fonts/LICENSE-98css.txt))
