export interface C25kWeek {
  week: number;
  mon: string;
  tue: string;
  wed: string;
  thu: string;
  fri: string;
  sat: string;
  sun: string;
}

export const C25K_PROGRAM: readonly C25kWeek[] = [
  {
    week: 1,
    mon: 'Rest',
    tue: 'Run 2 min, Walk 4 min (x5)',
    wed: 'Rest',
    thu: 'Run 2 min, Walk 4 min (x5)',
    fri: 'Rest',
    sat: 'Run 2 min, Walk 4 min (x5)',
    sun: '30 min Walk',
  },
  {
    week: 2,
    mon: 'Rest',
    tue: 'Run 3 min, Walk 3 min (x5)',
    wed: 'Rest',
    thu: 'Run 3 min, Walk 3 min (x5)',
    fri: 'Rest',
    sat: 'Run 3 min, Walk 3 min (x5)',
    sun: '30 min Walk',
  },
  {
    week: 3,
    mon: 'Rest',
    tue: 'Run 5 min, Walk 2.5 min (x4)',
    wed: 'Rest',
    thu: 'Run 5 min, Walk 2.5 min (x4)',
    fri: 'Rest',
    sat: 'Run 5 min, Walk 2.5 min (x4)',
    sun: '30 min Walk',
  },
  {
    week: 4,
    mon: 'Rest',
    tue: 'Run 7 min, Walk 2 min (x3)',
    wed: 'Rest',
    thu: 'Run 7 min, Walk 2 min (x3)',
    fri: 'Rest',
    sat: 'Run 7 min, Walk 2 min (x3)',
    sun: '30 min Walk',
  },
  {
    week: 5,
    mon: 'Rest',
    tue: 'Run 8 min, Walk 2 min (x3)',
    wed: 'Rest',
    thu: 'Run 8 min, Walk 2 min (x3)',
    fri: 'Rest',
    sat: 'Run 8 min, Walk 2 min (x3)',
    sun: '30 min Walk',
  },
  {
    week: 6,
    mon: 'Rest',
    tue: 'Run 9 min, Walk 2 min (x3)',
    wed: 'Rest',
    thu: 'Run 9 min, Walk 2 min (x3)',
    fri: 'Rest',
    sat: 'Run 9 min, Walk 2 min (x3)',
    sun: '30 min Walk',
  },
  {
    week: 7,
    mon: 'Rest',
    tue: 'Run 11 min, Walk 1.5 min (x3)',
    wed: 'Rest',
    thu: 'Run 11 min, Walk 1.5 min (x3)',
    fri: 'Rest',
    sat: 'Run 11 min, Walk 1.5 min (x3)',
    sun: '30 min Walk',
  },
  {
    week: 8,
    mon: 'Rest',
    tue: 'Run 13 min, Walk 2 min (x2)',
    wed: 'Rest',
    thu: 'Run 13 min, Walk 2 min (x2)',
    fri: 'Rest',
    sat: 'Run 13 min, Walk 2 min (x2)',
    sun: '30 min Walk',
  },
  {
    week: 9,
    mon: 'Rest',
    tue: 'Run 15 min, Walk 1 min (x2)',
    wed: 'Rest',
    thu: 'Run 15 min, Walk 1 min (x2)',
    fri: 'Rest',
    sat: 'Run 15 min, Walk 1 min (x2)',
    sun: '30 min Walk',
  },
  {
    week: 10,
    mon: 'Rest',
    tue: 'Run 20 min',
    wed: 'Rest',
    thu: 'Run 25 min',
    fri: 'Rest',
    sat: '5K RACE',
    sun: '30 min Walk',
  },
];
