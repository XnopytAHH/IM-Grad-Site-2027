// The judging panels on the Judges page.

export const judgePanels = [
  {
    id: 'design',
    title: 'Design',
    judges: [
      { name: 'Ms Anita Ryanto', specialism: 'Figma Fairy Godmother', image: 'judges/anita-ryanto.jpg' }, //Pending confirm
      { name: 'Mdm Dai Mei Hua', specialism: 'The UI/UX Queen', image: 'judges/dai-mei-hua.jpg' }, // Confirm 
      { name: 'Ms Christina Mok', specialism: 'Project Management Mastermind', image: 'judges/christina-mok.jpg' }, //Confirm
      { name: 'Mr Melvin Tan', specialism: '3D Printing Maestro', image: 'judges/melvin-tan.jpg' }, // Confirm
      { name: 'Mr Tan Chin Khoon', specialism: 'Principal Creative Specialist', image: 'judges/tan-chin-khoon.jpg' }, // Confirm
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    judges: [
      {
        name: 'Mr Elyas Chua-Aziz',
        specialism: 'Unity Virtuoso',
        image: 'judges/elyas-chua-aziz.jpg', //Confirm 
      },
      { name: 'Mr Donovan Koh', specialism: 'Code Cave Diver', image: 'judges/donovan-koh.jpg' }, //Pending confirm
      { name: 'Mr Malcolm Yam', specialism: 'Web & Database Overlord', image: 'judges/malcolm-yam.jpg' }, //Confirm
    ],
  },
  {
    id: '3d',
    title: '3D',
    judges: [
      { name: 'Mr Ryan Qin', specialism: 'Level and Lighting Director', image: 'judges/ryan-qin.jpg' }, //Confirm
      { name: 'Mr Q (Kiew Sen Lieh)', specialism: '3D + Design Wizard', image: 'judges/kiew-sen-lieh.jpg' }, //confirm
    ],
  },
];

// The three judges previewed on the second slide of the home page hero.
export const heroPreviewJudges = [
  { name: 'Mdm Dai Mei Hua', specialism: 'IM01 Class Advisor' },
  { name: 'Mr Ryan Qin', specialism: 'IM02 Class Advisor' },
  { name: 'Mr Melvin Tan', specialism: 'IM03 Class Advisor' },
];
