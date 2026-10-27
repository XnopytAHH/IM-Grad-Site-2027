import { registerBundledUrl } from './images';

// Every graduate shown on the Graduates page, read from the student folders in
// `src/graduates/<Student Name>/`. Each folder holds a `student.json`
// (name, description, skills, projects) plus the images it refers to.
//
// To add a graduate, drop their exported folder into `src/graduates/`.
// Optional `student.json` fields: `classGroup` (e.g. "IM01", used for the tabs on the
// Graduates page), `linkedin`, `github` and `portfolio`.

const studentFiles = import.meta.glob('../graduates/*/student.json', {
  eager: true,
  import: 'default',
});

const imageFiles = import.meta.glob('../graduates/*/*.{png,jpg,jpeg,gif,webp,avif,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const toPath = (folder, filename) => {
  const url = imageFiles[`../graduates/${folder}/${filename}`];
  return url ? registerBundledUrl(url) : '';
};

const slugify = (text) =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

function buildProject(folder, project) {
  const media = [];
  if (project.poster?.filename) {
    media.push({ type: 'image', src: toPath(folder, project.poster.filename) });
  }
  if (project.videoUrl) media.push({ type: 'youtube', src: project.videoUrl });
  for (const photo of project.photos ?? []) {
    if (photo?.filename) media.push({ type: 'image', src: toPath(folder, photo.filename) });
  }

  return {
    title: project.title || 'Untitled project',
    description: project.description ?? '',
    collaborators: project.collaborators ?? [],
    media,
  };
}

export const nominees = Object.entries(studentFiles)
  .map(([filePath, student]) => {
    const folder = filePath.split('/').slice(-2, -1)[0];
    const projects = (student.projects ?? [])
      .slice()
      .sort((a, b) => (a.projectNumber ?? 0) - (b.projectNumber ?? 0))
      .map((project) => buildProject(folder, project));

    return {
      id: slugify(student.name || folder),
      name: student.name || folder,
      bio: student.description ?? '',
      skills: student.skills ?? [],
      classGroup: student.classGroup ?? '',
      linkedin: student.linkedin,
      github: student.github,
      portfolio: student.portfolio,
      projects,
      project: projects[0]?.title ?? '',
      image: projects[0]?.media.find((item) => item.type === 'image')?.src ?? '',
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

export const classGroups = [
  ...new Set(nominees.map((nominee) => nominee.classGroup).filter(Boolean)),
].sort();
