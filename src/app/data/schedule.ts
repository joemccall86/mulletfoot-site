export type ScheduleType = 'green' | 'blue';

export interface ScheduleItem {
  day: string;
  time: string;
  location: string;
  address: string;
  vibe: string;
  reward: string;
  type: ScheduleType;
}

export const SCHEDULE: readonly ScheduleItem[] = [
  {
    day: 'Thursdays',
    time: '6:30 PM',
    location: 'Celery City Craft',
    address: '114 S Palmetto Ave, Sanford, FL',
    vibe: 'Miles n Mugs',
    reward: 'Free drink with completed run! (limit 1)',
    type: 'green',
  },
  {
    day: 'Sundays',
    time: '6:30 AM',
    location: 'Colonial Room Sanford',
    address: '105 E 1st St, Sanford, FL 32771',
    vibe: 'Morning Miles',
    reward: 'Coffee & Community',
    type: 'blue',
  },
];
