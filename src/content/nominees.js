// Every graduate shown on the Graduates page.
// The tabs on that page are built from `classGroups`, so a nominee's
// `classGroup` must match one of the names below.

export const classGroups = ['IM01', 'IM02', 'IM03'];

const nomineeList = [
  { classGroup: 'IM01', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM01', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM01', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM01', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM01', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM01', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM01', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM01', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM01', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM01', name: '[Student name]', project: '[Project title]' },

  { classGroup: 'IM02', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM02', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM02', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM02', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM02', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM02', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM02', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM02', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM02', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM02', name: '[Student name]', project: '[Project title]' },

  { classGroup: 'IM03', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM03', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM03', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM03', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM03', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM03', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM03', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM03', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM03', name: '[Student name]', project: '[Project title]' },
  { classGroup: 'IM03', name: '[Student name]', project: '[Project title]' },
];

// Gives every graduate an id, a portrait and a list of projects, numbered within their class:
// the 1st IM01 graduate is `IM01-01`, with the portrait `graduates/IM01-01.jpg`.
// Each graduate also gets a page at `#graduate/IM01-01`.
//
// A graduate with a single project only needs `project` (its title) above. To show several
// projects, give them a `projects` list instead; the page adds one section per project:
//
//   {
//     classGroup: 'IM01',
//     name: 'Jane Tan',
//     bio: 'A few words about Jane.',
//     linkedin: 'https://www.linkedin.com/in/jane',
//     github: 'https://github.com/jane',
//     portfolio: 'https://jane.example.com',
//     projects: [
//       {
//         title: 'Project one',
//         category: 'Game',
//         description: 'What it is and how it was made.',
//         media: [
//           { type: 'image', src: 'projects/jane-1.jpg' },
//           { type: 'video', src: 'projects/jane-demo.mp4', poster: 'projects/jane-demo.jpg' },
//         ],
//       },
//       { title: 'Project two', category: 'App', description: '...', media: [...] },
//     ],
//   },
//
// `linkedin`, `github` and `portfolio` are optional; only the ones filled in appear as buttons.
// `media` takes any mix of images and videos (files in `public/images/`, or full web addresses).
// When a project has more than one, they become a carousel.
const countsByClass = {};

export const nominees = nomineeList.map((nominee) => {
  countsByClass[nominee.classGroup] = (countsByClass[nominee.classGroup] ?? 0) + 1;
  const number = String(countsByClass[nominee.classGroup]).padStart(2, '0');
  const id = `${nominee.classGroup}-${number}`;

  const projects = (
    nominee.projects ?? [
      {
        title: nominee.project,
        media: [{ type: 'image', src: `projects/${id}.jpg` }],
      },
    ]
  ).map((project) => ({
    category: '[Category]',
    description:
      '[A short description of the project — what it is, the idea behind it and the tools used. Around 60–100 words sits best here.]',
    media: [{ type: 'image', src: '' }],
    ...project,
  }));

  return {
    bio: '[A short bio — who they are, what they love making and what comes next.]',
    ...nominee,
    id,
    number,
    image: `graduates/${id}.jpg`,
    projects,
    project: projects[0].title,
  };
});
