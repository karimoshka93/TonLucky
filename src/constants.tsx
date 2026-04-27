import { IntervalType, Room } from './types';

export const ROOM_CONFIGS: Omit<Room, 'id' | 'currentParticipants' | 'status'>[] = [
  // DAILY
  {
    name: 'Daily System 1',
    interval: IntervalType.DAILY,
    entryFee: 1,
    prize: 9,
    maxParticipants: 10,
    systemId: 1
  },
  {
    name: 'Daily System 2',
    interval: IntervalType.DAILY,
    entryFee: 10,
    prize: 95,
    maxParticipants: 10,
    systemId: 2
  },
  // WEEKLY
  {
    name: 'Weekly System 1',
    interval: IntervalType.WEEKLY,
    entryFee: 1,
    prize: 30,
    maxParticipants: 35,
    systemId: 1
  },
  {
    name: 'Weekly System 2',
    interval: IntervalType.WEEKLY,
    entryFee: 10,
    prize: 340,
    maxParticipants: 35,
    systemId: 2
  },
  // MONTHLY
  {
    name: 'Monthly System 1',
    interval: IntervalType.MONTHLY,
    entryFee: 1,
    prize: 900,
    maxParticipants: 1000,
    systemId: 1
  },
  {
    name: 'Monthly System 2',
    interval: IntervalType.MONTHLY,
    entryFee: 10,
    prize: 9500,
    maxParticipants: 1000,
    systemId: 2
  }
];

export const SOCIAL_LINKS = {
  telegram: 'https://t.me/luckyton',
  x: 'https://x.com/luckyton',
  tiktok: 'https://tiktok.com/@luckyton',
  instagram: 'https://instagram.com/luckyton'
};