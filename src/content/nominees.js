import { registerBundledUrl } from './images';
import { youtubeEmbedUrl } from './youtube';

// Every graduate shown on the Graduates page, read from the student folders in
// `src/graduates/<Student Name>/`. Each folder holds a `student.json`
// (name, description, skills, projects) plus the images it refers to.
//
// To add a graduate, drop their exported folder into `src/graduates/`.
// Every `student.json` should have a `classGroup` of "IM01", "IM02", "IM03" or "Other" (shown as
// a tag on the student's card and used for the tabs on the Graduates page).
// Optional `student.json` fields: `linkedin`, `github` and `portfolio`.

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

// Form answers like "None", "nil" or "-" mean the field was left empty.
const isBlankAnswer = (text) => /^(none|nil|null|n\/?a|-*)$/i.test(String(text ?? '').trim());

function buildProject(folder, project) {
  return {
    title: project.title || 'Untitled project',
    description: project.description ?? '',
    collaborators: (project.collaborators ?? []).filter((name) => !isBlankAnswer(name)),
    poster: project.poster?.filename ? toPath(folder, project.poster.filename) : '',
    video: youtubeEmbedUrl(project.videoUrl),
    photos: (project.photos ?? [])
      .map((photo) => (photo?.filename ? toPath(folder, photo.filename) : ''))
      .filter(Boolean),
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
      image: projects[0]?.poster || projects[0]?.photos[0] || '',
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

// Matches a collaborator's name to a graduate, ignoring case, punctuation and word order,
// so "Lim En Xu, Jayson" and "Jayson Lim En Xu" are the same person.
const nameKey = (name) => slugify(name).split('-').sort().join(' ');
const nomineesByName = new Map(nominees.map((nominee) => [nameKey(nominee.name), nominee]));
export const findNomineeByName = (name) => nomineesByName.get(nameKey(name));

// The three classes, used for the filter tabs on the Graduates page.
export const classGroups = ['IM01', 'IM02', 'IM03'];
