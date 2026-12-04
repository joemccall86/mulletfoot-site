export interface Race {
  name: string;
  date: string;
  location: string;
  url: string;
  code?: string;
  discount?: string;
}

export const RACES: readonly Race[] = [
  {
    name: "Beck 5k - Santa's Jingle Beer Run",
    date: 'Dec 5, 2026',
    location: 'Palatka, FL',
    url: 'https://runsignup.com/Race/FL/Palatka/Beck5K',
  },
  {
    name: 'Orlando Ugly Sweater 5K',
    date: 'Dec 6, 2026',
    location: 'Clermont, FL',
    url: 'https://runsignup.com/Race/FL/Clermont/orlandouglysweater5k',
  },
  {
    name: 'Chosen 4 Change 5K',
    date: 'Dec 12, 2026',
    location: 'Debary, FL',
    url: 'https://runsignup.com/Race/FL/Debary/FFCMilesforSmiles5k',
  },
  {
    name: 'Jingle Bell Run - Orlando',
    date: 'Dec 12, 2026',
    location: 'Orlando, FL',
    url: 'https://runsignup.com/Race/FL/Orlando/JingleBellRunOrlando',
  },
  {
    name: 'Stuff Your Face Race',
    date: 'Dec 12, 2026',
    location: 'Orlando, FL',
    url: 'https://runsignup.com/Race/FL/Orlando/StuffYourFaceRace',
  },
  {
    name: 'Mount Dora Half Marathon & 5K',
    date: 'Dec 19-20, 2026',
    location: 'Mount Dora, FL',
    url: 'https://www.mountdorahalfmarathon.com/',
    code: 'A26KC',
    discount: '10% off',
  },
  {
    name: 'Holiday Stress Buster 5K',
    date: 'Dec 24, 2026',
    location: 'Lake Helen, FL',
    url: 'https://runsignup.com/Race/FL/LakeHelen/stressbuster5k',
  },
];
