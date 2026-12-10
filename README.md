# IM Grad Show 2027

A responsive React recreation of the IM Grad Show 2027 reference design.

## Run locally

```sh
npm install
npm run dev
```

Build for production with `npm run build`. Tidy up the code formatting with `npm run format`.

## Update student info

Student submissions live in a shared Google Drive folder (shared as "Anyone with the link"). `scripts/sync_drive.py` downloads each student's folder (`student.json` plus photos) into `src/graduates/<Student Name>/`, where `src/content/nominees.js` picks them up.

One-time setup (needs Python):

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r scripts/requirements.txt
```

Each time you want the latest submissions:

```powershell
.venv\Scripts\activate
python scripts/sync_drive.py
```

| Command                                          | What it does                                                                        |
| ------------------------------------------------ | ----------------------------------------------------------------------------------- |
| `python scripts/sync_drive.py`                   | Download new files and refresh every `student.json`                                 |
| `python scripts/sync_drive.py --dry-run`         | List what would be downloaded, without downloading                                  |
| `python scripts/sync_drive.py --force`           | Re-download everything, overwriting local copies (use after a student edits a file) |
| `python scripts/sync_drive.py --duplicates keep` | Keep same-named files as `name(1).jpg`, `name(2).jpg` instead of skipping them      |
| `python scripts/sync_drive.py --folder-id <id>`  | Sync from a different Drive folder                                                  |

The class (IM01, IM02, IM03 or Other) comes from the form. `scripts/export_students.gs` is the Apps Script that writes the Drive folders: paste it into the response sheet's script editor and run `exportAllStudents()` before syncing.

Files deleted in Drive are not deleted locally; remove those folders from `src/graduates/` by hand. If a new student doesn't show up while `npm run dev` is running, restart it. Commit `src/graduates/` and push to publish the changes.

## Deploy to GitHub Pages

Pushing to `main` builds and deploys the site via `.github/workflows/deploy.yml`. One-time setup: in the repo go to **Settings → Pages** and set **Source** to **GitHub Actions**. The site will be at `https://xnopytahh.github.io/IM-Grad-Site-2027/`.

## Where to change things

| I want to change…                              | Edit this                                    |
| ---------------------------------------------- | -------------------------------------------- |
| Show name, date, venue, footer text            | `src/content/siteInfo.js`                    |
| The Course Chair's message                     | `src/content/chairMessage.js`                |
| Event page (programme, directions, hours)      | `src/content/eventDetails.js`                |
| Graduates (names, projects, classes/tabs)      | `src/graduates/` (see "Update student info") |
| Photos (hero, chair, class, graduates, judges) | `public/images/` (see its README)            |
| Projects in the home page "Nominees" carousel  | `src/content/featuredProjects.js`            |
| Judges and judging panels                      | `src/content/judges.js`                      |
| Colours and fonts                              | top of `src/styles/base.css`                 |
| How a section looks                            | the matching file in `src/styles/`           |

Text in `[square brackets]` is placeholder copy from the design, ready to be replaced.

## Adding images and videos

All photos and videos live in `public/images/`. The full list of file names and suggested sizes is in [`public/images/README.md`](public/images/README.md).

### How images are found

Image paths are plain text in the content files. They are not imported anywhere, and they are always relative to `public/images/`:

| Image                                                                                | Where its path is set                                                            |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| Hero key visual, chair portrait, class photo, event venue and map, hero judges slide | `src/content/images.js`                                                          |
| Each judge on the Judges page                                                        | the `image` field of that judge in `src/content/judges.js`                       |
| Each graduate's portrait                                                             | worked out automatically from their class and position (`graduates/IM01-03.jpg`) |
| Each graduate's project photos and videos                                            | the `media` list of the project in `src/content/nominees.js`                     |
| Featured projects carousel                                                           | the `image` field in `src/content/featuredProjects.js`                           |

A few things to know:

- To change an image, either replace the file with the same name, or change the path in the content file.
- If a file doesn't exist yet, its frame is simply left empty. Nothing breaks.
- File names are case-sensitive once the site is on GitHub Pages: `Anita-Ryanto.JPG` will not load as `anita-ryanto.jpg`.
- A full web address (`https://...`) can be used instead of a file name for any image or video.
- The three judges on the second hero slide use the fixed paths `hero/judge-1.jpg`, `hero/judge-2.jpg` and `hero/judge-3.jpg` in `images.js`, in the same order as `heroPreviewJudges` in `judges.js`. They are not linked to the Judges page photos.

### Judges

Each judge in `src/content/judges.js` has an `image` path. To add a judge, add a line and put the photo at that path:

```js
{ name: 'Ms Jane Lim', specialism: 'Design', image: 'judges/jane-lim.jpg' },
```

### Several projects, photos and videos for one graduate

By default a graduate has one project, whose title is the `project` field and whose single image is `projects/IM01-03.jpg`. To show more, give the graduate a `projects` list in `src/content/nominees.js`. The graduate's page adds one section per project, in order, with no limit:

```js
{
  classGroup: 'IM01',
  name: 'Jane Tan',
  bio: 'A few words about Jane.',
  linkedin: 'https://www.linkedin.com/in/jane',
  github: 'https://github.com/jane',
  portfolio: 'https://jane.example.com',
  projects: [
    {
      title: 'Project one',
      category: 'Game',
      description: 'What it is and how it was made.',
      media: [
        { type: 'image', src: 'projects/jane-1.jpg' },
        { type: 'image', src: 'projects/jane-2.jpg' },
        { type: 'video', src: 'projects/jane-demo.mp4', poster: 'projects/jane-demo.jpg' },
      ],
    },
    {
      title: 'Project two',
      category: 'App',
      description: 'Another project.',
      media: [{ type: 'image', src: 'projects/jane-app.jpg' }],
    },
  ],
},
```

- `media` can mix any number of images and videos. With one item it shows just that item; with more than one it becomes a sliding carousel with arrows and dots.
- Put the files in `public/images/projects/`. `.mp4` videos work best, and `poster` is an optional cover image shown before the video plays.
- `linkedin`, `github` and `portfolio` are optional. Only the ones you fill in appear as buttons.
- Leave out `category`, `description` or `media` and placeholder text or an empty frame is shown instead.
- The `project` field is not needed when you use `projects`. The Graduates page card uses the title of the first project.

## Project layout

```
src/
  App.jsx              Chooses which page to show
  main.jsx             Starts the app
  content/             All the text and data
  pages/               HomePage (with its sections), EventPage, GraduatesPage, GraduatePage, JudgesPage
  components/          Reusable pieces: header, footer, cards, logo, etc.
  hooks/               useRevealOnScroll (the fade-in as you scroll)
  styles/              One stylesheet per section, all pulled in by index.css
```
