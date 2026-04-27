/**
 * Lucky TON Pixel Lottery Types
 */

export enum IntervalType {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  MONTHLY = 'monthly'
}

export interface Room {
  id: string;
  name: string;
  interval: IntervalType;
  entryFee: number; // In TON
  prize: number; // In TON
  maxParticipants: number;
  currentParticipants: number;
  status: 'open' | 'drawn' | 'hidden';
  systemId: number; // 1 or 2
}

export interface Ticket {
  id: string;
  roomId: string;
  userId: string;
  walletAddress: string;
  purchasedAt: string;
}

export interface UserProfile {
  id: string; // TON address or Telegram ID
  telegramId?: string;
  username?: string;
  balance: number; // Current balance in app
  referralId: string;
  referredBy?: string;
  isVip: boolean;
  totalWon: number;
  totalDeposited: number;
}

export interface WinnerRecord {
  id: string;
  roomId: string;
  roomName: string;
  userId: string;
  username: string;
  amount: number;
  drawnAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  reward: number;
  type: 'daily' | 'weekly';
  isCompleted: boolean;
}