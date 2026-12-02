// Clients and results shown on the homepage: the three numbers under the first screen, and the client logos
// in the scroll block (scripts/lib/next-shell.mjs, clientsBlock). The numbers and the client list come from
// searchwin.ai. Logos are in assets/img/clients/, taken from each client's own website.
//
// `ratio` is the logo's width divided by its height; the page sizes every logo to the same visual weight.

export const STATS = [
  { value: '$3M+', label: 'Revenue for clients' },
  { value: '150+', label: 'Businesses served' },
  { value: '20,000+', label: 'Leads generated' }
];

export const CLIENTS = [
  { id: 'brewdog', name: 'BrewDog', file: 'brewdog.png', ratio: 2.03 },
  { id: 'goldsgym', name: 'Gold’s Gym', file: 'goldsgym.svg', ratio: 16.2 },
  { id: 'inxpress', name: 'InXpress', file: 'inxpress.svg', ratio: 4.88 },
  { id: 'heycom', name: 'Heycom', file: 'heycom.svg', ratio: 4.57 },
  { id: 'amazi', name: 'Amazi', file: 'amazi.png', ratio: 4.0 },
  { id: 'ecowatts', name: 'Ecowatts', file: 'ecowatts.svg', ratio: 7.0 },
  { id: 'taxwell', name: 'Taxwell', file: 'taxwell.png', ratio: 4.98 },
  { id: 'symmetry', name: 'Symmetry Builders', file: 'symmetry.svg', ratio: 3.97 },
  { id: 'instalogy', name: 'Instalogy', file: 'instalogy.svg', ratio: 4.04 },
  { id: 'netgeek', name: 'Netgeek', file: 'netgeek.svg', ratio: 4.66 },
  { id: 'wigwam', name: 'Wigwam', file: 'wigwam.svg', ratio: 3.85 },
  { id: 'reforni', name: 'Reforni', file: 'reforni.svg', ratio: 3.62 },
  { id: 'betterhome', name: 'Betterhome', file: 'betterhome.png', ratio: 10.7 },
  { id: 'brickinvest', name: 'Brickinvest', file: 'brickinvest.png', ratio: 8.16 }
];

// What the scroll block says while the logos turn: a statement and one of the numbers above
export const CLIENT_STORY = [
  { stat: '20,000+', label: 'Leads generated', title: 'Pages that answer the buying question bring buyers.', text: 'Every page ends in a call, a form or a booking, and every enquiry is tracked to the page it came from.', link: { href: '/pages/', text: 'See Pages', solution: 'pages' } },
  { stat: '$3M+', label: 'Revenue for clients', title: 'Leads that turn into sales.', text: 'Clients count closed business, not visits. That is the number the work is measured by.', link: { href: '#how', text: 'See how it works' } }
];
