
export enum UserRole {
  TRAINER = 'TRAINER',
  STUDENT = 'STUDENT'
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

export enum SessionStatus {
  SCHEDULED = 'SCHEDULED',
  CONFIRMED = 'CONFIRMED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  MISSED = 'MISSED'
}

export interface Session {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  time: string;
  status: SessionStatus;
  durationMinutes: number;
}

export enum PaymentStatus {
  PAID = 'PAID',
  PENDING = 'PENDING',
  OVERDUE = 'OVERDUE'
}

export interface Payment {
  id: string;
  studentId: string;
  studentName: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: PaymentStatus;
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  rest: string;
  notes?: string;
}

export interface Workout {
  id: string;
  name: string;
  exercises: Exercise[];
}

export interface Student {
  id: string;
  name: string;
  email: string;
  plan: string;
  status: 'ACTIVE' | 'INACTIVE';
  phone: string;
  evolution: {
    weight: number;
    bodyFat: number;
    date: string;
  }[];
  currentWorkoutId?: string;
}
