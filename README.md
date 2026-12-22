# Portfolio — un PC Windows 95 dans une chambre des années 90

Portfolio de Jules Clauwaert, 100 % front : un faux bureau Windows 95 avec menu Start, fenêtres déplaçables et fonds d'écran.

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

| Pour changer…                                          | Fichier                                    |
| ------------------------------------------------------ | ------------------------------------------ |
| Contact, passions, photos, icônes du bureau, fonds     | [src/data/profile.ts](src/data/profile.ts) |
| Le CV                                                  | [src/data/cv.ts](src/data/cv.ts)           |
| Les projets                                            | [src/data/projects.ts](src/data/projects.ts) |
| La position et la taille des fenêtres, le menu Start   | [src/Components/windows/index.ts](src/Components/windows/index.ts) |

Les images vont dans `public/img/`, les vidéos dans `public/video/`.
Tout ce qui est placé dans `public/` est publié avec le site.

## Organisation

```
src/
  data/          le contenu
  hooks/         taille de l'écran
  Components/
    Computer     moniteur, effet cathodique, mise à l'échelle
    Desktop      fenêtres ouvertes et fond d'écran
    Window       fenêtre générique (déplacement, fermeture)
    Taskbar      menu Start, fonds d'écran, horloge
    windows/     le contenu de chaque fenêtre
```

## Crédits

- Décor de la chambre : Evan Barron ([ArtStation](https://evanbarron64.artstation.com/))
- Icône du bouton Start : [Icons8](https://icons8.com)
