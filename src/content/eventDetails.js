// The Event page: practical details for visitors.
// Date and venue come from siteInfo.js. Anything in [square brackets] is placeholder copy.

export const eventDetails = {
  showHours: '9AM - 6PM',
  admission: 'Free Admission',

  // Rows in the "Programme" list.
  programme: [
    { time: '[00:00]', title: 'Doors open', note: '[A short note about this part of the day]' },
    {
      time: '[00:00]',
      title: 'Opening address',
      note: '[A short note about this part of the day]',
    },
    {
      time: '[00:00]',
      title: 'Showcase and demos',
      note: '[A short note about this part of the day]',
    },
    {
      time: '[00:00]',
      title: 'IM Awards ceremony',
      note: '[A short note about this part of the day]',
    },
    { time: '[00:00]', title: 'Closing', note: '[A short note about this part of the day]' },
  ],

  // The "Getting there" section: a map plus one card per way of travelling.
  // Directions and parking from NP's official directions page (np.edu.sg/about-np/contact/directions).
  // `mapQuery` is what the map and the "Get directions" button search for.
  mapQuery: 'Ngee Ann Polytechnic, 535 Clementi Road, Singapore 599489',
  gettingThere: [
    {
      mode: 'train',
      label: 'By train',
      text: 'Take the MRT, then a short bus ride to campus.',
      // `code` is the MRT station code; its letters pick the line colour (EW green, DT blue…).
      routes: [
        { station: 'Clementi', code: 'EW23', buses: ['52', '154', '184'] },
        { station: 'Beauty World', code: 'DT5', buses: ['61'] },
        { station: 'Dover', code: 'EW22', buses: ['74'] },
      ],
    },
    {
      mode: 'bus',
      label: 'By bus',
      text: 'These services stop along Clementi Road, outside the campus.',
      buses: ['52', '61', '74', '75', '151', '154', '184'],
    },
    {
      mode: 'car',
      label: 'By car',
      text: 'Enter from Clementi Road or Upper Bukit Timah Road.',
      highlight: { value: '$1.20/hr', label: 'Campus parking for cars' },
    },
    {
      mode: 'campus',
      label: 'On campus',
      text: 'Bounce is right next to Food Club and directly across from ICT Blocks 27 and 31.',
    },
  ],

  // Rows in the "Good to know" list.
  goodToKnow: [{ label: 'Contact', text: "[Person in charge's contact info]" }],
};
