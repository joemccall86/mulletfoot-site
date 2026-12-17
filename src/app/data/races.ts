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
    name: 'Holiday Bridge Challenge 5K',
    date: 'Dec 19, 2026',
    location: 'Ormond Beach, FL',
    url: 'https://runsignup.com/Race/FL/OrmondBeach/HolidayBridgeChallenge5K',
  },
  {
    name: "AdventHealth Santa's Twilight 5K - Downtown Clermont",
    date: 'Dec 19, 2026',
    location: 'Clermont, FL',
    url: 'https://runsignup.com/Race/FL/Clermont/SantasTwilight5KClermont',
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
  {
    name: 'Holiday Five',
    date: 'Dec 27-31, 2026',
    location: 'Winter Park, FL',
    url: 'https://runsignup.com/Race/FL/WinterPark/HolidayFive',
  },
  {
    name: "New Year's Day NSB 5k",
    date: 'Jan 1, 2027',
    location: 'New Smyrna Beach, FL',
    url: 'https://runsignup.com/Race/FL/NewSmyrnaBeach/NewYearsDayFABA5k',
  },
];
