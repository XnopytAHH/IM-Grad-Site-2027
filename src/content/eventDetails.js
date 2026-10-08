// The Event page: practical details for visitors.
// Date and venue come from siteInfo.js. Anything in [square brackets] is placeholder copy.

export const eventDetails = {
  intro: '',

  showHours: '9AM - 6PM',
  admission: 'Free Admission',

  // Rows in the "Programme" list.
  programme: [
    { time: '[00:00]', title: '[Doors open]', note: '[A short note about this part of the day]' },
    {
      time: '[00:00]',
      title: '[Opening address]',
      note: '[A short note about this part of the day]',
    },
    {
      time: '[00:00]',
      title: '[Showcase and demos]',
      note: '[A short note about this part of the day]',
    },
    {
      time: '[00:00]',
      title: '[IM Awards ceremony]',
      note: '[A short note about this part of the day]',
    },
    { time: '[00:00]', title: '[Closing]', note: '[A short note about this part of the day]' },
  ],

  // Rows in the "Getting there" list.
  gettingThere: [
    { label: 'By train', text: '[Nearest MRT station and walking directions]' },
    { label: 'By bus', text: '[Bus services and stops]' },
    { label: 'By car', text: '[Parking information]' },
  ],

  // Rows in the "Good to know" list.
  goodToKnow: [{ label: 'Contact', text: "[Person in charge's contact info]" }],
};
