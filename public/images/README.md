# Site images

Drop your photos into this folder using the exact file names below. Until a file exists, its frame on the site simply stays empty. Use `.jpg` files (to use another format, change the file name in `src/content/`). Pictures are cropped to fill their frame, so keep the subject near the centre.

| Where it appears                                 | File                                                                                                                                                              | Suggested size                  |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| Home – hero key visual (first slide)             | `hero/key-visual.jpg`                                                                                                                                             | 1000 × 1000 (square)            |
| Home – hero judges (second slide, left to right) | `hero/judge-1.jpg`, `hero/judge-2.jpg`, `hero/judge-3.jpg`                                                                                                        | 600 × 900 (portrait)            |
| Home – Course Chair portrait                     | `chair-portrait.jpg`                                                                                                                                              | 1000 × 1250 (4:5)               |
| Home – featured nominees carousel                | `featured/featured-1.jpg` … `featured/featured-5.jpg`                                                                                                             | 900 × 1150 (3:4)                |
| Graduates – class group photo                    | `class-photo.jpg`                                                                                                                                                 | 2200 × 860 (wide, about 2.55:1) |
| Graduates – each graduate                        | `graduates/IM01-01.jpg` … `graduates/IM01-10.jpg`, `graduates/IM02-01.jpg` … `graduates/IM02-10.jpg`, `graduates/IM03-01.jpg` … `graduates/IM03-10.jpg`           | 900 × 1150 (3:4)                |
| Graduate page – project media (one per project)  | `projects/IM01-01.jpg` … `projects/IM03-10.jpg` (the first project of each graduate; same numbering as portraits)                                                 | 1600 × 900 (16:9)               |
| Event page – venue photo and map                 | `event/venue.jpg`, `event/map.jpg`                                                                                                                                | 1600 × 1000 / 1200 × 1000       |
| Judges – each judge                              | `judges/anita-ryanto.jpg`, `judges/dai-mei-hua.jpg`, `judges/christina-mok.jpg`, `judges/elyas-chua-aziz.jpg`, `judges/donovan-koh.jpg`, `judges/malcolm-yam.jpg` | 800 × 1000 (4:5)                |

Graduate files are numbered by their position within their class in `src/content/nominees.js` (the 3rd `IM02` entry uses `graduates/IM02-03.jpg`). Featured project files follow the `image` field in `src/content/featuredProjects.js`, and judge files the `image` field in `src/content/judges.js`.

A graduate with several projects, or with videos, lists their media in src/content/nominees.js (see the example in the comment there). Each project can hold any number of images and videos, and shows a carousel when it has more than one. Video files go in public/images/projects/ too (.mp4 works best), and full web addresses are accepted instead of file names.
